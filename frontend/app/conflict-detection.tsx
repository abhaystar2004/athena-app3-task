import { ConflictList } from '@/components/conflict-list';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function ConflictDetectionScreen() {
  const conflicts = [
    'Instructor Dr. Smith double-booked at Mon-9',
    'Room A exceeds capacity for Group G3',
  ];

  return (
    <ScreenLayout title="Conflict Detection">
      <ThemedText>Real-time conflict validation</ThemedText>

      <View style={styles.status}>
        <ThemedText type="subtitle">Status: {conflicts.length > 0 ? '⚠️ Conflicts Found' : '✅ No Conflicts'}</ThemedText>
      </View>

      <ConflictList conflicts={conflicts} />

      <View style={styles.actions}>
        <Button title="Auto-Resolve" onPress={() => alert('Attempting auto-resolution...')} />
        <Button title="Manual Edit" onPress={() => alert('Navigate to manual editor')} />
      </View>

      <ThemedText type="subtitle">Suggested Fixes:</ThemedText>
      <ThemedText>• Move Dr. Smith's session to Mon-10</ThemedText>
      <ThemedText>• Assign Group G3 to larger Room B</ThemedText>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  status: { marginVertical: 12 },
  actions: { flexDirection: 'row', gap: 8, marginVertical: 16 },
});
