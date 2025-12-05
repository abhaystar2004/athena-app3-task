# Testing Checklist - Timetable Generator

## ✅ Pre-Flight Checks

- [ ] Dependencies installed (`npm install`)
- [ ] Development server starts (`npm start`)
- [ ] App loads on web/simulator

## 📱 Mobile Screens Testing

### 1. Splash Screen (`/splash`)
- [ ] Displays app title
- [ ] "Get Started" link works
- [ ] Navigates to auth screen

### 2. Authentication Screen (`/auth`)
- [ ] Form displays correctly
- [ ] "Continue" button navigates to home
- [ ] Can access both user and admin flows

### 3. Home Dashboard (`/(tabs)/`)
- [ ] All navigation links are visible
- [ ] Links to mobile screens work
- [ ] Links to admin portal work
- [ ] Proper styling and layout

### 4. Create Timetable Screen (`/create-timetable`)
- [ ] Form fields accept JSON input
- [ ] "Load Sample" populates fields correctly
- [ ] "Generate" button triggers scheduler
- [ ] Conflicts display properly
- [ ] Timetable grid renders results
- [ ] Invalid JSON shows error message
- [ ] Empty input handled gracefully

**Test Cases**:
```
✓ Small dataset (2 classes, 1 room) - Should succeed
✓ Conflicting dataset (same instructor, same time) - Should show conflicts
✓ Empty input - Should show error
✓ Invalid JSON - Should show parse error
✓ Large dataset (5+ classes) - Should complete
```

### 5. Input Constraints Screen (`/input-constraints`)
- [ ] Displays constraint input UI
- [ ] Link to create timetable works
- [ ] Form fields accept input

### 6. Conflict Rules Screen (`/conflict-rules`)
- [ ] Displays hard constraint rules
- [ ] Soft constraint inputs work
- [ ] "Save Rules" button functions
- [ ] Rules list is visible

### 7. Generated Timetable Screen (`/generated-timetable`)
- [ ] Displays sample timetable correctly
- [ ] Statistics panel shows data
- [ ] Export button triggers alert
- [ ] Compare button works

### 8. Timetable Comparison Screen (`/timetable-comparison`)
- [ ] Two versions display side-by-side
- [ ] Differences are highlighted
- [ ] Scrolling works for long lists

### 9. Conflict Detection Screen (`/conflict-detection`)
- [ ] Conflicts display in list
- [ ] Status indicator shows correctly
- [ ] "Auto-Resolve" button works
- [ ] "Manual Edit" navigation works
- [ ] Suggested fixes display

### 10. Manual Editing Screen (`/manual-editing`)
- [ ] Form fields for slot/room/instructor work
- [ ] "Validate & Save" triggers validation
- [ ] Real-time validation feedback displays
- [ ] Success message shows

### 11. Saved Timetables Screen (`/saved-timetables`)
- [ ] List of versions displays
- [ ] Each version shows metadata
- [ ] "Load" button works
- [ ] "Delete" button triggers alert

### 12. Settings Screen (`/settings`)
- [ ] Institution name field works
- [ ] Dark mode toggle functions
- [ ] Notifications toggle works
- [ ] Algorithm settings display
- [ ] "Save Settings" button works
- [ ] "Logout" button triggers alert

## 🔧 Admin Portal Testing

### 13. Admin Login (`/admin`)
- [ ] Username field works
- [ ] Password field works
- [ ] Login navigates to dashboard
- [ ] Validation for empty fields

### 14. Admin Dashboard (`/admin/dashboard`)
- [ ] All module cards display
- [ ] Navigation to all sub-screens works
- [ ] Proper layout and styling

### 15. Institution Configuration (`/admin/institution-config`)
- [ ] Form fields accept input
- [ ] Time slot list displays
- [ ] "Save Configuration" works

### 16. Room Management (`/admin/room-management`)
- [ ] Add room form works
- [ ] Room list displays correctly
- [ ] Edit button triggers alert
- [ ] Delete button works

### 17. Instructor Availability (`/admin/instructor-availability`)
- [ ] Add instructor form works
- [ ] Instructor list displays
- [ ] Availability format correct
- [ ] Edit schedule button works

### 18. Subject Setup (`/admin/subject-setup`)
- [ ] Add subject form works
- [ ] Subject list displays
- [ ] Duration field accepts numbers
- [ ] Edit/Remove buttons work

### 19. Constraint Editor (`/admin/constraint-editor`)
- [ ] Hard constraint toggles work
- [ ] Soft constraint inputs accept values
- [ ] Custom rules display
- [ ] "Add Custom Rule" works
- [ ] "Save All Constraints" works

### 20. Generation Dashboard (`/admin/generation-dashboard`)
- [ ] "Generate Timetable" triggers algorithm
- [ ] Status updates during generation
- [ ] Results display after generation
- [ ] Conflicts show properly
- [ ] Multiple versions option works

### 21. Conflict Logs (`/admin/conflict-logs`)
- [ ] Log list displays
- [ ] Severity colors work (red for high)
- [ ] Timestamps show correctly
- [ ] Scrolling works

### 22. Export Screen (`/admin/export`)
- [ ] Timetable selection works
- [ ] Format buttons change selection
- [ ] Export button triggers alert
- [ ] Export options display

## 🧮 Scheduler Algorithm Testing

### Core Functionality
- [ ] Generates timetable for valid input
- [ ] Detects instructor conflicts
- [ ] Detects room conflicts
- [ ] Validates room capacity
- [ ] Respects time slot availability
- [ ] Returns empty timetable on impossible constraints
- [ ] Returns proper conflict messages

### Test Data Sets

**Test 1: Simple Success**
```json
Classes: [{"id":"c1","subject":"Math","group":"G1","duration":1,"instructor":"I1","possibleSlots":["Mon-9"]}]
Rooms: [{"id":"r1","name":"Room A","capacity":40,"availableSlots":["Mon-9"]}]
Expected: Success, 1 entry
```

**Test 2: Instructor Conflict**
```json
Classes: [
  {"id":"c1","subject":"Math","group":"G1","duration":1,"instructor":"I1","possibleSlots":["Mon-9"]},
  {"id":"c2","subject":"Physics","group":"G2","duration":1,"instructor":"I1","possibleSlots":["Mon-9"]}
]
Rooms: [{"id":"r1","name":"R-A","capacity":40,"availableSlots":["Mon-9"]},{"id":"r2","name":"R-B","capacity":40,"availableSlots":["Mon-9"]}]
Expected: Failure or partial (instructor I1 can't be in 2 places)
```

**Test 3: Room Capacity**
```json
Classes: [{"id":"c1","subject":"Math","group":"G1","duration":1,"instructor":"I1","possibleSlots":["Mon-9"],"roomRequirements":{"capacity":100}}]
Rooms: [{"id":"r1","name":"Small","capacity":20,"availableSlots":["Mon-9"]}]
Expected: Failure (capacity too small)
```

**Test 4: Multiple Solutions**
```json
Classes: [{"id":"c1","subject":"Math","group":"G1","duration":1,"instructor":"I1","possibleSlots":["Mon-9","Mon-10"]}]
Rooms: [{"id":"r1","name":"R-A","capacity":40,"availableSlots":["Mon-9","Mon-10"]}]
Expected: Success (should pick first valid: Mon-9)
```

## 🎨 UI/UX Testing

### Layout
- [ ] All screens use proper padding
- [ ] Text is readable on light theme
- [ ] Text is readable on dark theme
- [ ] Buttons are properly sized
- [ ] Forms are user-friendly

### Navigation
- [ ] All links work
- [ ] Back navigation functions
- [ ] Deep linking works
- [ ] No broken routes

### Responsiveness
- [ ] Works on mobile viewport
- [ ] Works on tablet viewport
- [ ] Works on desktop/web
- [ ] Scrolling works on long content

### Performance
- [ ] App loads quickly
- [ ] Navigation is smooth
- [ ] No lag on form input
- [ ] Scheduler completes in reasonable time

## 🔍 Edge Cases

### Input Validation
- [ ] Empty JSON fields
- [ ] Malformed JSON
- [ ] Missing required properties
- [ ] Invalid data types
- [ ] Null/undefined values

### Scheduler Edge Cases
- [ ] No classes provided
- [ ] No rooms provided
- [ ] No available slots
- [ ] All instructors busy
- [ ] Circular dependencies

### Navigation Edge Cases
- [ ] Direct URL access
- [ ] Refresh on any page
- [ ] Browser back/forward
- [ ] Invalid routes (404)

## 🐛 Known Issues to Test

- [ ] Admin dashboard links (type errors) - Expected, routes exist
- [ ] Manual editing screen render - Should work correctly
- [ ] Theme switching - Verify persistence

## ✅ Acceptance Criteria

### Must Have
- ✓ All 20 screens accessible
- ✓ Scheduler generates valid timetables
- ✓ Conflicts detected correctly
- ✓ Navigation works throughout app
- ✓ Sample data loads and generates

### Should Have
- ✓ Forms validate input
- ✓ Error messages display
- ✓ UI is responsive
- ✓ Theme support works

### Nice to Have
- ⚠ Persistent storage (future)
- ⚠ Backend integration (future)
- ⚠ Real-time collaboration (future)

## 📊 Test Results Template

```
Date: _____________
Tester: _____________
Platform: ☐ Web  ☐ iOS  ☐ Android

Screens Tested: ___/20
Passed: ___
Failed: ___
Blocked: ___

Critical Issues:
1. _______________
2. _______________

Minor Issues:
1. _______________
2. _______________

Notes:
_______________________________________________
_______________________________________________
```

## 🚀 Pre-Deployment Checklist

- [ ] All tests pass
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Documentation complete
- [ ] README accurate
- [ ] Screenshots added
- [ ] Demo data works
- [ ] Build succeeds

## 📝 Post-Testing Actions

1. Document all bugs found
2. Prioritize fixes (critical → minor)
3. Update CHANGELOG if needed
4. Re-test after fixes
5. Get stakeholder approval
6. Proceed to deployment
