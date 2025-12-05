import { ConflictList } from '@/components/conflict-list';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { TimetableGrid } from '@/components/timetable-grid';
import React, { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import { ClassTask, generateTimetable, Room } from './utils/scheduler';

export default function CreateTimetableScreen() {
  const [classesJson, setClassesJson] = useState('');
  const [roomsJson, setRoomsJson] = useState('');
  const [result, setResult] = useState<any>(null);

  function useSample() {
    const sampleClasses: ClassTask[] = [
      { id: 'c1', subject: 'Math', group: 'G1', duration: 1, instructor: 'I1', possibleSlots: ['Mon-9','Mon-10'] },
      { id: 'c2', subject: 'Physics', group: 'G1', duration: 1, instructor: 'I2', possibleSlots: ['Mon-9','Mon-11'] },
    ];
    const sampleRooms: Room[] = [ { id: 'r1', name: 'Room A', capacity: 40, availableSlots: ['Mon-9','Mon-10','Mon-11'] } ];

    setClassesJson(JSON.stringify(sampleClasses, null, 2));
    setRoomsJson(JSON.stringify(sampleRooms, null, 2));
  }

  function generate() {
    try {
      const classes = classesJson ? (JSON.parse(classesJson) as ClassTask[]) : [];
      const rooms = roomsJson ? (JSON.parse(roomsJson) as Room[]) : [];
      const slots = Array.from(new Set(classes.flatMap((c: any) => c.possibleSlots)));
      const out = generateTimetable({ classes, rooms, slots });
      setResult(out);
    } catch (err) {
      setResult({ ok: false, timetable: [], conflicts: ['Invalid input JSON'] });
    }
  }

  return (
    <ScreenLayout title="Create Timetable">
      <FormField label="Classes (JSON)" value={classesJson} onChange={setClassesJson} placeholder='[{{"id":"c1","subject":"..."}}]' />
      <FormField label="Rooms (JSON)" value={roomsJson} onChange={setRoomsJson} placeholder='[{{"id":"r1","name":"Room"}}]' />
      <View style={styles.row}>
        <Button title="Load Sample" onPress={useSample} />
        <Button title="Generate" onPress={generate} />
      </View>

      <ThemedText type="subtitle">Conflicts</ThemedText>
      <ConflictList conflicts={result?.conflicts ?? []} />

      <ThemedText type="subtitle">Timetable</ThemedText>
      <TimetableGrid timetable={result?.timetable ?? []} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginVertical: 12 } });
