import * as Updates from 'expo-updates';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const TAPE = '#FFD23F';

export default function App() {
  const { currentlyRunning, isUpdatePending } = Updates.useUpdates();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const { isEmbeddedLaunch, createdAt } = currentlyRunning;
  const source = isEmbeddedLaunch ? 'Installed build' : 'Over-the-air update';
  const when = createdAt?.toLocaleString() ?? 'development';

  async function checkForUpdate() {
    if (!Updates.isEnabled) {
      setMessage('Updates only work in an installed build.');
      return;
    }
    setBusy(true);
    setMessage('Checking...');
    try {
      const result = await Updates.checkForUpdateAsync();
      if (result.isAvailable) {
        await Updates.fetchUpdateAsync();
        setMessage('');
      } else {
        setMessage("You're on the latest version.");
      }
    } catch {
      setMessage("Couldn't check. Try again when you're online.");
    } finally {
      setBusy(false);
    }
  }

  async function restart() {
    try {
      await Updates.reloadAsync();
    } catch {
      setMessage("Couldn't restart. Close and reopen the app instead.");
    }
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <Text style={styles.title}>Tyler's Corner</Text>
      <Text style={styles.text}>The pipeline works. The fun part starts here.</Text>

      <View style={styles.version}>
        <Text style={styles.label}>{source}</Text>
        <Text style={styles.text}>{when}</Text>
      </View>

      <Pressable
        accessibilityRole="button"
        disabled={busy}
        onPress={isUpdatePending ? restart : checkForUpdate}
        style={({ pressed }) => [styles.button, (pressed || busy) && styles.dim]}
      >
        <Text style={styles.buttonText}>
          {isUpdatePending ? 'Update ready. Restart now' : 'Check for update'}
        </Text>
      </Pressable>
      <Text accessibilityLiveRegion="polite" style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#1747A6', justifyContent: 'center', padding: 24, gap: 16 },
  title: { color: '#fff', fontSize: 40, fontWeight: '700' },
  text: { color: '#DBE5FB', fontSize: 16, lineHeight: 24 },
  version: { borderColor: TAPE, borderWidth: 2, borderRadius: 8, padding: 16 },
  label: { color: '#fff', fontSize: 18, fontWeight: '600' },
  button: { backgroundColor: TAPE, borderRadius: 8, padding: 16, alignItems: 'center' },
  buttonText: { color: '#14161A', fontSize: 16, fontWeight: '600' },
  dim: { opacity: 0.7 },
});
