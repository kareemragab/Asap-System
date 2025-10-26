import React, { useEffect, useState } from 'react';
import { StatusBar, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { createTables } from './src/database/db';
import { initializeI18n, getCurrentLanguage } from './src/utils/i18n';
import { setRTL, isRTLLanguage } from './src/utils/rtl';
import { useAppStore } from './src/store';
import { COLORS } from './src/utils/colors';
import { toastConfig } from './src/components/CustomToast';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const setStoreLanguage = useAppStore((state) => state.setLanguage);
  const setStoreRTL = useAppStore((state) => state.setRTL);

  useEffect(() => {
    initializeApp();
  }, []);

  /**
   * Initializes application
   * Sets up database, i18n, language preferences, and RTL
   */
  const initializeApp = async () => {
    try {
      // Initialize database tables
      await createTables();

      // Initialize i18n and load saved language
      await initializeI18n();

      // Get current language from i18n
      const currentLanguage = getCurrentLanguage();

      // Set RTL based on language
      const rtl = isRTLLanguage(currentLanguage);
      setRTL(rtl);

      // Update Zustand store
      setStoreLanguage(currentLanguage);
      setStoreRTL(rtl);

      setIsLoading(false);
    } catch (err) {
      console.error('Failed to initialize app:', err);
      setError('Failed to initialize application');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaProvider>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.PRIMARY} />
          <Text style={styles.loadingText}>Initializing...</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  if (error) {
    return (
      <SafeAreaProvider>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <AppNavigator />
      <Toast config={toastConfig} />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: COLORS.TEXT_SECONDARY,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND_NEUTRAL,
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.ERROR,
    textAlign: 'center',
  },
});

export default App;
