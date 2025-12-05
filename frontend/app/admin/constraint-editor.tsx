import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Button, StyleSheet, Switch, View } from 'react-native';

export default function ConstraintEditorScreen() {
  const [maxConsecutive, setMaxConsecutive] = useState('3');
  const [minBreak, setMinBreak] = useState('15');
  const [enforceCapacity, setEnforceCapacity] = useState(true);
  const [preventDoubleBooking, setPreventDoubleBooking] = useState(true);

  return (
    <ScreenLayout title="Constraint Editor Panel">
      <ThemedText>Configure global and custom scheduling constraints</ThemedText>

      <View style={styles.section}>
        <ThemedText type="subtitle">Hard Constraints</ThemedText>
        
        <View style={styles.row}>
          <ThemedText>Prevent Instructor Double-Booking</ThemedText>
          <Switch value={preventDoubleBooking} onValueChange={setPreventDoubleBooking} />
        </View>

        <View style={styles.row}>
          <ThemedText>Enforce Room Capacity</ThemedText>
          <Switch value={enforceCapacity} onValueChange={setEnforceCapacity} />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="subtitle">Soft Constraints</ThemedText>
        
        <FormField 
          label="Max Consecutive Sessions" 
          value={maxConsecutive} 
          onChange={setMaxConsecutive}
          placeholder="3"
        />
        
        <FormField 
          label="Minimum Break (minutes)" 
          value={minBreak} 
          onChange={setMinBreak}
          placeholder="15"
        />
      </View>

      <View style={styles.section}>
        <ThemedText type="subtitle">Custom Constraints</ThemedText>
        <ThemedText>• No classes before 9 AM</ThemedText>
        <ThemedText>• Lunch break: 12-13</ThemedText>
        <ThemedText>• Friday afternoon reserved for labs</ThemedText>
        <Button title="Add Custom Rule" onPress={() => alert('Custom rule editor')} />
      </View>

      <Button title="Save All Constraints" onPress={() => alert('Constraints saved')} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginVertical: 16, gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 4 },
});
