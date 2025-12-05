# Timetable Generator - Quick Start Guide

## 🎯 Testing the Application

### 1. Start the Development Server

```bash
npm start
```

Then press `w` for web, `a` for Android emulator, or `i` for iOS simulator.

### 2. Navigate Through Screens

**From Home Screen**, you can access:

#### Mobile User Flow:
1. **Splash** → **Auth** → **Home Dashboard**
2. **Create Timetable** - Test the scheduler with sample data
3. **Input Constraints** - Configure scheduling parameters
4. **Generated Timetable** - View results
5. **Conflict Detection** - See conflict validation
6. **Manual Editing** - Adjust schedules
7. **Saved Timetables** - Version management

#### Admin Flow:
1. **Admin Login** (`/admin`)
2. **Dashboard** - Access all admin features
3. **Room Management** - Configure resources
4. **Instructor Availability** - Set schedules
5. **Generation Dashboard** - Run scheduler

### 3. Test the Scheduler

Go to **Create Timetable** screen and click "Load Sample" to populate with test data, then click "Generate" to see the algorithm in action.

## 🔧 Customization Guide

### Adding New Constraints

Edit `app/utils/scheduler.ts`:

```typescript
function isBusy(slot: string, instructor: string, roomId: string) {
  // Add your custom validation logic here
  for (const a of assignments) {
    if (a.slot === slot) {
      // Example: Check for lunch break
      if (slot.includes('12-13')) {
        return 'Lunch break violation';
      }
      
      if (a.instructor === instructor) return 'Instructor double-booked';
      if (a.room === roomId) return 'Room double-booked';
    }
  }
  return null;
}
```

### Adding New Screens

1. Create file in `app/your-screen.tsx`
2. Use the `ScreenLayout` component:

```tsx
import { ScreenLayout } from '@/components/screen-layout';

export default function YourScreen() {
  return (
    <ScreenLayout title="Your Title">
      {/* Your content */}
    </ScreenLayout>
  );
}
```

3. Link from home: Add to `app/(tabs)/index.tsx`

### Extending the Scheduler

#### Add Interval Trees for Overlap Detection

```typescript
// In app/utils/scheduler.ts

type Interval = { start: number; end: number; id: string };

function hasOverlap(intervals: Interval[], newInterval: Interval): boolean {
  return intervals.some(i => 
    (newInterval.start < i.end && newInterval.end > i.start)
  );
}
```

#### Implement Graph Coloring

```typescript
type Graph = Map<string, Set<string>>;

function buildConflictGraph(classes: ClassTask[]): Graph {
  const graph = new Map<string, Set<string>>();
  
  for (let i = 0; i < classes.length; i++) {
    for (let j = i + 1; j < classes.length; j++) {
      // If same instructor or overlapping slots
      if (classes[i].instructor === classes[j].instructor) {
        if (!graph.has(classes[i].id)) graph.set(classes[i].id, new Set());
        if (!graph.has(classes[j].id)) graph.set(classes[j].id, new Set());
        
        graph.get(classes[i].id)!.add(classes[j].id);
        graph.get(classes[j].id)!.add(classes[i].id);
      }
    }
  }
  
  return graph;
}
```

## 📊 Sample Datasets

### Small Dataset (Quick Test)

```json
{
  "classes": [
    {"id": "c1", "subject": "Math 101", "group": "G1", "duration": 1, "instructor": "Dr. Smith", "possibleSlots": ["Mon-9", "Mon-10"]},
    {"id": "c2", "subject": "Physics 201", "group": "G2", "duration": 1, "instructor": "Dr. Jones", "possibleSlots": ["Mon-9", "Mon-11"]}
  ],
  "rooms": [
    {"id": "r1", "name": "Room A", "capacity": 40, "availableSlots": ["Mon-9", "Mon-10", "Mon-11"]},
    {"id": "r2", "name": "Room B", "capacity": 30, "availableSlots": ["Mon-9", "Mon-10", "Mon-11"]}
  ]
}
```

### Large Dataset (Stress Test)

```json
{
  "classes": [
    {"id": "c1", "subject": "Math 101", "group": "G1", "duration": 1, "instructor": "I1", "possibleSlots": ["Mon-9", "Mon-10", "Tue-9"]},
    {"id": "c2", "subject": "Math 102", "group": "G2", "duration": 1, "instructor": "I1", "possibleSlots": ["Mon-11", "Tue-10"]},
    {"id": "c3", "subject": "Physics 201", "group": "G1", "duration": 1, "instructor": "I2", "possibleSlots": ["Mon-9", "Wed-9"]},
    {"id": "c4", "subject": "Chemistry", "group": "G3", "duration": 1, "instructor": "I3", "possibleSlots": ["Mon-10", "Thu-9"]},
    {"id": "c5", "subject": "Biology", "group": "G1", "duration": 1, "instructor": "I4", "possibleSlots": ["Mon-11", "Fri-9"]}
  ],
  "rooms": [
    {"id": "r1", "name": "Hall A", "capacity": 100, "availableSlots": ["Mon-9", "Mon-10", "Mon-11", "Tue-9", "Tue-10", "Wed-9", "Thu-9", "Fri-9"]},
    {"id": "r2", "name": "Room B", "capacity": 40, "availableSlots": ["Mon-9", "Mon-10", "Mon-11", "Tue-9", "Tue-10", "Wed-9", "Thu-9", "Fri-9"]},
    {"id": "r3", "name": "Lab 1", "capacity": 25, "availableSlots": ["Mon-9", "Mon-10", "Mon-11", "Tue-9", "Tue-10", "Wed-9", "Thu-9", "Fri-9"]}
  ]
}
```

## 🐛 Troubleshooting

### Issue: "No timetable available"
- Ensure JSON is valid
- Check that rooms have sufficient slots
- Verify instructor availability matches class requirements

### Issue: "Conflicts detected"
- Review conflict messages
- Adjust constraints in Conflict Rules screen
- Use Manual Editing to resolve specific conflicts

### Issue: Navigation errors
- Ensure all screen files are in the `app/` directory
- Check that Links use correct paths (e.g., `/create-timetable` not `create-timetable`)

## 🚀 Performance Optimization

For large datasets:
1. Reduce `possibleSlots` to most likely candidates
2. Sort classes by constraints (most restrictive first)
3. Use early termination in backtracking
4. Consider adding caching for repeated validations

## 📱 Deployment

### Build for Production

```bash
# Build for Android
npm run build:android

# Build for iOS
npm run build:ios

# Build for Web
npm run build:web
```

### Backend Integration (Optional)

Replace the frontend scheduler with API calls:

```typescript
async function generateTimetable(input: SchedulerInput) {
  const response = await fetch('https://api.yourserver.com/generate', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return response.json();
}
```

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [Constraint Satisfaction Problems](https://en.wikipedia.org/wiki/Constraint_satisfaction_problem)
- [Graph Coloring Algorithms](https://en.wikipedia.org/wiki/Graph_coloring)

## 💡 Tips

- Start with small datasets to verify logic
- Use the comparison screen to evaluate different constraint configurations
- Export timetables regularly to avoid data loss
- Monitor conflict logs in admin portal for patterns
