import { api } from '@/app/utils/api';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, View } from 'react-native';

export default function InstructorAvailabilityScreen() {
  const [instructorName, setInstructorName] = useState('');
  const [availability, setAvailability] = useState('');
  const [loading, setLoading] = useState(false);

  const instructors = [
    { id: '1', name: 'Dr. Smith', dept: 'Mathematics', available: 'Mon-Fri: 9-17' },
    { id: '2', name: 'Dr. Jones', dept: 'Physics', available: 'Mon-Wed: 10-16' },
    { id: '3', name: 'Dr. Lee', dept: 'Chemistry', available: 'Tue-Thu: 9-15' },
  ];

  async function addInstructor() {
    if (!instructorName || !availability) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      // Parse unavailable slots from availability string (e.g., "08:00,12:00")
      const unavailableSlots = availability.split(',').map(s => s.trim());
      
      const result = await api.createInstructor({
        name: instructorName,
        unavailable_slots: unavailableSlots,
      });
      Alert.alert('Success', `Instructor created with ID: ${result.id}`);
      setInstructorName('');
      setAvailability('');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to create instructor');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenLayout title="Instructor Availability">
      <ThemedText>Configure instructor schedules and availability windows</ThemedText>

      <View style={styles.form}>
        <FormField 
          label="Instructor Name" 
          value={instructorName} 
          onChange={setInstructorName}
          placeholder="Dr. Smith"
        />
        
        <FormField 
          label="Unavailable Slots (comma-separated, e.g., 08:00,12:00)" 
          value={availability} 
          onChange={setAvailability}
          placeholder="08:00,12:00"
        />

        <Button title={loading ? "Creating..." : "Add Instructor"} onPress={addInstructor} disabled={loading} />
      </View>

      <ThemedText type="subtitle">Current Instructors</ThemedText>
      <FlatList
        data={instructors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <ThemedText type="subtitle">{item.name}</ThemedText>
            <ThemedText>Department: {item.dept}</ThemedText>
            <ThemedText>Available: {item.available}</ThemedText>
            <View style={styles.actions}>
              <Button title="Edit Schedule" onPress={() => alert(`Editing ${item.name}`)} />
            </View>
          </View>
        )}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: { marginVertical: 12, gap: 8 },
  card: { padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 6, gap: 4 },
  actions: { marginTop: 8 },
});
