import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export default function ConflictLogsScreen() {
  const logs = [
    { id: '1', timestamp: '2025-12-05 10:30', type: 'Instructor Conflict', message: 'Dr. Smith double-booked at Mon-9', severity: 'high' },
    { id: '2', timestamp: '2025-12-05 10:35', type: 'Room Capacity', message: 'Room A exceeds capacity for G3', severity: 'medium' },
    { id: '3', timestamp: '2025-12-05 10:40', type: 'Resolved', message: 'Auto-resolved Dr. Smith conflict', severity: 'low' },
  ];

  return (
    <ScreenLayout title="Conflict Logs Viewer">
      <ThemedText>Historical conflict detection and resolution logs</ThemedText>

      <FlatList
        data={logs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.logCard, item.severity === 'high' && styles.high]}>
            <ThemedText type="subtitle">{item.type}</ThemedText>
            <ThemedText>{item.message}</ThemedText>
            <ThemedText style={styles.timestamp}>{item.timestamp}</ThemedText>
          </View>
        )}
        style={styles.list}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: 12 },
  logCard: { padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 6, gap: 4 },
  high: { borderColor: 'red', backgroundColor: '#ffe6e6' },
  timestamp: { fontSize: 12, color: '#666', marginTop: 4 },
});
