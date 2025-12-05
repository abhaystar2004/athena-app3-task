# Application Architecture

## 📱 Screen Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                       SPLASH SCREEN                         │
│                    (Welcome Message)                        │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   AUTHENTICATION SCREEN                      │
│              (User Login / Admin Login)                     │
└─────────────┬────────────────────────────┬──────────────────┘
              │                            │
              ▼                            ▼
┌─────────────────────────┐    ┌──────────────────────────────┐
│   MOBILE USER FLOW      │    │     ADMIN PORTAL FLOW        │
└─────────────────────────┘    └──────────────────────────────┘
```

## 🎯 Mobile User Journey

```
HOME DASHBOARD
      │
      ├─► Create Timetable ─────► Input Constraints ─────► Conflict Rules
      │         │                                                  │
      │         └──────────────────────────────────────────────────┘
      │                                 │
      │                                 ▼
      │                    ┌─────────────────────────┐
      │                    │  SCHEDULER EXECUTION    │
      │                    │  (Backtracking Algo)    │
      │                    └─────────────────────────┘
      │                                 │
      │                                 ▼
      ├─► Generated Timetable ◄─────────┘
      │         │
      │         ├─► Timetable Comparison (compare versions)
      │         │
      │         ├─► Conflict Detection (view conflicts)
      │         │         │
      │         │         └─► Manual Editing (resolve conflicts)
      │         │
      │         └─► Export / Save
      │
      ├─► Saved Timetables (load previous versions)
      │
      └─► Settings (configure app)
```

## 🔧 Admin Portal Journey

```
ADMIN LOGIN
      │
      ▼
ADMIN DASHBOARD
      │
      ├─► Institution Config ─────► Set institution details
      │
      ├─► Room Management ────────► Add/edit rooms, capacities
      │
      ├─► Instructor Availability ► Set instructor schedules
      │
      ├─► Subject Setup ──────────► Define subjects, durations
      │
      ├─► Constraint Editor ──────► Configure hard/soft rules
      │                                     │
      │                                     ▼
      ├─► Generation Dashboard ───► Execute Scheduler ───► View Results
      │                                     │
      │                                     ├─► Conflicts?
      │                                     │       │
      │                                     │       └─► Conflict Logs
      │                                     │
      │                                     └─► Success?
      │                                             │
      └─► Export Screen ◄─────────────────────────┘
              (PDF, Excel, CSV, JSON)
```

## 🏗️ Component Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                        APP LAYER                             │
│  (app/*.tsx - Screens, Navigation, Business Logic)           │
└────────────┬─────────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│                    COMPONENT LAYER                           │
│  (components/*.tsx - Reusable UI Components)                 │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ScreenLayout  │  │  FormField   │  │TimetableGrid │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ConflictList  │  │  ThemedText  │  │  ThemedView  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────┬─────────────────────────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────────────────────────┐
│                     UTILITY LAYER                            │
│  (app/utils/*.ts - Business Logic, Algorithms)               │
│                                                              │
│  ┌────────────────────────────────────────────┐             │
│  │         SCHEDULER (scheduler.ts)           │             │
│  │                                            │             │
│  │  ┌──────────────────────────────────┐     │             │
│  │  │  Input Validation                │     │             │
│  │  └──────────────────────────────────┘     │             │
│  │               │                            │             │
│  │               ▼                            │             │
│  │  ┌──────────────────────────────────┐     │             │
│  │  │  Backtracking Algorithm          │     │             │
│  │  │  - Sort tasks                    │     │             │
│  │  │  - Try assignments               │     │             │
│  │  │  - Validate constraints          │     │             │
│  │  │  - Recursive search              │     │             │
│  │  └──────────────────────────────────┘     │             │
│  │               │                            │             │
│  │               ▼                            │             │
│  │  ┌──────────────────────────────────┐     │             │
│  │  │  Conflict Detection              │     │             │
│  │  │  - Instructor conflicts          │     │             │
│  │  │  - Room conflicts                │     │             │
│  │  │  - Capacity validation           │     │             │
│  │  └──────────────────────────────────┘     │             │
│  │               │                            │             │
│  │               ▼                            │             │
│  │  ┌──────────────────────────────────┐     │             │
│  │  │  Output Generation               │     │             │
│  │  │  - Timetable entries             │     │             │
│  │  │  - Conflict list                 │     │             │
│  │  └──────────────────────────────────┘     │             │
│  └────────────────────────────────────────────┘             │
└──────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

```
USER INPUT (JSON)
      │
      ▼
┌─────────────────────┐
│  Parse & Validate   │
└─────────────────────┘
      │
      ▼
┌─────────────────────┐
│  ClassTask[]        │
│  Room[]             │
│  Slot[]             │
└─────────────────────┘
      │
      ▼
┌─────────────────────────────────┐
│   SCHEDULER ALGORITHM           │
│                                 │
│   for each class:               │
│     for each slot:              │
│       for each room:            │
│         if valid(class, slot, room): │
│           assign()              │
│           recurse()             │
│         else:                   │
│           backtrack()           │
└─────────────────────────────────┘
      │
      ▼
┌─────────────────────┐
│  TimetableEntry[]   │
│  Conflicts[]        │
└─────────────────────┘
      │
      ▼
┌─────────────────────┐
│   DISPLAY TO USER   │
│   - Grid View       │
│   - Conflict List   │
└─────────────────────┘
```

## 🎨 UI Component Hierarchy

```
App
└── ThemeProvider
    └── Stack Navigator
        ├── Tabs
        │   ├── Home (index)
        │   │   └── ParallaxScrollView
        │   │       ├── ThemedView (Links to all screens)
        │   │       └── Navigation Buttons
        │   └── Explore
        │
        ├── Splash Screen
        │
        ├── Auth Screen
        │
        ├── Mobile Screens
        │   ├── Create Timetable
        │   │   └── ScreenLayout
        │   │       ├── FormField (Classes JSON)
        │   │       ├── FormField (Rooms JSON)
        │   │       ├── Button (Generate)
        │   │       ├── ConflictList
        │   │       └── TimetableGrid
        │   │
        │   ├── Input Constraints
        │   ├── Conflict Rules
        │   ├── Generated Timetable
        │   ├── Timetable Comparison
        │   ├── Conflict Detection
        │   ├── Manual Editing
        │   ├── Saved Timetables
        │   └── Settings
        │
        └── Admin Screens
            ├── Admin Login
            ├── Dashboard
            ├── Institution Config
            ├── Room Management
            ├── Instructor Availability
            ├── Subject Setup
            ├── Constraint Editor
            ├── Generation Dashboard
            ├── Conflict Logs
            └── Export
```

## 🧮 Algorithm Workflow

```
START
  │
  ├─► Parse Input (classes, rooms, slots)
  │
  ├─► Build Conflict Graph
  │     (identify which classes conflict)
  │
  ├─► Sort Tasks (deterministic order)
  │
  └─► Backtracking Algorithm
        │
        ├─► Select Next Class
        │     │
        │     ├─► Try Each Possible Slot
        │     │     │
        │     │     ├─► Try Each Room
        │     │     │     │
        │     │     │     ├─► Check Constraints
        │     │     │     │     ├─► Instructor available?
        │     │     │     │     ├─► Room available?
        │     │     │     │     ├─► Capacity ok?
        │     │     │     │     └─► Slot available?
        │     │     │     │
        │     │     │     ├─► If VALID:
        │     │     │     │     ├─► Assign
        │     │     │     │     └─► Recurse to Next Class
        │     │     │     │
        │     │     │     └─► If INVALID or Failed:
        │     │     │           └─► Try Next Room
        │     │     │
        │     │     └─► If No Room Works:
        │     │           └─► Try Next Slot
        │     │
        │     └─► If No Slot Works:
        │           └─► BACKTRACK to Previous Class
        │
        └─► If All Classes Assigned:
              └─► SUCCESS ✓
                    │
                    └─► Return Timetable
```

## 📊 State Management

```
Component State (useState)
      │
      ├─► Form Inputs (text fields)
      ├─► Selection State (dropdowns)
      ├─► Generation Results (timetable, conflicts)
      └─► UI State (loading, errors)

Navigation State (Expo Router)
      │
      ├─► Current Route
      └─► Route Parameters

Theme State (Context)
      │
      └─► Color Scheme (light/dark)
```

## 🔐 Future Architecture (Backend Integration)

```
Mobile App (React Native)
      │
      │ REST API / GraphQL
      ▼
Backend Server (Node.js / FastAPI)
      │
      ├─► Authentication Service
      │     └─► JWT Tokens
      │
      ├─► Timetable Service
      │     ├─► Scheduler Algorithm
      │     └─► Conflict Validator
      │
      └─► Database (PostgreSQL / MongoDB)
            ├─► Users
            ├─► Institutions
            ├─► Rooms
            ├─► Instructors
            ├─► Subjects
            ├─► Timetables
            └─► Constraints
```
