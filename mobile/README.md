# CareFlow Pro — Patient Mobile (bare React Native)

Bare React Native CLI app (no Expo). React Native 0.76.9, React 18.3.1.
Native projects: `android/` (package `com.careflowpro`) and `ios/` (target `CareFlowPro`, display name "CareFlow Pro").

Screens: Splash, Login (with OTP step), Home, Appointments, Feed (Daily Digest),
Medicine Store, My Orders, Profile, Settings. Persistent AC/"Welcome back, Alex Carter"
header + fixed bottom nav (Home/Appointment/Feed/Medicine/Profile) on post-login screens.
Mock/local state only — backend not connected yet.

## Run

```bash
cd mobile
npm install

# Android (emulator or device connected, Android SDK required)
npx react-native run-android

# iOS (macOS + Xcode required)
cd ios && pod install && cd ..
npx react-native run-ios

# Metro only
npm start
```

Icons: `react-native-vector-icons` (Ionicons). Android fonts are wired via
`fonts.gradle` in `android/app/build.gradle`; iOS via `UIAppFonts` in
`ios/CareFlowPro/Info.plist` (pod autolinking supplies the font).

## Missing binary files (not in repo)

The GitHub connector used to push this repo only accepts text files, so these
template binaries are **not** in the repo and must be restored before a native build:

- `android/gradle/wrapper/gradle-wrapper.jar`
- `android/app/debug.keystore`
- `android/app/src/main/res/mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}/ic_launcher.png`
- `android/app/src/main/res/mipmap-{mdpi,hdpi,xhdpi,xxhdpi,xxxhdpi}/ic_launcher_round.png`

Restore them by scaffolding a throwaway template and copying those files over:

```bash
npx @react-native-community/cli@15 init CareFlowPro --version 0.76.9 --skip-install
# copy the files listed above from CareFlowPro/android/... into mobile/android/...
```

(Or generate fresh launcher icons / a debug keystore; `gradle-wrapper.jar` can also be
regenerated with a local Gradle install via `gradle wrapper`.)
