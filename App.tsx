import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initDb } from './src/db';
import { LanguageProvider } from './src/i18n/context';
import { HomeScreen } from './src/screens/HomeScreen';
import { colors } from './src/theme';

export default function App() {
  // The settings table must exist before LanguageProvider reads from it.
  const [dbReady, setDbReady] = useState(false);
  useEffect(() => {
    initDb().then(() => setDbReady(true));
  }, []);

  if (!dbReady) return null;

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <StatusBar style="dark" backgroundColor={colors.bg} />
        <HomeScreen />
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
