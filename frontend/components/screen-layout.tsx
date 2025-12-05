import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export function ScreenLayout({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <ThemedView style={styles.container}>
      {title ? <ThemedText type="title">{title}</ThemedText> : null}
      <ScrollView style={styles.content}>{children}</ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, content: { marginTop: 12 } });
