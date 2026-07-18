import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import mobileAds from 'react-native-google-mobile-ads';

import { ChecklistProgressProvider } from '@/hooks/use-checklist-progress';
import { useInterstitialOnNavigation } from '@/hooks/use-interstitial-on-navigation';
import { initInterstitialAds } from '@/services/ads';

SplashScreen.preventAutoHideAsync();

function Navigation() {
  useInterstitialOnNavigation();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="category/[id]" options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useEffect(() => {
    mobileAds()
      .initialize()
      .then(() => initInterstitialAds())
      .finally(() => {
        SplashScreen.hideAsync();
      });
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ChecklistProgressProvider>
        <Navigation />
      </ChecklistProgressProvider>
    </ThemeProvider>
  );
}
