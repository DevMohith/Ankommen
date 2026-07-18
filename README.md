# Ankommen — Germany Arrival Checklist

A free, ad-supported checklist app for non-EU international students settling in Germany: everything to do after
landing (Anmeldung, residence permit, banking, health insurance, university enrollment, and more), each step with
official links, all tracked locally on-device — no sign-in required.

Built with Expo (React Native + TypeScript) + expo-router, targeting Android and iOS from one codebase.

## Project structure

```
src/
  app/                        expo-router routes
    _layout.tsx                 root Stack, theme, ad init
    (tabs)/
      _layout.tsx                bottom tab bar
      index.tsx                  Home — categories + overall progress
      progress.tsx                Progress tab — ring + per-category bars
      settings.tsx                Settings — reset, about, AI roadmap
    category/[id].tsx            Category detail — checklist items
  components/                  reusable UI (cards, progress ring/bar, ad banner)
  data/checklist-data.ts       all categories, items, and resource links (edit this to change content)
  hooks/
    use-checklist-progress.tsx   AsyncStorage-backed checked-state + progress math
    use-interstitial-on-navigation.ts
  services/ads.ts              AdMob ad unit IDs + interstitial timing logic
  constants/theme.ts           color tokens (light/dark), spacing
```

## Running it

```
npm install
npx expo start
```

**Ads will not render in Expo Go** — `react-native-google-mobile-ads` is a native module. Everything else
(checklist, progress persistence, navigation, theming) works fine in Expo Go for quick iteration. To see real ad
placements, build a dev client:

```
npx expo prebuild
npx expo run:android      # requires Android Studio / an emulator or device
```

iOS has no local build path on Windows — use EAS Build (see below) and install the result via TestFlight or an
internal build link.

## Building for real devices (EAS)

Since there's no Mac available locally, both platforms build in Expo's cloud via EAS:

```
npm install -g eas-cli
eas login
eas build --profile development --platform android   # dev client, installable APK
eas build --profile preview --platform ios            # internal testing build
eas build --profile production --platform all         # store-ready builds
```

`eas.json` already has `development` / `preview` / `production` profiles configured.

## Going live with AdMob

Right now `app.json` and `src/services/ads.ts` use **Google's official test IDs**, so ads render in every build
without needing an account. Before publishing:

1. Create a free [AdMob](https://admob.google.com) account and register the app (once for iOS, once for Android).
2. In AdMob, create a **Banner** and an **Interstitial** ad unit for each platform.
3. Replace the two App IDs in `app.json` under the `react-native-google-mobile-ads` plugin config with your real
   AdMob App IDs.
4. Set your real ad unit IDs as environment variables when building (`EXPO_PUBLIC_ADMOB_BANNER_ID`,
   `EXPO_PUBLIC_ADMOB_INTERSTITIAL_ID`) — `src/services/ads.ts` reads these and falls back to test IDs if unset.

The interstitial cadence (`INTERSTITIAL_INTERVAL_MS` in `src/services/ads.ts`) is set to 2 minutes and fires at
navigation transitions (never mid-tap) — adjust the constant if you want it looser or tighter.

## Publishing

- **Google Play**: one-time $25 Play Console registration, then `eas submit --platform android`.
- **Apple App Store**: $99/year Apple Developer Program membership (required by Apple, unrelated to Expo/EAS),
  then `eas submit --platform ios`.
- Both `app.json`'s `ios.bundleIdentifier` and `android.package` are currently placeholders
  (`com.ankommen.app`) — change them to an identifier you actually own before submitting.

## Editing checklist content

Everything the app displays — categories, items, deadlines, and resource links — lives in
`src/data/checklist-data.ts` as a single typed array. Add, remove, or re-word items there; no other file needs to
change. Links point to official or authoritative sources where possible; a few (SIM providers, bank comparisons)
point to a provider's homepage rather than a deep link, since exact URLs there change more often.

## Roadmap: AI arrival assistant

Deferred out of v1 by design (see Settings tab). The planned approach when it's picked back up:

- A small Node.js backend that proxies chat requests to a **free-tier hosted open-source model** (e.g. Llama 3.3 70B
  via [Groq](https://groq.com), which has a generous free API tier) — keeping the API key server-side, which the App
  Store/Play Store review process expects anyway for any networked AI feature.
- The app calls that backend instead of any model API directly, so switching providers later doesn't touch the
  client code.
- No new architecture decisions needed to start this — the checklist data, theming, and navigation shell already
  in place are unaffected by adding a chat screen on top.
