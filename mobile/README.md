# CareFlow Pro — Mobile (React Native / Expo)

React Native version of the mobile screens, converted from the exact sample
HTML in `../frontend/`:

| Screen | Source | Component |
| --- | --- | --- |
| Splash | `frontend/5.html` | `src/screens/SplashScreen.tsx` |
| Patient Login | `frontend/6.html` | `src/screens/PatientLogin.tsx` |
| Patient Home | `frontend/1.html` | `src/screens/PatientMobileHomeDashboard.tsx` |
| Appointment Booking | `frontend/2.html` | `src/screens/PatientMobileAppointmentBooking.tsx` |

Navigation is simple local state in `App.tsx`:
Splash → Login → Home → Booking. No navigation library yet.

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
- All buttons, tabs, OTP inputs, date/slot selection and forms are active
  locally (validation, search filtering, order-stage tracking, booking
  confirmation).
- Login accepts any complete 4-digit OTP for now; real SMS/OTP arrives with
  the backend.
- Theme colours/fonts live in `src/theme.ts` (sky primary, teal accent,
  slate text/background, from the samples).
