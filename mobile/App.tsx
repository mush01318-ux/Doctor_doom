import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import SplashScreen from './src/screens/SplashScreen';
import PatientLogin from './src/screens/PatientLogin';
import PatientMobileHomeDashboard from './src/screens/PatientMobileHomeDashboard';
import PatientMobileAppointmentBooking from './src/screens/PatientMobileAppointmentBooking';
import { colors } from './src/theme';

type Screen = 'splash' | 'login' | 'home' | 'booking';

// Simple state navigation (no navigation library yet):
// Splash -> Login -> Home -> Booking. Backend not connected; local state only.
export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {screen === 'splash' && (
        <SplashScreen onGetStarted={() => setScreen('login')} />
      )}
      {screen === 'login' && (
        <PatientLogin
          onBack={() => setScreen('splash')}
          onLoginSuccess={() => setScreen('home')}
        />
      )}
      {screen === 'home' && (
        <PatientMobileHomeDashboard onBookAppointment={() => setScreen('booking')} />
      )}
      {screen === 'booking' && (
        <PatientMobileAppointmentBooking
          onBack={() => setScreen('home')}
          onConfirmed={() => setScreen('home')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
});
