import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Button, StyleSheet, Switch, View } from 'react-native';

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [institution, setInstitution] = useState('University XYZ');

  return (
    <ScreenLayout title="Settings">
      <FormField 
        label="Institution Name" 
        value={institution} 
        onChange={setInstitution}
        placeholder="University XYZ"
      />

      <View style={styles.row}>
        <ThemedText>Dark Mode</ThemedText>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <View style={styles.row}>
        <ThemedText>Notifications</ThemedText>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>

      <View style={styles.section}>
        <ThemedText type="subtitle">Algorithm Settings</ThemedText>
        <ThemedText>Scheduler: Backtracking with Graph Coloring</ThemedText>
        <ThemedText>Conflict Check: Real-time Validation</ThemedText>
      </View>

      <Button title="Save Settings" onPress={() => alert('Settings saved')} />
      
      <View style={styles.footer}>
        <ThemedText>Version 1.0.0</ThemedText>
        <Button title="Logout" onPress={() => alert('Logged out')} />
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8 },
  section: { marginVertical: 16, gap: 4 },
  footer: { marginTop: 24, gap: 8 },
});
