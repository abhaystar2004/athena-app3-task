# Timetable Generator - Conflict-Free Scheduling System

A cross-platform mobile application that automatically generates conflict-free timetables for educational institutions using deterministic scheduling algorithms.

## 🎯 Features

- **Deterministic Scheduling**: Uses graph coloring, backtracking, and constraint satisfaction
- **Real-time Conflict Detection**: Validates schedules instantly
- **Manual Editing**: Adjust schedules with immediate validation
- **Version Management**: Save and compare multiple timetable versions
- **Admin Portal**: Complete management interface for institutions

## 📱 Mobile Screens

- **Splash Screen** (`/splash`) - Welcome screen
- **Authentication** (`/auth`) - User login
- **Create Timetable** (`/create-timetable`) - Generate new timetables with JSON input
- **Input Constraints** (`/input-constraints`) - Configure scheduling constraints
- **Conflict Rules** (`/conflict-rules`) - Define hard and soft constraints
- **Generated Timetable** (`/generated-timetable`) - View generated schedules
- **Timetable Comparison** (`/timetable-comparison`) - Compare versions side-by-side
- **Conflict Detection** (`/conflict-detection`) - View and resolve conflicts
- **Manual Editing** (`/manual-editing`) - Adjust schedules manually
- **Saved Timetables** (`/saved-timetables`) - Manage timetable versions
- **Settings** (`/settings`) - App configuration

## 🔧 Admin Portal Screens

- **Admin Login** (`/admin`) - Admin authentication
- **Dashboard** (`/admin/dashboard`) - Central control panel
- **Institution Config** (`/admin/institution-config`) - Configure institution settings
- **Room Management** (`/admin/room-management`) - Manage rooms and resources
- **Instructor Availability** (`/admin/instructor-availability`) - Set instructor schedules
- **Subject Setup** (`/admin/subject-setup`) - Configure subjects and modules
- **Constraint Editor** (`/admin/constraint-editor`) - Define scheduling rules
- **Generation Dashboard** (`/admin/generation-dashboard`) - Execute scheduling algorithms
- **Conflict Logs** (`/admin/conflict-logs`) - View historical conflicts
- **Export** (`/admin/export`) - Export timetables (PDF, Excel, CSV, JSON)

## 🧮 Scheduling Algorithm

The system uses a **deterministic backtracking algorithm** with the following features:

### Core Components (`app/utils/scheduler.ts`)

1. **Graph Coloring**: Represents scheduling tasks as graph nodes
2. **Backtracking with Forward Checking**: Validates schedules during generation
3. **Conflict Prevention**: 
   - No instructor double-booking
   - No room conflicts
   - Room capacity validation
   - Time slot availability checks

### Usage Example

```typescript
import { generateTimetable } from './app/utils/scheduler';

const result = generateTimetable({
  classes: [
    {
      id: 'c1',
      subject: 'Mathematics',
      group: 'G1',
      duration: 1,
      instructor: 'Dr. Smith',
      possibleSlots: ['Mon-9', 'Mon-10'],
      roomRequirements: { capacity: 40 }
    }
  ],
  rooms: [
    {
      id: 'r1',
      name: 'Room A',
      capacity: 40,
      availableSlots: ['Mon-9', 'Mon-10', 'Mon-11']
    }
  ],
  slots: ['Mon-9', 'Mon-10', 'Mon-11']
});

// result = { ok: boolean, timetable: TimetableEntry[], conflicts: string[] }
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (for mobile development)

### Installation

```bash
npm install
```

### Development

```bash
# Start Expo development server
npm start

# Run on specific platform
npm run android
npm run ios
npm run web
```

### Project Structure

```
app/
  ├── (tabs)/           # Tab navigation screens
  ├── admin/            # Admin portal screens
  ├── utils/            # Utilities (scheduler, etc.)
  ├── splash.tsx        # Splash screen
  ├── auth.tsx          # Authentication
  └── *.tsx             # Other mobile screens
components/
  ├── ui/               # Reusable UI components
  ├── screen-layout.tsx # Screen wrapper
  ├── form-field.tsx    # Form input
  ├── timetable-grid.tsx # Timetable display
  └── conflict-list.tsx  # Conflict display
```

## 🔬 Algorithm Details

### Constraint Types

**Hard Constraints** (Must be satisfied):
- No instructor double-booking
- No room double-booking
- Room capacity requirements
- Time slot availability

**Soft Constraints** (Preferences):
- Maximum consecutive sessions
- Minimum break duration
- Lunch break periods

### Complexity

- **Time Complexity**: O(n^m) where n = available slots, m = number of classes
- **Space Complexity**: O(m) for assignment storage
- **Optimization**: Sorted task order for better pruning

## 📊 Sample Data

Load sample data in the Create Timetable screen to test the scheduler:

```json
Classes: [
  {
    "id": "c1",
    "subject": "Math",
    "group": "G1",
    "duration": 1,
    "instructor": "I1",
    "possibleSlots": ["Mon-9", "Mon-10"]
  }
]

Rooms: [
  {
    "id": "r1",
    "name": "Room A",
    "capacity": 40,
    "availableSlots": ["Mon-9", "Mon-10", "Mon-11"]
  }
]
```

## 🛠️ Technology Stack

- **Frontend**: React Native (Expo)
- **Routing**: Expo Router
- **Language**: TypeScript
- **Styling**: React Native StyleSheet
- **Algorithm**: Deterministic backtracking (no ML)

## 📝 Future Enhancements

- Interval trees for advanced overlap detection
- Genetic algorithms for optimization
- Real backend integration (Node.js/FastAPI)
- Push notifications for conflict alerts
- Drag-and-drop timetable editor
- Multi-institution support

## 📄 License

MIT