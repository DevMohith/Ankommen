import { usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';

import { maybeShowInterstitialAd } from '@/services/ads';

/**
 * Checks whether an interstitial is due every time the route changes —
 * navigation transitions are a natural, non-disruptive place to show one,
 * unlike interrupting a user mid-scroll or mid-tap.
 */
export function useInterstitialOnNavigation() {
  const pathname = usePathname();
  const isFirstRun = useRef(true);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    maybeShowInterstitialAd();
  }, [pathname]);
}
