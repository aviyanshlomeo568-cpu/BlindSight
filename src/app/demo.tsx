import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type DemoScene = {
  excerpt_id: string;
  label: string;
  duration_seconds: number;
  poster_url?: string;
};

type DemoState = 'select' | 'processing' | 'result';

const DEMO_SCENES: DemoScene[] = [
  {
    excerpt_id: 'demo-cafe',
    label: 'Cafe',
    duration_seconds: 8,
  },
  {
    excerpt_id: 'demo-corridor',
    label: 'Corridor',
    duration_seconds: 7,
  },
  {
    excerpt_id: 'demo-elevator',
    label: 'Elevator',
    duration_seconds: 6,
  },
];

export default function DemoScreen() {
  const router = useRouter();

  const [state, setState] = useState<DemoState>('select');
  const [selectedScene, setSelectedScene] =
    useState<DemoScene | null>(null);

  const [description, setDescription] = useState('');

  const startDemo = (scene: DemoScene) => {
    Speech.stop();

    setSelectedScene(scene);
    setState('processing');

    // Temporary demo result.
    // This will later be replaced by your friend's API.
    setTimeout(() => {
      const result =
        scene.label === 'Cafe'
          ? 'You are in a spacious cafe with natural light coming from large windows on your left. There are approximately three tables ahead and a counter roughly four metres away.'
          : scene.label === 'Corridor'
          ? 'You are in a long indoor corridor. The passage extends forward with walls on both sides and several doorways along the corridor.'
          : 'You are near an elevator lobby. An elevator entrance is directly ahead, with open space around it and walls on either side.';

      setDescription(result);
      setState('result');

      Speech.speak(result, {
        rate: 0.9,
      });
    }, 4000);
  };

  const newScene = () => {
    Speech.stop();
    setDescription('');
    setSelectedScene(null);
    setState('select');
  };

  const replay = () => {
    Speech.stop();

    if (description) {
      Speech.speak(description, {
        rate: 0.9,
      });
    }
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={() => {
            Speech.stop();
            router.back();
          }}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>DEMO</Text>

        <View style={{ width: 50 }} />
      </View>

      {/* SCENE SELECTION */}
      {state === 'select' && (
        <ScrollView
          contentContainerStyle={styles.selectionContainer}
        >
          <Text style={styles.title}>
            Choose a scene
          </Text>

          <Text style={styles.subtitle}>
            Select a demonstration video for BlindSight to analyse.
          </Text>

          <View style={styles.grid}>
            {DEMO_SCENES.map((scene) => (
              <Pressable
                key={scene.excerpt_id}
                style={styles.sceneCard}
                onPress={() => startDemo(scene)}
                accessibilityRole="button"
                accessibilityLabel={`Demo scene: ${scene.label}`}
                accessibilityHint="Starts analysing this demonstration scene"
              >
                <View style={styles.videoPlaceholder}>
                  {scene.poster_url ? (
                    <Image
                      source={{ uri: scene.poster_url }}
                      style={styles.poster}
                    />
                  ) : (
                    <Text style={styles.videoIcon}>▶</Text>
                  )}

                  <View style={styles.playCircle}>
                    <Text style={styles.playIcon}>▶</Text>
                  </View>
                </View>

                <Text style={styles.sceneName}>
                  {scene.label}
                </Text>

                <Text style={styles.duration}>
                  {scene.duration_seconds}s
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      )}

      {/* PROCESSING */}
      {state === 'processing' && (
        <View style={styles.processingContainer}>

          <View style={styles.videoLarge}>
            <View style={styles.largePlayCircle}>
              <Text style={styles.largePlayIcon}>▶</Text>
            </View>

            <Text style={styles.videoLabel}>
              {selectedScene?.label.toUpperCase()}
            </Text>
          </View>

          <View style={styles.processingPanel}>

            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>
                AI PROCESSING
              </Text>
            </View>

            <Text style={styles.heading}>
              Analysing this{'\n'}scene...
            </Text>

            <Text style={styles.descriptionText}>
              BlindSight is processing the demonstration video
              and building a description of the environment.
            </Text>

            <View style={styles.progressTrack}>
              <View style={styles.progressBar} />
            </View>

          </View>

        </View>
      )}

      {/* RESULT */}
      {state === 'result' && (
        <ScrollView
          contentContainerStyle={styles.resultContainer}
        >

          <View style={styles.videoLarge}>
            <View style={styles.largePlayCircle}>
              <Text style={styles.largePlayIcon}>▶</Text>
            </View>

            <Text style={styles.videoLabel}>
              {selectedScene?.label.toUpperCase()}
            </Text>
          </View>

          <View style={styles.resultPanel}>

            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>
                ● DETAILED NARRATIVE
              </Text>
            </View>

            <Text style={styles.resultText}>
              {description}
            </Text>

            <View style={styles.actionRow}>

              {/* REPEAT */}
              <Pressable
                style={styles.largeActionButton}
                onPress={replay}
                accessibilityRole="button"
                accessibilityLabel="Repeat description"
                accessibilityHint="Plays the scene description again"
              >
                <Text style={styles.actionIcon}>
                  ▶
                </Text>

                <Text style={styles.actionLabel}>
                  REPEAT
                </Text>
              </Pressable>

              {/* NEW SCENE */}
              <Pressable
                style={styles.largeActionButton}
                onPress={newScene}
                accessibilityRole="button"
                accessibilityLabel="Choose a new scene"
                accessibilityHint="Returns to the demonstration scene selection"
              >
                <Text style={styles.actionIcon}>
                  ↻
                </Text>

                <Text style={styles.actionLabel}>
                  NEW SCENE
                </Text>
              </Pressable>

            </View>

          </View>

        </ScrollView>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090B',
  },

  header: {
    height: 90,
    paddingTop: 42,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#08090B',
  },

  back: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },

  selectionContainer: {
    padding: 20,
    paddingBottom: 40,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 10,
  },

  subtitle: {
    color: '#A7A9AE',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 25,
  },

  grid: {
    flexDirection: 'row',
    gap: 10,
  },

  sceneCard: {
    flex: 1,
    backgroundColor: '#15161B',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2C2E35',
  },

  videoPlaceholder: {
    height: 105,
    backgroundColor: '#22242A',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  poster: {
    width: '100%',
    height: '100%',
  },

  videoIcon: {
    color: '#70737B',
    fontSize: 25,
  },

  playCircle: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#08C8F8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  playIcon: {
    color: '#000000',
    fontSize: 14,
    marginLeft: 2,
  },

  sceneName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    paddingHorizontal: 9,
    paddingTop: 10,
  },

  duration: {
    color: '#8D9098',
    fontSize: 11,
    paddingHorizontal: 9,
    paddingTop: 3,
    paddingBottom: 12,
  },

  processingContainer: {
    flex: 1,
  },

  videoLarge: {
    flex: 1,
    backgroundColor: '#16171C',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
  },

  largePlayCircle: {
    width: 75,
    height: 75,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#08C8F8',
    alignItems: 'center',
    justifyContent: 'center',
  },

  largePlayIcon: {
    color: '#08C8F8',
    fontSize: 25,
    marginLeft: 3,
  },

  videoLabel: {
    color: '#666970',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 15,
  },

  processingPanel: {
    backgroundColor: '#111216',
    padding: 22,
    paddingBottom: 30,
  },

  resultContainer: {
    paddingBottom: 40,
  },

  resultPanel: {
    backgroundColor: '#111216',
    padding: 22,
  },

  blueBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#08C8F8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  blueText: {
    color: '#08C8F8',
    fontSize: 11,
    fontWeight: '800',
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 30,
    fontWeight: '800',
    marginTop: 14,
  },

  descriptionText: {
    color: '#A7A9AE',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },

  progressTrack: {
    height: 4,
    backgroundColor: '#292B31',
    borderRadius: 5,
    marginTop: 20,
    overflow: 'hidden',
  },

  progressBar: {
    width: '65%',
    height: 4,
    backgroundColor: '#08C8F8',
  },

  resultText: {
    color: '#FFFFFF',
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '600',
    marginTop: 16,
  },

  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 22,
  },

  largeActionButton: {
    flex: 1,
    minHeight: 105,
    backgroundColor: '#24262D',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3A3D45',
  },

  actionIcon: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '700',
  },

  actionLabel: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 6,
    letterSpacing: 0.5,
  },
});