import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function TimetableGrid({ timetable }: { timetable: Array<any> }) {
  if (!timetable || timetable.length === 0) return <Text>No timetable available</Text>;

  return (
    <View style={styles.container}>
      {timetable.map((entry: any) => (
        <View key={entry.id} style={styles.card}>
          <Text style={styles.title}>{entry.subject}</Text>
          <Text>{`Group: ${entry.group}`}</Text>
          <Text>{`Room: ${entry.room}`}</Text>
          <Text>{`Slot: ${entry.slot}`}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  card: { padding: 8, borderWidth: 1, borderRadius: 6 },
  title: { fontWeight: '600' },
});
