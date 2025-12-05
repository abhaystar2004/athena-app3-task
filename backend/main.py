from fastapi import FastAPI, HTTPException, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import uvicorn
import sqlite3
import networkx as nx
from intervaltree import IntervalTree
import random
import json
import io
import csv
from datetime import datetime

# --- Configuration & Logging ---
app = FastAPI(title="Timetable Generator API", version="2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_NAME = "scheduler_v2.db"

# --- Database Management ---
def get_db():
    conn = sqlite3.connect(DB_NAME, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
    finally:
        conn.close()

def init_db():
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    # Resource Tables
    c.execute('''CREATE TABLE IF NOT EXISTS rooms (id INTEGER PRIMARY KEY, name TEXT, capacity INTEGER)''')
    c.execute('''CREATE TABLE IF NOT EXISTS instructors (id INTEGER PRIMARY KEY, name TEXT, unavailable_slots TEXT)''')
    c.execute('''CREATE TABLE IF NOT EXISTS student_groups (id INTEGER PRIMARY KEY, name TEXT, size INTEGER)''')
    c.execute('''CREATE TABLE IF NOT EXISTS subjects (id INTEGER PRIMARY KEY, name TEXT, duration_minutes INTEGER, instructor_id INTEGER, group_id INTEGER)''')
    
    # Timetable Storage
    c.execute('''CREATE TABLE IF NOT EXISTS generated_timetables (
        id INTEGER PRIMARY KEY, 
        version_name TEXT, 
        schedule_json TEXT, 
        score REAL, 
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')
    conn.commit()
    conn.close()

init_db()

# --- Pydantic Models ---
class Room(BaseModel):
    id: Optional[int] = None
    name: str
    capacity: int

class Instructor(BaseModel):
    id: Optional[int] = None
    name: str
    unavailable_slots: List[str] = [] # ["09:00", "13:00"]

class StudentGroup(BaseModel):
    id: Optional[int] = None
    name: str
    size: int

class Subject(BaseModel):
    id: Optional[int] = None
    name: str
    duration_minutes: int
    instructor_id: int
    group_id: int

class TimetableEntry(BaseModel):
    subject_id: int
    subject_name: str
    room_id: int
    room_name: str
    instructor_id: int
    instructor_name: str
    group_id: int
    group_name: str
    start_time: str
    end_time: str
    day: str = "Monday" # Simplified for demo, usually handle Day + Time

# --- Algorithmic Core (The "Brain") ---

class TimeUtils:
    @staticmethod
    def str_to_min(time_str: str) -> int:
        # Format "HH:MM"
        try:
            h, m = map(int, time_str.split(':'))
            return h * 60 + m
        except:
            return 0

    @staticmethod
    def min_to_str(minutes: int) -> str:
        h = minutes // 60
        m = minutes % 60
        return f"{h:02d}:{m:02d}"

class ConflictDetector:
    def __init__(self):
        self.room_tree = {}       # room_id -> IntervalTree
        self.instructor_tree = {} # instructor_id -> IntervalTree
        self.group_tree = {}      # group_id -> IntervalTree

    def is_slot_available(self, room_id, instructor_id, group_id, start, end):
        # 1. Check Room
        if room_id in self.room_tree and self.room_tree[room_id].overlap(start, end):
            return False, "Room Occupied"
        
        # 2. Check Instructor
        if instructor_id in self.instructor_tree and self.instructor_tree[instructor_id].overlap(start, end):
            return False, "Instructor Occupied"

        # 3. Check Student Group (Crucial Requirement)
        if group_id in self.group_tree and self.group_tree[group_id].overlap(start, end):
            return False, "Group already has a class"

        return True, None

    def book_slot(self, room_id, instructor_id, group_id, start, end, meta_data):
        if room_id not in self.room_tree: self.room_tree[room_id] = IntervalTree()
        if instructor_id not in self.instructor_tree: self.instructor_tree[instructor_id] = IntervalTree()
        if group_id not in self.group_tree: self.group_tree[group_id] = IntervalTree()

        self.room_tree[room_id][start:end] = meta_data
        self.instructor_tree[instructor_id][start:end] = meta_data
        self.group_tree[group_id][start:end] = meta_data

class GraphScheduler:
    def __init__(self, subjects, rooms, instructors, groups, time_slots):
        self.subjects = subjects
        self.rooms = rooms
        self.instructors = {i['id']: i for i in instructors}
        self.groups = {g['id']: g for g in groups}
        self.time_slots = time_slots # ["09:00", "10:00", etc.]
        
    def solve(self, max_versions=3):
        versions = []
        
        # 1. Build Conflict Graph
        # Nodes = Subjects. Edge = Shared Resource (Instructor or Group)
        G = nx.Graph()
        G.add_nodes_from([s['id'] for s in self.subjects])
        
        for i, s1 in enumerate(self.subjects):
            for s2 in self.subjects[i+1:]:
                # Conflict if same instructor OR same student group
                if (s1['instructor_id'] == s2['instructor_id']) or \
                   (s1['group_id'] == s2['group_id']):
                    G.add_edge(s1['id'], s2['id'])

        # 2. Generate Versions
        for v_idx in range(max_versions):
            detector = ConflictDetector()
            schedule = []
            conflicts = []
            
            # Heuristic: Sort by Degree (Most constrained subjects first)
            # Add randomness for different versions
            nodes_sorted = sorted(G.degree, key=lambda x: x[1] + random.random(), reverse=True)
            sorted_ids = [n[0] for n in nodes_sorted]
            
            for subject_id in sorted_ids:
                subj = next(s for s in self.subjects if s['id'] == subject_id)
                duration = subj['duration_minutes']
                instr = self.instructors[subj['instructor_id']]
                group = self.groups[subj['group_id']]
                
                assigned = False
                
                # Try all Time Slots
                random.shuffle(self.time_slots) # Randomize slots for variety
                for slot in self.time_slots:
                    start_min = TimeUtils.str_to_min(slot)
                    end_min = start_min + duration
                    
                    # Hard Constraint: Instructor Preferences
                    instr_unavailable = json.loads(instr['unavailable_slots']) if isinstance(instr['unavailable_slots'], str) else instr['unavailable_slots']
                    if slot in instr_unavailable:
                        continue
                        
                    # Hard Constraint: Resource Overlaps
                    # We iterate rooms to find one that fits
                    valid_rooms = [r for r in self.rooms if r['capacity'] >= group['size']]
                    random.shuffle(valid_rooms)
                    
                    for room in valid_rooms:
                        is_free, reason = detector.is_slot_available(
                            room['id'], subj['instructor_id'], subj['group_id'], start_min, end_min
                        )
                        
                        if is_free:
                            # BOOK IT
                            detector.book_slot(room['id'], subj['instructor_id'], subj['group_id'], start_min, end_min, subj['id'])
                            schedule.append({
                                "subject_id": subj['id'],
                                "subject_name": subj['name'],
                                "room_id": room['id'],
                                "room_name": room['name'],
                                "instructor_id": instr['id'],
                                "instructor_name": instr['name'],
                                "group_id": group['id'],
                                "group_name": group['name'],
                                "start_time": slot,
                                "end_time": TimeUtils.min_to_str(end_min)
                            })
                            assigned = True
                            break # Break room loop
                    
                    if assigned: break # Break time loop
                
                if not assigned:
                    conflicts.append(f"Could not schedule {subj['name']} (Group: {group['name']}) - Resources/Time exhausted")

            versions.append({
                "version_id": f"v{v_idx+1}_{int(datetime.now().timestamp())}",
                "schedule": schedule,
                "conflicts": conflicts,
                "score": len(schedule) / len(self.subjects) * 100
            })
            
        return versions

# --- Endpoints: Resource Management (Admin) ---

@app.post("/rooms")
def create_room(room: Room, db: sqlite3.Connection = Depends(get_db)):
    c = db.cursor()
    c.execute("INSERT INTO rooms (name, capacity) VALUES (?, ?)", (room.name, room.capacity))
    db.commit()
    return {"id": c.lastrowid}

@app.post("/instructors")
def create_instructor(instructor: Instructor, db: sqlite3.Connection = Depends(get_db)):
    c = db.cursor()
    slots_json = json.dumps(instructor.unavailable_slots)
    c.execute("INSERT INTO instructors (name, unavailable_slots) VALUES (?, ?)", (instructor.name, slots_json))
    db.commit()
    return {"id": c.lastrowid}

@app.post("/groups")
def create_group(group: StudentGroup, db: sqlite3.Connection = Depends(get_db)):
    c = db.cursor()
    c.execute("INSERT INTO student_groups (name, size) VALUES (?, ?)", (group.name, group.size))
    db.commit()
    return {"id": c.lastrowid}

@app.post("/subjects")
def create_subject(subject: Subject, db: sqlite3.Connection = Depends(get_db)):
    c = db.cursor()
    c.execute("INSERT INTO subjects (name, duration_minutes, instructor_id, group_id) VALUES (?, ?, ?, ?)",
              (subject.name, subject.duration_minutes, subject.instructor_id, subject.group_id))
    db.commit()
    return {"id": c.lastrowid}

# --- Endpoints: Generation & Operations ---

class GenerateRequest(BaseModel):
    time_slots: List[str] # ["09:00", "10:00", ...]
    max_versions: int = 3

@app.post("/generate")
def generate_timetable(req: GenerateRequest, db: sqlite3.Connection = Depends(get_db)):
    # 1. Fetch all data from DB
    db.row_factory = sqlite3.Row
    c = db.cursor()
    rooms = [dict(row) for row in c.execute("SELECT * FROM rooms").fetchall()]
    instructors = [dict(row) for row in c.execute("SELECT * FROM instructors").fetchall()]
    groups = [dict(row) for row in c.execute("SELECT * FROM student_groups").fetchall()]
    subjects = [dict(row) for row in c.execute("SELECT * FROM subjects").fetchall()]
    
    if not subjects:
        raise HTTPException(status_code=400, detail="No subjects found. Please add subjects first.")

    # 2. Run Scheduler
    scheduler = GraphScheduler(subjects, rooms, instructors, groups, req.time_slots)
    versions = scheduler.solve(req.max_versions)
    
    # 3. Save Best Version
    best_version = max(versions, key=lambda x: x['score'])
    c.execute("INSERT INTO generated_timetables (version_name, schedule_json, score) VALUES (?, ?, ?)",
              (best_version['version_id'], json.dumps(best_version['schedule']), best_version['score']))
    db.commit()
    
    return versions

@app.get("/export/{version_id}")
def export_timetable(version_id: str, db: sqlite3.Connection = Depends(get_db)):
    c = db.cursor()
    # In a real app, query by ID. Here we just grab the latest matching string for demo
    row = c.execute("SELECT schedule_json FROM generated_timetables WHERE version_name = ?", (version_id,)).fetchone()
    if not row:
        raise HTTPException(404, "Version not found")
        
    schedule = json.loads(row[0])
    
    # Create CSV
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(['Subject', 'Group', 'Instructor', 'Room', 'Start Time', 'End Time'])
    
    for s in schedule:
        writer.writerow([s['subject_name'], s['group_name'], s['instructor_name'], s['room_name'], s['start_time'], s['end_time']])
        
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=timetable_{version_id}.csv"}
    )

@app.post("/validate-move")
def validate_manual_move(
    subject_id: int, 
    new_start_time: str, 
    new_room_id: int, 
    current_schedule_json: str, # Client sends current state
    db: sqlite3.Connection = Depends(get_db)
):
    """
    Real-time conflict detection for manual drag-and-drop.
    """
    # Parse inputs
    schedule = json.loads(current_schedule_json)
    c = db.cursor()
    
    # Get Static Data
    subj = c.execute("SELECT * FROM subjects WHERE id=?", (subject_id,)).fetchone()
    room = c.execute("SELECT * FROM rooms WHERE id=?", (new_room_id,)).fetchone()
    group = c.execute("SELECT * FROM student_groups WHERE id=?", (subj['group_id'],)).fetchone()
    
    if not room or not group: raise HTTPException(404, "Resource not found")
    
    # 1. Check Capacity
    if room['capacity'] < group['size']:
        return {"valid": False, "reason": f"Room capacity ({room['capacity']}) too small for group ({group['size']})"}
    
    # 2. Rebuild Trees from Current Schedule (excluding the one moving)
    detector = ConflictDetector()
    for item in schedule:
        if item['subject_id'] == subject_id: continue # Skip the one we are moving
        
        s_start = TimeUtils.str_to_min(item['start_time'])
        s_end = TimeUtils.str_to_min(item['end_time'])
        
        detector.book_slot(item['room_id'], item['instructor_id'], item['group_id'], s_start, s_end, item['subject_id'])
    
    # 3. Check New Slot
    new_start = TimeUtils.str_to_min(new_start_time)
    new_end = new_start + subj['duration_minutes']
    
    is_valid, reason = detector.is_slot_available(new_room_id, subj['instructor_id'], subj['group_id'], new_start, new_end)
    
    return {"valid": is_valid, "reason": reason}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)