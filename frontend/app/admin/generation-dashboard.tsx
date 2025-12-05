import { api } from '@/app/utils/api';
import { ConflictList } from '@/components/conflict-list';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { TimetableGrid } from '@/components/timetable-grid';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';

export default function GenerationDashboardScreen() {
  const [status, setStatus] = useState<'idle' | 'generating' | 'done'>('idle');
  const [result, setResult] = useState<any>(null);
  const [timeSlots, setTimeSlots] = useState('09:00,10:00,11:00,13:00,14:00');
  const [maxVersions, setMaxVersions] = useState('2');

  async function generateTimetable() {
    setStatus('generating');
    try {
      const slots = timeSlots.split(',').map(s => s.trim());
      const response = await api.generateTimetable({
        time_slots: slots,
        max_versions: parseInt(maxVersions) || 2,
      });
      
      const timetable = response.schedules || [];
      setResult({
        timetable: timetable,
        conflicts: [],
        versionId: response.version_id,
      });
      setStatus('done');
      Alert.alert('Success', `Generated ${timetable.length} timetable entries`);
    } catch (error) {
      setStatus('idle');
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to generate timetable');
    }
  }

  return (
    <ScreenLayout title="Timetable Generation Dashboard">
      <ThemedText>Execute generation algorithms and monitor progress</ThemedText>

      <View style={styles.form}>
        <ThemedText>Time Slots (comma-separated):</ThemedText>
        <ThemedText style={styles.input}>{timeSlots}</ThemedText>
        
        <ThemedText>Max Versions:</ThemedText>
        <ThemedText style={styles.input}>{maxVersions}</ThemedText>
      </View>

      <View style={styles.controls}>
        <Button 
          title={status === 'generating' ? 'Generating...' : 'Generate Timetable'} 
          onPress={generateTimetable}
          disabled={status === 'generating'}
        />
      </View>

      <View style={styles.status}>
        <ThemedText type="subtitle">Status: {status}</ThemedText>
        {status === 'generating' && <ThemedText>Running backtracking algorithm...</ThemedText>}
        {status === 'done' && <ThemedText>✅ Generation complete</ThemedText>}
      </View>

      {result && (
        <>
          <ThemedText type="subtitle">Conflicts</ThemedText>
          <ConflictList conflicts={result.conflicts} />

          <ThemedText type="subtitle">Generated Timetable</ThemedText>
          <TimetableGrid timetable={result.timetable} />
        </>
      )}
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: { marginVertical: 12, gap: 8 },
  input: { padding: 8, borderWidth: 1, borderRadius: 4, marginBottom: 8 },
  controls: { flexDirection: 'row', gap: 8, marginVertical: 12 },
  status: { marginVertical: 12, gap: 4 },
});
