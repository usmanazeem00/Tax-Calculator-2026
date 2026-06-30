// src/config/ads.ts
// Central place for all AdMob unit IDs.
// In dev (__DEV__) we always serve Google's official test ads via `TestIds`,
// so real impressions are never generated from a debug build. Release builds
// use the real unit IDs registered under app id `ca-app-pub-4634230561946970`
// (see app.json / AndroidManifest `android_app_id`).
import { TestIds } from 'react-native-google-mobile-ads';

// Real adaptive banner unit for the Income Tax screen.
const BANNER_INCOME_TAX = 'ca-app-pub-4634230561946970/2269371420';

export const BANNER_AD_UNIT_ID = __DEV__
  ? TestIds.BANNER
  : BANNER_INCOME_TAX;
