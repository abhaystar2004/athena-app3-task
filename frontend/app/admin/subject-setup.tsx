import { api } from '@/app/utils/api';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, View } from 'react-native';

export default function SubjectSetupScreen() {
  const [subjectName, setSubjectName] = useState('');
  const [duration, setDuration] = useState('');
  const [instructorId, setInstructorId] = useState('');
  const [groupId, setGroupId] = useState('');
  const [loading, setLoading] = useState(false);

  const subjects = [
    { id: '1', name: 'Mathematics 101', duration: 1, instructor: 'Dr. Smith', group: 'G1' },
    { id: '2', name: 'Physics 201', duration: 2, instructor: 'Dr. Jones', group: 'G2' },
    { id: '3', name: 'Chemistry Lab', duration: 3, instructor: 'Dr. Lee', group: 'G1' },
  ];

  async function addSubject() {
    if (!subjectName || !duration || !instructorId || !groupId) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const result = await api.createSubject({
        name: subjectName,
        duration_minutes: parseInt(duration),
        instructor_id: parseInt(instructorId),
        group_id: parseInt(groupId),
      });
      Alert.alert('Success', `Subject created with ID: ${result.id}`);
      setSubjectName('');
      setDuration('');
      setInstructorId('');
      setGroupId('');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to create subject');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenLayout title="Subject or Module Setup">
      <ThemedText>Define subjects, modules, durations, and assignments</ThemedText>

      <View style={styles.form}>
        <FormField 
          label="Subject Name" 
          value={subjectName} 
          onChange={setSubjectName}
          placeholder="Mathematics 101"
        />
        
        <FormField 
          label="Duration (minutes)" 
          value={duration} 
          onChange={setDuration}
          placeholder="60"
        />

        <FormField 
          label="Instructor ID" 
          value={instructorId} 
          onChange={setInstructorId}
          placeholder="1"
        />

        <FormField 
          label="Group ID" 
          value={groupId} 
          onChange={setGroupId}
          placeholder="1"
        />

        <Button title={loading ? "Creating..." : "Add Subject"} onPress={addSubject} disabled={loading} />
      </View>

      <ThemedText type="subtitle">Configured Subjects</ThemedText>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.subjectCard}>
            <ThemedText type="subtitle">{item.name}</ThemedText>
            <ThemedText>Duration: {item.duration} slot(s)</ThemedText>
            <ThemedText>Instructor: {item.instructor}</ThemedText>
            <ThemedText>Group: {item.group}</ThemedText>
            <View style={styles.actions}>
              <Button title="Edit" onPress={() => alert(`Editing ${item.name}`)} />
              <Button title="Remove" onPress={() => alert(`Removing ${item.name}`)} />
            </View>
          </View>
        )}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: { marginVertical: 12, gap: 8 },
  subjectCard: { padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 6, gap: 4 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
});
