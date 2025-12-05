import { ThemedText } from '@/components/themed-text';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

export function FormField({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; }) {
  return (
    <View style={styles.row}>
      <ThemedText type="default">{label}</ThemedText>
      <TextInput style={styles.input} value={value} onChangeText={onChange} placeholder={placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({ row: { marginBottom: 12 }, input: { borderWidth: 1, padding: 8, borderRadius: 6, marginTop: 6 } });
