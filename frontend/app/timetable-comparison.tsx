import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { TimetableGrid } from '@/components/timetable-grid';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function TimetableComparisonScreen() {
  const version1 = [
    { id: '1', subject: 'Math', group: 'G1', room: 'R-A', slot: 'Mon-9' },
  ];

  const version2 = [
    { id: '2', subject: 'Math', group: 'G1', room: 'R-B', slot: 'Mon-10' },
  ];

  return (
    <ScreenLayout title="Compare Timetables">
      <ThemedText>Side-by-side comparison of generated versions</ThemedText>

      <View style={styles.column}>
        <ThemedText type="subtitle">Version 1</ThemedText>
        <TimetableGrid timetable={version1} />
      </View>

      <View style={styles.column}>
        <ThemedText type="subtitle">Version 2</ThemedText>
        <TimetableGrid timetable={version2} />
      </View>

      <ThemedText type="subtitle">Differences</ThemedText>
      <ThemedText>• Math moved from Room A to Room B</ThemedText>
      <ThemedText>• Time slot changed from Mon-9 to Mon-10</ThemedText>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  column: { marginVertical: 12 },
});
