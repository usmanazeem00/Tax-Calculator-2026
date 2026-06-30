# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A **React Native CLI** (no Expo) **Android-only** app: Pakistan tax & Zakat calculators ("PK Tax Calc"). RN 0.83 / React 19 / TypeScript. The `package.json` name is `MyApp` and the Android `applicationId` is `com.myapp` (placeholder defaults — rename before any real release). The README is an end-user setup guide for a fresh machine; the notes below are what matters for working *in* the code.

## Commands

```bash
npm run android        # run on connected device/emulator (Metro auto-starts)
npm start              # start Metro bundler manually
npm run lint           # eslint . (@react-native config)
npm test               # jest (preset: react-native)
npm test -- -t "renders correctly"   # run a single test by name
npx react-native start --reset-cache # fix stale-bundle / Metro port issues
```

Release APK: `cd android && ./gradlew assembleRelease` → output at `android/app/build/outputs/apk/release/app-release.apk`.

There is currently only one test (`__tests__/App.test.tsx`, a smoke render of `<App />`). No type-check script is defined; run `npx tsc --noEmit` if you need one.

## Build performance

`android/gradle.properties` is tuned for fast incremental builds: Gradle **daemon**, **parallel**, **build cache**, and **configuration cache** are all on, heap is `-Xmx4096m` with parallel GC. `reactNativeArchitectures` is set to `arm64-v8a,x86_64` only (not all 4 ABIs) — covers real phones + emulators and roughly halves native compile time. The first clean build is still slow (native C++ compiles from scratch); repeat builds reuse the cache and are much faster. A no-change rebuild is seconds.

- Fastest dev loop on a single physical device — build just that device's ABI:
  `cd android && ./gradlew installDebug -PreactNativeArchitectures=arm64-v8a`
- Debug builds load JS from Metro over USB. Keep `npm start` running; if the device can't reach Metro, run `adb reverse tcp:8081 tcp:8081`.
- For a release APK that must support old 32-bit devices, restore all ABIs on the CLI:
  `./gradlew assembleRelease -PreactNativeArchitectures=armeabi-v7a,arm64-v8a,x86,x86_64`

## Dependencies

Native deps are kept minimal — only what the JS actually imports: `react-native-gesture-handler`, `react-native-google-mobile-ads`, and `@react-navigation/*` (which pulls in `react-native-screens` + `react-native-safe-area-context`). Seven heavy libs that were installed but never imported (`vision-camera`, `qrcode-scanner`, `qrcode-svg`, `camera-roll`, `fs`, `permissions`, `svg`) were removed — autolinking compiled them on every build for nothing. **Before adding a native library, confirm it's actually imported in `src/`; an unused native dep silently inflates every build.** `AndroidManifest.xml` requests only `INTERNET` (for AdMob) — the camera/storage permissions those removed libs needed are gone.

## Architecture

Entry flow: `index.js` → `App.tsx` → `src/navigation/AppNavigator.tsx`. `App.tsx` wraps everything in `GestureHandlerRootView` and initializes Google Mobile Ads (AdMob) on mount.

**Navigation** ([src/navigation/AppNavigator.tsx](src/navigation/AppNavigator.tsx)): a bottom `Tab.Navigator` with a **custom emoji tab bar** (`CustomTabBar` — no vector-icons dependency). Four tabs (Home / IncomeTax / Zakat / More), each wrapping its own native `Stack.Navigator` with `headerShown: false`. Secondary calculators (GoldZakat, PTATax, SimLoadTax) are **not tabs** — they are stack screens reachable from both `HomeStack` and `MoreStack`, so the same screen is registered in multiple stacks. When adding a screen, register it in the relevant stack(s) here and add a tile in `HomeScreen`'s `CALCS` array.

**Calculation logic is centralized** in [src/utils/taxUtils.ts](src/utils/taxUtils.ts) — screens are presentation only. This is the file to edit when tax law changes:
- **Income tax** uses slab tables (`SALARIED_TY2026`, `SALARIED_TY2027`, `BUSINESS_SLABS`). Each slab is `{min, max, rate, fixed}`; `calcIncomeTax` = `fixed + (income - min) * rate` for the matching slab. `TaxYear` is `'TY2027' | 'TY2026'`; `DEFAULT_TAX_YEAR = 'TY2027'` (Finance Bill 2026). To add a new tax year: add the slab table, extend the `TaxYear` union, add an entry to `TAX_YEARS`, and update `getSlabs`.
- **Zakat** uses module-level constants (`GOLD_RATE_PER_GRAM`, `SILVER_RATE_PER_GRAM`, nisab grams, `ZAKAT_RATE = 0.025`, `PURITY` factors, `TOLA_TO_GRAM`). Gold/silver rates are **hardcoded and meant to be updated manually** (comments say so).
- Shared formatters: `fmt` (Rs + en-PK grouping), `fmtPlain`, `parseNum` (strips non-numeric).

**Theming** ([src/theme/index.ts](src/theme/index.ts)): all `colors`, `spacing`, `radius`, `typography`, `shadow` tokens live here. Screens use `StyleSheet.create` locally but pull values from these tokens — do not hardcode colors/spacing. Brand palette is green (`g*`) with saffron/gold accents for Zakat.

**Shared UI** ([src/components/Cards.tsx](src/components/Cards.tsx)): `ResultCard`, `ResultPlaceholder`, `SectionCard`, `InfoCard`/`InfoText`, `NisabBox`, `AssetBox`. Plus `InputField` (focus-safe numeric input) and `ResultRow`. Each calculator screen follows the same shape: `SafeAreaView` + green `StatusBar` + `ScrollView`, input `SectionCard`s, a calculate button, then a `ResultCard`/`ResultPlaceholder`. Screens scroll to the result via a `scrollRef` after calculating.

## Ads (AdMob) — known inconsistency

Ad unit config is **scattered**, be careful:
- `app.json` / `AndroidManifest.xml` hold the real AdMob `android_app_id` (`ca-app-pub-4634230561946970~5288884067`).
- [src/config/ads.ts](src/config/ads.ts) defines `BANNER_AD_UNIT_ID` gated on `__DEV__`: `TestIds.ADAPTIVE_BANNER` in dev, real `BANNER_INCOME_TAX` unit in release.
- [src/screens/IncomeTaxScreen.tsx](src/screens/IncomeTaxScreen.tsx) still hardcodes a test `unitId` (`ca-app-pub-3940256099942544/6300978111`) on the `BannerAd` instead of using the imported `BANNER_AD_UNIT_ID` — `BANNER_AD_UNIT_ID` is only referenced in the debug fallback text. This is the remaining inconsistency to fix.

When touching ads, consolidate on `src/config/ads.ts` and prefer the library's `TestIds` for dev rather than hardcoded strings.

## Conventions

- Prettier: `singleQuote`, `trailingComma: 'all'`, `arrowParens: 'avoid'`.
- Navigation props are typed loosely as `any` (e.g. `{ navigation }: any`) throughout — existing style, not a typed param-list.
- Emoji are used directly as icons (tab bar, calculator tiles) — there is intentionally no icon-font dependency.
