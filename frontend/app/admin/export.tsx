import { api, downloadBlob } from '@/app/utils/api';
import { FormField } from '@/components/form-field';
import { ScreenLayout } from '@/components/screen-layout';
import { ThemedText } from '@/components/themed-text';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';

export default function ExportScreen() {
  const [format, setFormat] = useState('CSV');
  const [versionId, setVersionId] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    if (!versionId) {
      Alert.alert('Error', 'Please enter a version ID');
      return;
    }

    if (format !== 'CSV') {
      Alert.alert('Info', `${format} export not yet available in backend. Only CSV is supported.`);
      return;
    }

    setLoading(true);
    try {
      const blob = await api.exportTimetable(versionId);
      downloadBlob(blob, `timetable_${versionId}.csv`);
      Alert.alert('Success', 'Timetable exported successfully');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to export');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenLayout title="Timetable Export">
      <ThemedText>Export timetables in various formats</ThemedText>

      <FormField 
        label="Version ID (from generation)" 
        value={versionId} 
        onChange={setVersionId}
        placeholder="v1_16382..."
      />

      <View style={styles.formats}>
        <ThemedText type="subtitle">Export Format:</ThemedText>
        <View style={styles.buttons}>
          <Button title="CSV ✓" onPress={() => setFormat('CSV')} />
          <Button title="PDF" onPress={() => Alert.alert('Info', 'PDF export not yet available')} />
          <Button title="Excel" onPress={() => Alert.alert('Info', 'Excel export not yet available')} />
          <Button title="JSON" onPress={() => Alert.alert('Info', 'JSON export not yet available')} />
        </View>
      </View>

      <View style={styles.options}>
        <ThemedText>Selected Format: {format} (only CSV available)</ThemedText>
      </View>

      <Button title={loading ? "Exporting..." : `Export as ${format}`} onPress={handleExport} disabled={loading} />

      <View style={styles.info}>
        <ThemedText type="subtitle">Export Options:</ThemedText>
        <ThemedText>• Include instructor details</ThemedText>
        <ThemedText>• Include room information</ThemedText>
        <ThemedText>• Add conflict summary</ThemedText>
        <ThemedText>• Watermark with institution logo</ThemedText>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  formats: { marginVertical: 16, gap: 8 },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  options: { marginVertical: 12 },
  info: { marginTop: 24, gap: 4 },
});
