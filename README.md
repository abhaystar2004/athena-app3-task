

Modular Timetable Backend

A high-performance, conflict-free scheduling system designed for educational institutions. This backend uses Graph Coloring algorithms and Interval Trees to generate deterministic timetables, handling constraints like room capacity, instructor availability, and student group overlaps without machine learning.

Built with FastAPI, SQLite, and NetworkX.

🚀 Features

Algorithmic Scheduling: Uses a heuristic graph coloring approach to assign time slots to subjects based on constraint density.

Real-Time Conflict Detection: Checks overlaps for Rooms, Instructors, and Student Groups simultaneously using Interval Trees.

Constraint Management:

Hard constraints: No double bookings, specific unavailable slots for instructors.

Soft constraints: Optimizing for room capacity.

Persistent Storage: SQLite database to manage resources (Rooms, Instructors, Groups, Subjects).

Manual Edit Support: Validate drag-and-drop moves in real-time (/validate-move) before committing them.

Export: Download generated schedules as CSV files.

🛠️ Tech Stack

Language: Python 3.8+

Framework: FastAPI (for high-performance Async I/O)

Database: SQLite (embedded, zero-configuration)

Algorithms:

networkx: For building the conflict graph.

intervaltree: For O(log n) time overlap detection.

📦 Installation & Setup

1. Prerequisites

Ensure you have Python installed.

python --version


2. Install Dependencies

Install the required libraries:

pip install fastapi uvicorn networkx intervaltree


3. Run the Server

Start the application using Uvicorn:

uvicorn main:app --reload


The API will be available at http://127.0.0.1:8000.

4. Access Documentation

FastAPI provides automatic interactive documentation. Once the server is running, visit:

Swagger UI: http://127.0.0.1:8000/docs

ReDoc: http://127.0.0.1:8000/redoc

🚦 Usage Workflow

To generate a schedule, you must populate the database in a specific order to satisfy foreign key relationships.

Step 1: Create Resources (Admin)

Use Postman or curl to create basic data.

Create a Room:
POST /rooms

{ "name": "Room 101", "capacity": 60 }


Create an Instructor:
POST /instructors

{ "name": "Dr. Smith", "unavailable_slots": ["08:00"] }


Create a Student Group:
POST /groups

{ "name": "Class 5A", "size": 50 }


Step 2: Create Subjects

Link the resources together.
POST /subjects

{
  "name": "Physics 101",
  "duration_minutes": 60,
  "instructor_id": 1,
  "group_id": 1
}


Step 3: Generate Timetable

Run the algorithm.
POST /generate

{
  "time_slots": ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00"],
  "max_versions": 3
}


Returns: A list of valid timetable versions with scores and conflict logs (if any).

Note: The best version is automatically saved to the database.

Step 4: Export

Download the result as a CSV file.
GET /export/{version_id}

(Replace {version_id} with the ID returned in Step 3, e.g., v1_1741123...)

🧠 Algorithm Logic

Graph Construction: The system builds a graph where nodes are Subjects and edges represent Conflicts (shared Instructor or shared Student Group).

Sorting: Subjects are sorted by "degree" (number of connections). The most constrained subjects are scheduled first.

Backtracking & Checking:

For each subject, the algorithm tries available time_slots.

It checks the ConflictDetector (Interval Trees) for Room, Instructor, and Group availability.

It verifies Room Capacity >= Group Size.

Result: If a valid slot is found, it is booked. If not, it is logged as a conflict.

