import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button } from 'react-native';

export default function AdminLoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  function handleLogin() {
    // Placeholder authentication
    if (username && password) {
      router.push('/admin/dashboard');
    } else {
      alert('Please enter credentials');
    }
  }

  return (
    <ScreenLayout title="Admin Portal Login">
      <ThemedText>Administrative access for timetable management</ThemedText>

      <FormField 
        label="Username" 
        value={username} 
        onChange={setUsername}
        placeholder="admin"
      />
      
      <FormField 
        label="Password" 
        value={password} 
        onChange={setPassword}
        placeholder="••••••••"
      />

      <Button title="Login" onPress={handleLogin} />
    </ScreenLayout>
  );
}
