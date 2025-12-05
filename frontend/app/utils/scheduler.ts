// Basic deterministic scheduler using graph coloring + backtracking
// Designed for small datasets on the frontend for demo and validation purposes.

export type ClassTask = {
  id: string;
  subject: string;
  group: string;
  duration: number; // in slots (e.g., 1 = one timeslot)
  instructor: string;
  possibleSlots: string[]; // e.g., ['Mon-9','Mon-10']
  roomRequirements?: { capacity?: number };
};

export type Room = { id: string; name: string; capacity: number; availableSlots: string[] };

export type TimetableEntry = { id: string; classId: string; subject: string; group: string; instructor: string; room: string; slot: string };

type SchedulerInput = { classes: ClassTask[]; rooms: Room[]; slots: string[] };

export function generateTimetable(input: SchedulerInput) {
  const { classes, rooms } = input;
  const assignments: TimetableEntry[] = [];
  const conflicts: string[] = [];

  // helper to check if instructor or room is busy at slot
  function isBusy(slot: string, instructor: string, roomId: string) {
    for (const a of assignments) {
      if (a.slot === slot) {
        if (a.instructor === instructor) return 'Instructor double-booked';
        if (a.room === roomId) return 'Room double-booked';
      }
    }
    return null;
  }

  // sort classes deterministically (by group then subject)
  const order = classes.slice().sort((a, b) => (a.group + a.subject).localeCompare(b.group + b.subject));

  function backtrack(index: number): boolean {
    if (index >= order.length) return true;
    const task = order[index];

    // candidate slot list
    const candidates = task.possibleSlots.length ? task.possibleSlots : input.slots;

    for (const slot of candidates) {
      for (const room of rooms) {
        if (!room.availableSlots.includes(slot)) continue;
        // capacity check
        if (task.roomRequirements?.capacity && room.capacity < task.roomRequirements.capacity) continue;

        const busy = isBusy(slot, task.instructor, room.id);
        if (busy) continue;

        // assign
        assignments.push({ id: task.id + '@' + slot, classId: task.id, subject: task.subject, group: task.group, instructor: task.instructor, room: room.id, slot });

        if (backtrack(index + 1)) return true;

        // undo
        assignments.pop();
      }
    }

    return false;
  }

  const ok = backtrack(0);
  if (!ok) conflicts.push('Unable to find conflict-free assignment with given constraints');

  return { ok, timetable: assignments, conflicts };
}
