import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React from 'react';
import { Button, FlatList, StyleSheet, View } from 'react-native';

export default function SavedTimetablesScreen() {
  const savedVersions = [
    { id: '1', name: 'Fall 2025 - Version 1', date: '2025-12-01', conflicts: 0 },
    { id: '2', name: 'Fall 2025 - Version 2', date: '2025-12-02', conflicts: 2 },
    { id: '3', name: 'Spring 2026 - Draft', date: '2025-12-03', conflicts: 1 },
  ];

  return (
    <ScreenLayout title="Saved Timetables">
      <ThemedText>Manage and version your timetables</ThemedText>

      <FlatList
        data={savedVersions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <ThemedText type="subtitle">{item.name}</ThemedText>
            <ThemedText>Date: {item.date}</ThemedText>
            <ThemedText>Conflicts: {item.conflicts}</ThemedText>
            <View style={styles.actions}>
              <Button title="Load" onPress={() => alert(`Loading ${item.name}`)} />
              <Button title="Delete" onPress={() => alert(`Deleting ${item.name}`)} />
            </View>
          </View>
        )}
        style={styles.list}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: 12 },
  card: { padding: 12, borderWidth: 1, borderRadius: 8, marginBottom: 8, gap: 4 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
});
