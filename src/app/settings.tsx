import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <Text style={styles.title}>Settings</Text>

      <View style={styles.option}>
        <Text style={styles.optionTitle}>Accessibility</Text>
        <Text style={styles.optionText}>
          Large text, high contrast, reduced motion and haptic feedback will
          be available here.
        </Text>
      </View>

      <View style={styles.option}>
        <Text style={styles.optionTitle}>Speech & Voice</Text>
        <Text style={styles.optionText}>
          Speech speed and volume controls will be available here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090B',
    padding: 24,
    paddingTop: 60,
  },

  back: {
    color: '#08C8F8',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 30,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 30,
  },

  option: {
    backgroundColor: '#17191E',
    borderRadius: 14,
    padding: 20,
    marginBottom: 15,
  },

  optionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  optionText: {
    color: '#A7A9AE',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
});