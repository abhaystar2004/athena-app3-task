import { ThemedText as TText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';

export default function AuthScreen() {
  const [user, setUser] = useState('');
  const router = useRouter();

  function login() {
    // placeholder auth - in real app replace with proper auth flow
    router.push('/(tabs)');
  }

  return (
    <ThemedView style={styles.container}>
      <TText type="title">Sign In</TText>
      <TText>Administrator or User</TText>
      <Link href="/(tabs)">
        <Link.Trigger>
          <TText type="subtitle" onPress={login}>Continue</TText>
        </Link.Trigger>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 } });
