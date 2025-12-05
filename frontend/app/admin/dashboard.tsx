import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function AdminDashboardScreen() {
  return (
    <ScreenLayout title="Admin Dashboard">
      <ThemedText>Central control panel for timetable generation and resource management</ThemedText>

      <View style={styles.grid}>
        <Link href="/admin/institution-config">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Institution Config</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/room-management">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Room Management</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/instructor-availability">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Instructor Availability</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/subject-setup">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Subject Setup</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/constraint-editor">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Constraint Editor</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/generation-dashboard">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Generation Dashboard</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/conflict-logs">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Conflict Logs</ThemedText>
            </View>
          </Link.Trigger>
        </Link>

        <Link href="/admin/export">
          <Link.Trigger>
            <View style={styles.card}>
              <ThemedText type="subtitle">Export Timetables</ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 12, marginTop: 16 },
  card: { padding: 16, borderWidth: 1, borderRadius: 8, backgroundColor: '#f0f0f0' },
});
