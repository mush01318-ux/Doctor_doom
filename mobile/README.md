# CareFlow Pro — Mobile (React Native / Expo)

React Native version of the updated 8 patient mobile screens (Splash, Login,
Home, My Appointments, Medicine Store, My Orders, Daily Digest, My Profile, Settings &
Preferences), converted faithfully from the supplied sample HTML — exact
CareFlow content/branding.

| Screen | Component |
| --- | --- |
| Splash | `src/screens/SplashScreen.tsx` |
| Patient Login | `src/screens/PatientLogin.tsx` |
| Patient Home | `src/screens/PatientMobileHomeDashboard.tsx` |
| My Appointments (+ booking) | `src/screens/PatientMobileAppointments.tsx` |
| Medicine Store | `src/screens/PatientMedicineStore.tsx` |
| My Orders | `src/screens/PatientOrders.tsx` |
| Daily Digest | `src/screens/DailyDigest.tsx` |
| My Profile | `src/screens/PatientProfile.tsx` |
| Settings & Preferences | `src/screens/PatientSettings.tsx` |

Navigation is purely in-screen (no top screen-switcher / dev nav):
Splash Get Started → Login → Home; bottom nav Home / Appointment / Feed /
Medicine / Profile (My Orders button inside Medicine Store); Settings from Profile; Sign Out → Login. Simple local
state in `App.tsx`, no navigation library yet.

## Run

```bash
cd mobile
npm install
npx expo start
```

Then scan the QR code with the Expo Go app (Android/iOS), or press
`a` for Android emulator / `i` for iOS simulator / `w` for web.

## Status

- UI only: backend is **not connected yet** — all data is mock/local state.
- All buttons, tabs, toggles, search filtering, date/slot selection, booking
  validation, cancel/reschedule, reorder/track and voucher claim are active
  locally with inline feedback.
- Login: email form with validation, Face ID / guest entry (demo).
- Theme colours live in `src/theme.ts` (sky primary, teal accent, slate
  text/background, from the samples). Shared UI in `src/components/common.tsx`.
