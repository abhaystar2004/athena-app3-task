import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function SplashScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">TimeTable Generator</ThemedText>
      <ThemedText>Generating conflict-free timetables, deterministically.</ThemedText>
      <Link href="/auth">
        <Link.Trigger>
          <ThemedText type="subtitle">Get Started</ThemedText>
        </Link.Trigger>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
