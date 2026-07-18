/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1B2321',
    textSecondary: '#5B6663',
    textFaint: '#8A938F',
    background: '#F6F5F1',
    surface: '#FFFFFF',
    surfaceAlt: '#EFEDE6',
    border: '#DEDAD0',
    accent: '#1D6E75',
    accentStrong: '#124F55',
    accentSoft: '#DCEEEC',
    gold: '#B9822E',
    goldSoft: '#F3E6CC',
    success: '#2E7D4F',
    successSoft: '#DEEEE2',
    warn: '#B5482B',
    warnSoft: '#F5E1D9',
  },
  dark: {
    text: '#F2F1EC',
    textSecondary: '#9FADA9',
    textFaint: '#6C7A76',
    background: '#12181A',
    surface: '#1B2426',
    surfaceAlt: '#222D2F',
    border: '#2E3B3D',
    accent: '#59BDB7',
    accentStrong: '#8AD6D0',
    accentSoft: '#1E3A38',
    gold: '#E0A94B',
    goldSoft: '#3A2E17',
    success: '#4CAF77',
    successSoft: '#1B3226',
    warn: '#E1815F',
    warnSoft: '#3B241C',
  },
} as const;

export type CategoryColorKey = 'accent' | 'gold' | 'warn' | 'success';
export type Theme = (typeof Colors)['light'] | (typeof Colors)['dark'];

export function getCategoryTint(theme: Theme, color: CategoryColorKey) {
  const map = {
    accent: { fg: theme.accentStrong, bg: theme.accentSoft },
    gold: { fg: theme.gold, bg: theme.goldSoft },
    warn: { fg: theme.warn, bg: theme.warnSoft },
    success: { fg: theme.success, bg: theme.successSoft },
  } as const;
  return map[color];
}

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
