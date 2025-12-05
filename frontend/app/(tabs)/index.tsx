import { Image } from 'expo-image';
import { Button, StyleSheet, View } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Timetable Generator</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Mobile Screens</ThemedText>
        <View style={styles.linkGrid}>
          <Link href="/splash"><Link.Trigger><Button title="Splash" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/auth"><Link.Trigger><Button title="Auth" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/create-timetable"><Link.Trigger><Button title="Create" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/input-constraints"><Link.Trigger><Button title="Constraints" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/conflict-rules"><Link.Trigger><Button title="Rules" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/generated-timetable"><Link.Trigger><Button title="Generated" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/timetable-comparison"><Link.Trigger><Button title="Compare" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/conflict-detection"><Link.Trigger><Button title="Conflicts" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/manual-editing"><Link.Trigger><Button title="Edit" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/saved-timetables"><Link.Trigger><Button title="Saved" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/settings"><Link.Trigger><Button title="Settings" onPress={() => {}} /></Link.Trigger></Link>
        </View>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Admin Portal</ThemedText>
        <View style={styles.linkGrid}>
          <Link href="/admin"><Link.Trigger><Button title="Admin Login" onPress={() => {}} /></Link.Trigger></Link>
          <Link href="/admin/dashboard"><Link.Trigger><Button title="Dashboard" onPress={() => {}} /></Link.Trigger></Link>
        </View>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">About</ThemedText>
        <ThemedText>
          A deterministic timetable generator using graph coloring, backtracking, and constraint satisfaction.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 16,
  },
  linkGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
