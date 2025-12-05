import { api } from '@/app/utils/api';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, View } from 'react-native';

export default function RoomManagementScreen() {
  const [roomName, setRoomName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [loading, setLoading] = useState(false);

  const rooms = [
    { id: '1', name: 'Room A', capacity: 40, type: 'Lecture Hall' },
    { id: '2', name: 'Room B', capacity: 30, type: 'Classroom' },
    { id: '3', name: 'Lab 1', capacity: 25, type: 'Laboratory' },
  ];

  async function addRoom() {
    if (!roomName || !capacity) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const result = await api.createRoom({
        name: roomName,
        capacity: parseInt(capacity),
      });
      Alert.alert('Success', `Room created with ID: ${result.id}`);
      setRoomName('');
      setCapacity('');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to create room');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenLayout title="Room and Resource Management">
      <ThemedText>Manage rooms, labs, and facilities</ThemedText>

      <View style={styles.form}>
        <FormField 
          label="Room Name" 
          value={roomName} 
          onChange={setRoomName}
          placeholder="Room A"
        />
        
        <FormField 
          label="Capacity" 
          value={capacity} 
          onChange={setCapacity}
          placeholder="40"
        />

        <Button title={loading ? "Creating..." : "Add Room"} onPress={addRoom} disabled={loading} />
      </View>

      <ThemedText type="subtitle">Existing Rooms</ThemedText>
      <FlatList
        data={rooms}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.roomCard}>
            <ThemedText type="subtitle">{item.name}</ThemedText>
            <ThemedText>Capacity: {item.capacity}</ThemedText>
            <ThemedText>Type: {item.type}</ThemedText>
            <View style={styles.actions}>
              <Button title="Edit" onPress={() => alert(`Editing ${item.name}`)} />
              <Button title="Delete" onPress={() => alert(`Deleting ${item.name}`)} />
            </View>
          </View>
        )}
      />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: { marginVertical: 12, gap: 8 },
  roomCard: { padding: 12, borderWidth: 1, borderRadius: 8, marginVertical: 6, gap: 4 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 8 },
});
