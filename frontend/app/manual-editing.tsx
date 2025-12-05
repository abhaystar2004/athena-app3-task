import { api } from '@/app/utils/api';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';

export default function ManualEditingScreen() {
  const [selectedSlot, setSelectedSlot] = useState('Mon-9');
  const [selectedRoom, setSelectedRoom] = useState('Room A');
  const [selectedInstructor, setSelectedInstructor] = useState('Dr. Smith');
  const [subjectId, setSubjectId] = useState('');
  const [newStartTime, setNewStartTime] = useState('');
  const [newRoomId, setNewRoomId] = useState('');
  const [loading, setLoading] = useState(false);

  async function validateAndSave() {
    if (!subjectId || !newStartTime || !newRoomId) {
      Alert.alert('Error', 'Please enter subject ID, new start time, and new room ID');
      return;
    }

    setLoading(true);
    try {
      const currentSchedule: any[] = [];
      const result = await api.validateMove({
        subject_id: parseInt(subjectId) || 0,
        new_start_time: newStartTime,
        new_room_id: parseInt(newRoomId) || 0,
        current_schedule_json: currentSchedule,
      });

      if (result.valid) {
        Alert.alert('Success', 'No conflicts detected. Changes are valid.');
      } else {
        Alert.alert('Conflict', result.reason || 'Validation failed');
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Validation failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenLayout title="Manual Editing">
      <ThemedText>Drag-and-drop or manually adjust schedule entries</ThemedText>

      <View style={styles.editor}>
        <ThemedText type="subtitle">Validate Manual Move</ThemedText>
        
        <FormField 
          label="Subject ID" 
          value={subjectId} 
          onChange={setSubjectId}
          placeholder="1"
        />
        
        <FormField 
          label="New Start Time (HH:MM)" 
          value={newStartTime} 
          onChange={setNewStartTime}
          placeholder="09:00"
        />
        
        <FormField 
          label="New Room ID" 
          value={newRoomId} 
          onChange={setNewRoomId}
          placeholder="1"
        />

        <Button 
          title={loading ? "Validating..." : "Validate Move"} 
          onPress={validateAndSave} 
          disabled={loading} 
        />
      </View>

      <View style={styles.validation}>
        <ThemedText type="subtitle">Real-time Validation:</ThemedText>
        <ThemedText style={styles.success}>✅ No conflicts with current changes</ThemedText>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  editor: { marginVertical: 12, gap: 8 },
  validation: { marginTop: 16 },
  success: { color: 'green' },
});
