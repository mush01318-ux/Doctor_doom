import React, { useEffect, useState } from 'react';

import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import PatientLogin from './src/screens/PatientLogin';
import PatientMobileHomeDashboard from './src/screens/PatientMobileHomeDashboard';
import CourseCurator from './src/screens/CourseCurator';
import PatientMobileAppointments from './src/screens/PatientMobileAppointments';
import DailyDigest from './src/screens/DailyDigest';
import PatientOrders from './src/screens/PatientOrders';
import PatientMedicineStore from './src/screens/PatientMedicineStore';
import PatientOtp from './src/screens/PatientOtp';
import PrescriptionHistory from './src/screens/PrescriptionHistory';
import PatientProfile from './src/screens/PatientProfile';
import PatientSettings from './src/screens/PatientSettings';
import LiveLecture from './src/screens/LiveLecture';
import RaiseQuery from './src/screens/RaiseQuery';
import Onboarding from './src/screens/Onboarding';
import { BottomNav, PatientHeader } from './src/components/common';
import { colors } from './src/theme';
import type { ScreenKey } from './src/navigation';
import { initLang } from './src/i18n';

// Simple state navigation (no navigation library yet):
// Splash -> Login -> Home; AC/Welcome header on Home only + fixed bottom nav
// (Home/Appointment/Feed/Medicine/Profile) on all post-login screens, outside
// the scroll area; Course Curator + Prescription History from Home Quick
// Services, My Orders inside Medicine Store (Medicine tab stays active),
// Settings from Profile, sign out -> Login. No dev switcher.
// Backend not connected; local state only.
export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  useEffect(() => { initLang(); }, []);
  const main = screen !== 'splash' && screen !== 'login' && screen !== 'otp' && screen !== 'onboarding';
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1 }}>
        {screen === 'home' && <PatientHeader />}
        {screen === 'splash' && <SplashScreen navigate={setScreen} />}
        {screen === 'login' && <PatientLogin navigate={setScreen} />}
        {screen === 'otp' && <PatientOtp navigate={setScreen} />}
        {screen === 'home' && <PatientMobileHomeDashboard navigate={setScreen} />}
        {screen === 'course' && <CourseCurator navigate={setScreen} />}
        {screen === 'appointments' && <PatientMobileAppointments navigate={setScreen} />}
        {screen === 'digest' && <DailyDigest navigate={setScreen} />}
        {screen === 'medicine-store' && <PatientMedicineStore navigate={setScreen} />}
        {screen === 'orders' && <PatientOrders navigate={setScreen} />}
        {screen === 'prescriptions' && <PrescriptionHistory navigate={setScreen} />}
        {screen === 'profile' && <PatientProfile navigate={setScreen} />}
        {screen === 'settings' && <PatientSettings navigate={setScreen} />}
        {screen === 'lecture' && <LiveLecture navigate={setScreen} />}
        {screen === 'query' && <RaiseQuery navigate={setScreen} />}
        {screen === 'onboarding' && <Onboarding navigate={setScreen} />}
        {main && <BottomNav active={screen} navigate={setScreen} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
