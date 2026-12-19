import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import PatientLogin from './src/screens/PatientLogin';
import PatientMobileHomeDashboard from './src/screens/PatientMobileHomeDashboard';
import PatientMobileAppointments from './src/screens/PatientMobileAppointments';
import PatientOrders from './src/screens/PatientOrders';
import PatientMedicineStore from './src/screens/PatientMedicineStore';
import DailyDigest from './src/screens/DailyDigest';
import PatientProfile from './src/screens/PatientProfile';
import PatientSettings from './src/screens/PatientSettings';
import { BottomNav, PatientHeader } from './src/components/common';
import { colors } from './src/theme';
import type { ScreenKey } from './src/navigation';

// Simple state navigation (no navigation library yet):
// Splash -> Login -> Home; persistent AC/Welcome header + fixed bottom nav
// (Home/Appointment/Feed/Medicine/Profile) on all post-login screens, outside the scroll area;
// Settings from Profile, sign out -> Login. Backend not connected; local state only.
export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  const main = screen !== 'splash' && screen !== 'login';
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={{ flex: 1 }}>
        {main && <PatientHeader />}
        {screen === 'splash' && <SplashScreen navigate={setScreen} />}
        {screen === 'login' && <PatientLogin navigate={setScreen} />}
        {screen === 'home' && <PatientMobileHomeDashboard navigate={setScreen} />}
        {screen === 'appointments' && <PatientMobileAppointments navigate={setScreen} />}
        {screen === 'orders' && <PatientOrders navigate={setScreen} />}
        {screen === 'medicine-store' && <PatientMedicineStore navigate={setScreen} />}
        {screen === 'digest' && <DailyDigest navigate={setScreen} />}
        {screen === 'profile' && <PatientProfile navigate={setScreen} />}
        {screen === 'settings' && <PatientSettings navigate={setScreen} />}
        {main && <BottomNav active={screen} navigate={setScreen} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
