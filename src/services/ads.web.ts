/**
 * AdMob has no web SDK, so this platform-specific stub keeps the web build
 * (react-native-web) from ever importing the native ads module. Metro picks
 * this file automatically over ads.ts when bundling for web.
 */
export const AD_UNIT_IDS = {
  banner: '',
  interstitial: '',
};

export const INTERSTITIAL_INTERVAL_MS = 2 * 60 * 1000;

export async function initMobileAdsSdk() {}

export function maybeShowInterstitialAd() {}
