import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';

export default function ConflictRulesScreen() {
  const [maxConsecutive, setMaxConsecutive] = useState('3');
  const [lunchBreak, setLunchBreak] = useState('12-13');

  return (
    <ScreenLayout title="Conflict Rules">
      <ThemedText>Define scheduling rules and constraints</ThemedText>
      
      <FormField 
        label="Max Consecutive Sessions" 
        value={maxConsecutive} 
        onChange={setMaxConsecutive}
        placeholder="3"
      />
      
      <FormField 
        label="Lunch Break Period" 
        value={lunchBreak} 
        onChange={setLunchBreak}
        placeholder="12-13"
      />

      <View style={styles.section}>
        <ThemedText type="subtitle">Active Rules:</ThemedText>
        <ThemedText>• No instructor double-booking</ThemedText>
        <ThemedText>• No room conflicts</ThemedText>
        <ThemedText>• Respect time slot availability</ThemedText>
        <ThemedText>• Room capacity validation</ThemedText>
      </View>

      <Button title="Save Rules" onPress={() => alert('Rules saved')} />
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginVertical: 16, gap: 8 },
});
