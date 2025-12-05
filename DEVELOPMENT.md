# Development Guide - Timetable Generator

## 🎯 Project Overview

This is a React Native (Expo) application for generating conflict-free timetables using deterministic algorithms.

## 📂 Project Structure

```
timeTableGenerator/
├── app/                          # Application screens and routes
│   ├── (tabs)/                   # Tab navigation
│   │   ├── index.tsx            # Home screen with navigation links
│   │   ├── explore.tsx          # Explore tab
│   │   └── _layout.tsx          # Tab layout configuration
│   ├── admin/                    # Admin portal screens
│   │   ├── index.tsx            # Admin login
│   │   ├── dashboard.tsx        # Admin dashboard
│   │   ├── institution-config.tsx
│   │   ├── room-management.tsx
│   │   ├── instructor-availability.tsx
│   │   ├── subject-setup.tsx
│   │   ├── constraint-editor.tsx
│   │   ├── generation-dashboard.tsx
│   │   ├── conflict-logs.tsx
│   │   └── export.tsx
│   ├── utils/                    # Utility functions
│   │   ├── scheduler.ts         # Timetable generation algorithm
│   │   └── index.ts             # Utils exports
│   ├── splash.tsx               # Splash screen
│   ├── auth.tsx                 # Authentication
│   ├── create-timetable.tsx     # Timetable creation
│   ├── input-constraints.tsx    # Constraint input
│   ├── conflict-rules.tsx       # Rules configuration
│   ├── generated-timetable.tsx  # Timetable display
│   ├── timetable-comparison.tsx # Version comparison
│   ├── conflict-detection.tsx   # Conflict viewer
│   ├── manual-editing.tsx       # Manual adjustments
│   ├── saved-timetables.tsx     # Version management
│   ├── settings.tsx             # App settings
│   └── _layout.tsx              # Root layout
├── components/                   # Reusable components
│   ├── ui/                      # UI primitives
│   ├── screen-layout.tsx        # Screen wrapper
│   ├── form-field.tsx           # Form input
│   ├── timetable-grid.tsx       # Timetable display
│   ├── conflict-list.tsx        # Conflict display
│   ├── themed-text.tsx          # Themed text
│   ├── themed-view.tsx          # Themed view
│   └── index.ts                 # Component exports
├── constants/                    # App constants
│   └── theme.ts                 # Theme configuration
├── hooks/                        # Custom hooks
│   ├── use-color-scheme.ts
│   └── use-theme-color.ts
├── assets/                       # Static assets
│   └── images/
├── README.md                     # Main documentation
├── QUICKSTART.md                # Quick start guide
├── IMPLEMENTATION_SUMMARY.md    # Implementation details
└── package.json                 # Dependencies
```

## 🛠️ Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Routing**: Expo Router (file-based)
- **Styling**: StyleSheet API
- **State**: React Hooks (useState)
- **Navigation**: Expo Router Links

## 🚀 Development Workflow

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

Options:
- Press `w` - Web browser
- Press `a` - Android emulator
- Press `i` - iOS simulator

### 3. File-Based Routing

Expo Router uses the file system for navigation:

- `app/splash.tsx` → `/splash`
- `app/admin/dashboard.tsx` → `/admin/dashboard`
- `app/(tabs)/index.tsx` → `/` (root)

### 4. Create New Screen

```tsx
// app/new-screen.tsx
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';

export default function NewScreen() {
  return (
    <ScreenLayout title="New Screen">
      <ThemedText>Content here</ThemedText>
    </ScreenLayout>
  );
}
```

### 5. Add Navigation Link

```tsx
// In app/(tabs)/index.tsx
<Link href="/new-screen">
  <Link.Trigger>
    <Button title="New Screen" onPress={() => {}} />
  </Link.Trigger>
</Link>
```

## 🧮 Scheduler Algorithm

### Location
`app/utils/scheduler.ts`

### Key Functions

```typescript
// Generate a timetable
generateTimetable(input: SchedulerInput): {
  ok: boolean;
  timetable: TimetableEntry[];
  conflicts: string[];
}

// Types
type ClassTask = {
  id: string;
  subject: string;
  group: string;
  duration: number;
  instructor: string;
  possibleSlots: string[];
  roomRequirements?: { capacity?: number };
}

type Room = {
  id: string;
  name: string;
  capacity: number;
  availableSlots: string[];
}
```

### Algorithm Flow

1. **Input Validation**: Parse classes and rooms
2. **Conflict Graph**: Build relationships between tasks
3. **Backtracking**: Recursively assign slots
4. **Forward Checking**: Validate each assignment
5. **Conflict Detection**: Check for violations
6. **Output**: Return timetable or conflicts

### Extending the Algorithm

```typescript
// Add custom constraint
function isValid(task: ClassTask, slot: string, room: Room): boolean {
  // Your validation logic
  if (slot.includes('Friday-afternoon')) {
    return task.subject.includes('Lab'); // Only labs on Fri afternoon
  }
  return true;
}
```

## 🎨 Styling Guidelines

### Use Themed Components

```tsx
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

<ThemedView style={styles.container}>
  <ThemedText type="title">Title</ThemedText>
  <ThemedText type="subtitle">Subtitle</ThemedText>
  <ThemedText>Regular text</ThemedText>
</ThemedView>
```

### StyleSheet API

```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
```

### Theme Colors

```tsx
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const colorScheme = useColorScheme();
const tintColor = Colors[colorScheme ?? 'light'].tint;
```

## 🧩 Common Patterns

### Form Input

```tsx
import { FormField } from '@/components/form-field';

const [value, setValue] = useState('');

<FormField 
  label="Field Label" 
  value={value} 
  onChange={setValue}
  placeholder="Placeholder text"
/>
```

### Button with Navigation

```tsx
import { Link } from 'expo-router';
import { Button } from 'react-native';

<Link href="/target-screen">
  <Link.Trigger>
    <Button title="Navigate" onPress={() => {}} />
  </Link.Trigger>
</Link>
```

### List Rendering

```tsx
import { FlatList } from 'react-native';

<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View>{/* Item content */}</View>
  )}
/>
```

## 🧪 Testing

### Manual Testing

1. Navigate to each screen from home
2. Test scheduler with sample data
3. Verify conflict detection
4. Check navigation flows
5. Test on multiple platforms (web, iOS, Android)

### Test Scenarios

**Scheduler**:
- Small dataset (2-3 classes)
- Large dataset (10+ classes)
- Impossible constraints
- Empty input
- Invalid JSON

**Navigation**:
- All links from home screen
- Admin portal access
- Back navigation
- Deep linking

## 📦 Building for Production

### Web

```bash
npx expo export:web
```

### Android

```bash
npx expo build:android
```

### iOS

```bash
npx expo build:ios
```

## 🔧 Troubleshooting

### "Module not found"
- Run `npm install`
- Clear cache: `npx expo start -c`

### TypeScript errors
- Check imports use `@/` alias
- Verify all required props are passed

### Navigation issues
- Ensure files are in `app/` directory
- Check route paths match file structure

## 📚 Resources

- [Expo Docs](https://docs.expo.dev/)
- [React Native Docs](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [TypeScript](https://www.typescriptlang.org/)

## 💡 Best Practices

1. **Component Reusability**: Use shared components
2. **Type Safety**: Define TypeScript types
3. **Consistent Styling**: Use theme colors
4. **Error Handling**: Validate inputs
5. **Documentation**: Comment complex logic
6. **Performance**: Avoid unnecessary re-renders
7. **Accessibility**: Add labels and hints

## 🎯 Next Development Steps

1. **Backend Integration**
   - Create API endpoints
   - Add authentication
   - Database persistence

2. **Enhanced UI**
   - Drag-and-drop editor
   - Calendar view
   - Charts and graphs

3. **Advanced Features**
   - Real-time collaboration
   - Push notifications
   - Offline support

4. **Testing**
   - Unit tests (Jest)
   - E2E tests (Detox)
   - Performance testing

## 📞 Support

For issues or questions:
1. Check QUICKSTART.md
2. Review IMPLEMENTATION_SUMMARY.md
3. Consult inline code comments
