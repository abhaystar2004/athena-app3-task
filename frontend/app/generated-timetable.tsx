import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { TimetableGrid } from '@/components/timetable-grid';
import React from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function GeneratedTimetableScreen() {
  // Sample generated timetable data
  const sampleTimetable = [
    { id: '1', subject: 'Mathematics', group: 'G1', room: 'Room A', slot: 'Mon-9', instructor: 'Dr. Smith' },
    { id: '2', subject: 'Physics', group: 'G1', room: 'Room B', slot: 'Mon-10', instructor: 'Dr. Jones' },
    { id: '3', subject: 'Chemistry', group: 'G2', room: 'Room A', slot: 'Mon-10', instructor: 'Dr. Lee' },
  ];

  return (
    <ScreenLayout title="Generated Timetable">
      <ThemedText>Review your conflict-free timetable</ThemedText>
      
      <View style={styles.actions}>
        <Button title="Export PDF" onPress={() => alert('Export feature coming soon')} />
        <Button title="Compare" onPress={() => alert('Navigate to comparison')} />
      </View>

      <TimetableGrid timetable={sampleTimetable} />

      <View style={styles.stats}>
        <ThemedText type="subtitle">Statistics</ThemedText>
        <ThemedText>Total Sessions: {sampleTimetable.length}</ThemedText>
        <ThemedText>Conflicts: 0</ThemedText>
        <ThemedText>Room Utilization: 85%</ThemedText>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', gap: 8, marginVertical: 12 },
  stats: { marginTop: 16, gap: 4 },
});
