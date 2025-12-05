import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function InstitutionConfigScreen() {
  const [name, setName] = useState('University XYZ');
  const [workingDays, setWorkingDays] = useState('Mon-Fri');
  const [dailySlots, setDailySlots] = useState('9');

  return (
    <ScreenLayout title="Institution Configuration">
      <ThemedText>Configure institution-wide settings</ThemedText>

      <FormField 
        label="Institution Name" 
        value={name} 
        onChange={setName}
        placeholder="University Name"
      />
      
      <FormField 
        label="Working Days" 
        value={workingDays} 
        onChange={setWorkingDays}
        placeholder="Mon-Fri"
      />
      
      <FormField 
        label="Daily Time Slots" 
        value={dailySlots} 
        onChange={setDailySlots}
        placeholder="9"
      />

      <View style={styles.section}>
        <ThemedText type="subtitle">Time Slot Configuration</ThemedText>
        <ThemedText>9:00 - 10:00 AM</ThemedText>
        <ThemedText>10:00 - 11:00 AM</ThemedText>
        <ThemedText>11:00 - 12:00 PM</ThemedText>
        <ThemedText>... (configure more slots)</ThemedText>
      </View>

      <Button title="Save Configuration" onPress={() => alert('Configuration saved')} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginVertical: 16, gap: 4 },
});
