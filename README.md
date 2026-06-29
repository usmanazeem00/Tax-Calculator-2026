# 🇵🇰 PK Tax Calc — React Native (Android)

No Expo. Pure React Native CLI. Android only.

---

## ⚙️ STEP 1 — Install Prerequisites (do this once)

### 1.1 Install Node.js
Download from https://nodejs.org — choose the LTS version (18 or 20).
Verify: open Command Prompt and run:
```
node --version
npm --version
```

### 1.2 Install Java Development Kit (JDK 17)
Download from: https://adoptium.net (choose JDK 17, Windows x64)
Install it, then set JAVA_HOME:
- Search Windows → "Environment Variables"
- Under System Variables → New:
  - Variable name:  JAVA_HOME
  - Variable value: C:\Program Files\Eclipse Adoptium\jdk-17.x.x.x-hotspot
- Edit "Path" → Add: %JAVA_HOME%\bin

Verify:
```
java --version
```

### 1.3 Install Android Studio
Download from: https://developer.android.com/studio
During install, make sure these are checked:
  ✅ Android SDK
  ✅ Android SDK Platform
  ✅ Android Virtual Device (AVD)

After install, open Android Studio:
- SDK Manager → SDK Platforms → Check "Android 13 (API 33)" → Apply
- SDK Manager → SDK Tools → Check:
    ✅ Android SDK Build-Tools
    ✅ Android Emulator
    ✅ Android SDK Platform-Tools

### 1.4 Set ANDROID_HOME environment variable
- System Variables → New:
  - Variable name:  ANDROID_HOME
  - Variable value: C:\Users\YOUR_NAME\AppData\Local\Android\Sdk
- Edit "Path" → Add these two:
  - %LOCALAPPDATA%\Android\Sdk\platform-tools
  - %LOCALAPPDATA%\Android\Sdk\emulator

Verify: close and reopen Command Prompt, then:
```
adb --version
```

### 1.5 Create an Android Emulator
In Android Studio:
- Device Manager → Create Device
- Choose: Pixel 7 → Next
- System Image: Download "API 33" (Android 13) → Next → Finish
- Click the ▶ Play button to start the emulator

---

## 📦 STEP 2 — Create the React Native Project

Open Command Prompt in the folder where you want the project:
```
npx react-native@latest init PkTaxCalc --template react-native-template-typescript
cd PkTaxCalc
```

---

## 📁 STEP 3 — Install Dependencies

```
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context
npm install react-native-vector-icons
```

For vector icons (Android), add to android/app/build.gradle inside `apply from`:
```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

---

## 📂 STEP 4 — Copy Source Files

Copy the entire `src/` folder from this package into your project root:
```
PkTaxCalc/
  src/
    screens/
    components/
    utils/
    navigation/
    theme/
  App.tsx   ← replace the default one
```

---

## ▶️ STEP 5 — Run the App

Make sure your emulator is running, then:
```
npx react-native run-android
```

First build takes 3–5 minutes. After that, changes reload instantly (Fast Refresh).

---

## 🏗️ STEP 6 — Build Release APK

```
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## 📱 Test on Real Device
1. Enable Developer Options on your phone: Settings → About Phone → tap "Build Number" 7 times
2. Enable USB Debugging: Settings → Developer Options → USB Debugging ✅
3. Plug in via USB
4. Run: `npx react-native run-android`

---

## 🔧 Common Errors

| Error | Fix |
|---|---|
| `JAVA_HOME not set` | Re-check Step 1.2 and restart Command Prompt |
| `SDK location not found` | Re-check ANDROID_HOME in Step 1.4 |
| `adb not found` | Add platform-tools to PATH, restart terminal |
| `Metro bundler port in use` | Run `npx react-native start --reset-cache` |
| Emulator not detected | Make sure emulator is fully booted before running |

---

## 📁 File Structure
```
src/
  screens/
    HomeScreen.tsx       ← Calculator menu
    IncomeTaxScreen.tsx  ← FBR income tax calculator
    ZakatScreen.tsx      ← Full Zakat calculator
    GoldZakatScreen.tsx  ← Gold Zakat calculator
  components/
    ResultRow.tsx        ← Reusable result row
    InputField.tsx       ← Reusable numeric input (focus-safe)
    ResultCard.tsx       ← Result summary card
    InfoCard.tsx         ← Info/tip card
  utils/
    taxUtils.ts          ← All tax slabs and calculation logic
  navigation/
    AppNavigator.tsx     ← Bottom tab + stack navigation
  theme/
    index.ts             ← Colors, spacing, typography
App.tsx                  ← Entry point
```
