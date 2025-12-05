import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function ConflictList({ conflicts }: { conflicts: Array<string> }) {
  if (!conflicts || conflicts.length === 0) return <Text>No conflicts detected</Text>;

  return (
    <View style={styles.container}>
      {conflicts.map((c, i) => (
        <View key={i} style={styles.row}>
          <Text style={styles.conflict}>{c}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: 6 }, row: { padding: 6 }, conflict: { color: 'red' } });
