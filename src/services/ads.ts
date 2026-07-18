import mobileAds, { AdEventType, InterstitialAd, TestIds } from 'react-native-google-mobile-ads';

/**
 * Real AdMob ad unit IDs go here once you've created an AdMob account —
 * see the README for exactly where to paste them. Until then this falls
 * back to Google's official test ad units so ads render in every build.
 */
export const AD_UNIT_IDS = {
  banner: process.env.EXPO_PUBLIC_ADMOB_BANNER_ID ?? TestIds.BANNER,
  interstitial: process.env.EXPO_PUBLIC_ADMOB_INTERSTITIAL_ID ?? TestIds.INTERSTITIAL,
};

export const INTERSTITIAL_INTERVAL_MS = 2 * 60 * 1000;

const interstitial = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial);

let isLoaded = false;
let lastShownAt = Date.now();
let hasInitialized = false;

function loadNextInterstitial() {
  isLoaded = false;
  interstitial.load();
}

/** Call once near app startup (see src/app/_layout.tsx). Initializes the AdMob SDK, then arms the interstitial timer. */
export async function initMobileAdsSdk() {
  await mobileAds().initialize();
  initInterstitialAds();
}

function initInterstitialAds() {
  if (hasInitialized) return;
  hasInitialized = true;

  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    isLoaded = true;
  });
  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    lastShownAt = Date.now();
    loadNextInterstitial();
  });
  interstitial.addAdEventListener(AdEventType.ERROR, () => {
    isLoaded = false;
  });

  loadNextInterstitial();
}

/**
 * Shows an interstitial if it's loaded and at least INTERSTITIAL_INTERVAL_MS
 * has passed since the last one. Call this at natural navigation breaks
 * (e.g. leaving a category screen) rather than mid-interaction.
 */
export function maybeShowInterstitialAd() {
  if (!isLoaded) return;
  if (Date.now() - lastShownAt < INTERSTITIAL_INTERVAL_MS) return;
  interstitial.show();
}
