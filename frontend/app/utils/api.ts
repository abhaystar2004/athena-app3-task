// API client for backend integration
// Base URL - update this to your backend server URL
const API_BASE_URL = 'http://127.0.0.1:8000';

// Types matching backend models
export type Room = {
  id?: number;
  name: string;
  capacity: number;
};

export type Instructor = {
  id?: number;
  name: string;
  unavailable_slots: string[];
};

export type Group = {
  id?: number;
  name: string;
  size: number;
};

export type Subject = {
  id?: number;
  name: string;
  duration_minutes: number;
  instructor_id: number;
  group_id: number;
};

export type GenerateRequest = {
  time_slots: string[];
  max_versions?: number;
};

export type ValidateMoveRequest = {
  subject_id: number;
  new_start_time: string;
  new_room_id: number;
  current_schedule_json: any[];
};

// API functions
export const api = {
  // Rooms
  async createRoom(room: Room): Promise<Room> {
    const response = await fetch(`${API_BASE_URL}/rooms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(room),
    });
    if (!response.ok) throw new Error('Failed to create room');
    return response.json();
  },

  // Instructors
  async createInstructor(instructor: Instructor): Promise<Instructor> {
    const response = await fetch(`${API_BASE_URL}/instructors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(instructor),
    });
    if (!response.ok) throw new Error('Failed to create instructor');
    return response.json();
  },

  // Groups
  async createGroup(group: Group): Promise<Group> {
    const response = await fetch(`${API_BASE_URL}/groups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(group),
    });
    if (!response.ok) throw new Error('Failed to create group');
    return response.json();
  },

  // Subjects
  async createSubject(subject: Subject): Promise<Subject> {
    const response = await fetch(`${API_BASE_URL}/subjects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(subject),
    });
    if (!response.ok) throw new Error('Failed to create subject');
    return response.json();
  },

  // Generate Timetable
  async generateTimetable(request: GenerateRequest): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!response.ok) throw new Error('Failed to generate timetable');
    return response.json();
  },

  // Export Timetable
  async exportTimetable(versionId: string): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/export/${versionId}`);
    if (!response.ok) throw new Error('Failed to export timetable');
    return response.blob();
  },

  // Validate Move
  async validateMove(params: ValidateMoveRequest): Promise<{ valid: boolean; reason: string | null }> {
    const queryParams = new URLSearchParams({
      subject_id: params.subject_id.toString(),
      new_start_time: params.new_start_time,
      new_room_id: params.new_room_id.toString(),
      current_schedule_json: JSON.stringify(params.current_schedule_json),
    });
    
    const response = await fetch(`${API_BASE_URL}/validate-move?${queryParams}`, {
      method: 'POST',
    });
    if (!response.ok) throw new Error('Failed to validate move');
    return response.json();
  },
};

// Helper to download blob as file
export function downloadBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}
