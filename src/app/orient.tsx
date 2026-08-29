import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type SceneState = 'processing' | 'stable' | 'changed' | 'speaking';

export default function OrientScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();

  const [state, setState] = useState<SceneState>('processing');

  const description =
    'A person is approaching from your right.';

  useEffect(() => {
    if (state === 'processing') {
      const timer = setTimeout(() => {
        setState('stable');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [state]);

  const simulateChange = () => {
    setState('changed');

    setTimeout(() => {
      setState('speaking');

      Speech.speak(description, {
        rate: 0.9,
      });
    }, 1500);

    setTimeout(() => {
      setState('stable');
    }, 6000);
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <View style={styles.permissionContainer}>
          <Text style={styles.title}>Camera Access</Text>

          <Text style={styles.description}>
            BlindSight needs your camera to understand your surroundings.
          </Text>

          <Pressable
            style={styles.primaryButton}
            onPress={requestPermission}
          >
            <Text style={styles.primaryText}>ALLOW CAMERA</Text>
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

      <View style={styles.cameraContainer}>
        <CameraView
          style={styles.camera}
          facing="back"
        />

        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.back}>‹ Back</Text>
          </Pressable>

          <Text style={styles.mode}>ORIENT ME</Text>

          <View style={{ width: 45 }} />
        </View>
      </View>

      <View style={styles.bottomPanel}>

        {state === 'processing' && (
          <>
            <View style={styles.blueBadge}>
              <Text style={styles.blueText}>AI PROCESSING</Text>
            </View>

            <Text style={styles.heading}>
              Understanding{'\n'}your surroundings...
            </Text>

            <Text style={styles.description}>
              Analysing the environment. Please hold for a moment.
            </Text>
          </>
        )}

        {state === 'stable' && (
          <>
            <View style={styles.greenBadge}>
              <Text style={styles.greenText}>✓ SCENE STABLE</Text>
            </View>

            <Text style={styles.heading}>
              Listening silently
            </Text>

            <Text style={styles.description}>
              Your environment has not changed. BlindSight will speak only
              when something meaningful happens.
            </Text>

            <Pressable
              style={styles.simulateButton}
              onPress={simulateChange}
            >
              <Text style={styles.simulateText}>
                SIMULATE SCENE CHANGE
              </Text>
            </Pressable>
          </>
        )}

        {state === 'changed' && (
          <>
            <View style={styles.yellowBadge}>
              <Text style={styles.yellowText}>⚠ SCENE CHANGED</Text>
            </View>

            <Text style={styles.heading}>
              Understanding what{'\n'}changed...
            </Text>

            <Text style={styles.description}>
              A meaningful change was detected. Generating a voice update.
            </Text>
          </>
        )}

        {state === 'speaking' && (
          <>
            <View style={styles.speakingBadge}>
              <Text style={styles.speakingText}>
                〽 AI SPEAKING ACTIVE
              </Text>
            </View>

            <Text style={styles.quote}>
              "{description}"
            </Text>

            <Pressable
              style={styles.repeatButton}
              onPress={() => Speech.speak(description, { rate: 0.9 })}
            >
              <Text style={styles.repeatText}>
                🔊 REPEAT
              </Text>
            </Pressable>
          </>
        )}

        <Pressable
          style={styles.cancelButton}
          onPress={() => {
            Speech.stop();
            router.back();
          }}
        >
          <Text style={styles.cancelText}>
            CANCEL ORIENTATION
          </Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08090B',
  },

  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 28,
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
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1,
  },

  bottomPanel: {
    backgroundColor: '#111216',
    padding: 22,
    paddingBottom: 28,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },

  description: {
    color: '#A7A9AE',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 25,
    lineHeight: 30,
    fontWeight: '800',
    marginTop: 14,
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

  greenBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#20D080',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  greenText: {
    color: '#20D080',
    fontSize: 11,
    fontWeight: '800',
  },

  yellowBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#FFC400',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  yellowText: {
    color: '#FFC400',
    fontSize: 11,
    fontWeight: '800',
  },

  speakingBadge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#08C8F8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },

  speakingText: {
    color: '#08C8F8',
    fontSize: 11,
    fontWeight: '800',
  },

  quote: {
    color: '#FFFFFF',
    fontSize: 21,
    lineHeight: 29,
    fontWeight: '700',
    marginTop: 18,
  },

  primaryButton: {
    backgroundColor: '#08C8F8',
    paddingHorizontal: 28,
    paddingVertical: 17,
    borderRadius: 14,
    marginTop: 25,
  },

  primaryText: {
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

  simulateButton: {
    backgroundColor: '#08C8F8',
    padding: 16,
    borderRadius: 13,
    marginTop: 20,
    alignItems: 'center',
  },

  simulateText: {
    color: '#000000',
    fontSize: 13,
    fontWeight: '800',
  },

  repeatButton: {
    backgroundColor: '#08C8F8',
    padding: 16,
    borderRadius: 13,
    marginTop: 20,
    alignItems: 'center',
  },

  repeatText: {
    color: '#000000',
    fontSize: 13,
    fontWeight: '800',
  },

  cancelButton: {
    backgroundColor: '#24262D',
    padding: 16,
    borderRadius: 13,
    marginTop: 14,
    alignItems: 'center',
  },

  cancelText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});