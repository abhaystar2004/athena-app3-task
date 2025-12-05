import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import React from 'react';
import { Button } from 'react-native';

export default function InputConstraintsScreen() {
  return (
    <ScreenLayout title="Input Constraints">
      <ThemedText>Provide instructor availability, room constraints, and class durations here.</ThemedText>
      <Link href="/create-timetable">
        <Link.Trigger>
          <Button title="Go to Create" onPress={() => {}} />
        </Link.Trigger>
      </Link>
    </ScreenLayout>
  );
}
