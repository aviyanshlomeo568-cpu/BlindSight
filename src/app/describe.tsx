import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type DescribeState = 'processing' | 'analysing' | 'result';

export default function DescribeScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [state, setState] = useState<DescribeState>('processing');

  const description =
    'You are in a spacious cafe with natural light coming from large windows on your left. There are approximately three tables ahead, with several chairs around them. The counter is roughly four metres ahead.';

  useEffect(() => {
    if (state === 'processing') {
      const timer = setTimeout(() => {
        setState('analysing');
      }, 2500);

      return () => clearTimeout(timer);
    }

    if (state === 'analysing') {
      const timer = setTimeout(() => {
        setState('result');

        Speech.speak(description, {
          rate: 0.9,
        });
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [state]);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.title}>Camera Access</Text>

          <Text style={styles.permissionText}>
            BlindSight needs your camera to understand this place.
          </Text>

          <Pressable
            style={styles.permissionButton}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>
              ALLOW CAMERA
            </Text>
          </Pressable>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>GO BACK</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* CAMERA */}
      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing="back"
        />

        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={styles.back}>‹ Back</Text>
          </Pressable>

          <Text style={styles.mode}>
            DESCRIBE THIS PLACE
          </Text>

          <View style={{ width: 45 }} />
        </View>
      </View>

      {/* INFORMATION PANEL */}
      <View style={styles.bottomPanel}>

        {state === 'processing' && (
          <>
            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>
                AI PROCESSING
              </Text>
            </View>

            <Text style={styles.heading}>
              Understanding{'\n'}your surroundings...
            </Text>

            <Text style={styles.descriptionText}>
              Analysing the environment to build a detailed description.
            </Text>
          </>
        )}

        {state === 'analysing' && (
          <>
            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>
                GENERATING SNAPSHOT
              </Text>
            </View>

            <Text style={styles.heading}>
              Analysing your{'\n'}surroundings...
            </Text>

            <Text style={styles.descriptionText}>
              Building a detailed description of the space around you.
            </Text>

            <View style={styles.progressTrack}>
              <View style={styles.progressBar} />
            </View>
          </>
        )}

        {state === 'result' && (
          <>
            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>
                ● DETAILED NARRATIVE
              </Text>
            </View>

            <Text style={styles.resultText}>
              {description}
            </Text>

            <View style={styles.actionRow}>

              {/* REPEAT AUDIO */}
              <Pressable
                style={styles.largeActionButton}
                onPress={() => {
                  Speech.stop();
                  Speech.speak(description, {
                    rate: 0.9,
                  });
                }}
                accessibilityRole="button"
                accessibilityLabel="Repeat description"
                accessibilityHint="Plays the current scene description again"
              >
                <Text style={styles.actionIcon}>▶</Text>
                <Text style={styles.actionLabel}>
                  REPEAT
                </Text>
              </Pressable>

              {/* NEW SCENE */}
              <Pressable
                style={styles.largeActionButton}
                onPress={() => {
                  Speech.stop();
                  setState('processing');
                }}
                accessibilityRole="button"
                accessibilityLabel="Describe a new scene"
                accessibilityHint="Starts analysing the current camera view again"
              >
                <Text style={styles.actionIcon}>↻</Text>
                <Text style={styles.actionLabel}>
                  NEW SCENE
                </Text>
              </Pressable>

            </View>
          </>
        )}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090B',
  },

  cameraContainer: {
    flex: 1,
  },

  camera: {
    flex: 1,
  },

  topBar: {
    position: 'absolute',
    top: 45,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  back: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  mode: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
  },

  bottomPanel: {
    backgroundColor: '#111216',
    padding: 22,
    paddingBottom: 28,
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

  resultText: {
    color: '#FFFFFF',
    fontSize: 17,
    lineHeight: 25,
    fontWeight: '600',
    marginTop: 16,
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

  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 22,
  },

  largeActionButton: {
    flex: 1,
    minHeight: 100,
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

  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },

  permissionText: {
    color: '#A7A9AE',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 14,
    marginBottom: 28,
  },

  permissionButton: {
    backgroundColor: '#08C8F8',
    paddingHorizontal: 28,
    paddingVertical: 17,
    borderRadius: 14,
  },

  permissionButtonText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '800',
  },

  backText: {
    color: '#08C8F8',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 22,
  },
});