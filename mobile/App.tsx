import React, { useEffect, useState } from 'react';

import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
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
import Reports from './src/screens/Reports';
import Scans from './src/screens/Scans';
import PatientProfile from './src/screens/PatientProfile';
import PatientSettings from './src/screens/PatientSettings';
import LiveLecture from './src/screens/LiveLecture';
import RaiseQuery from './src/screens/RaiseQuery';
import Onboarding from './src/screens/Onboarding';
import Cart from './src/screens/Cart';
import Vaccination from './src/screens/Vaccination';
import ClinicalList from './src/screens/ClinicalList';
import OrderDetail from './src/screens/OrderDetail';
import Articles, { ArticleDetail } from './src/screens/Articles';
import { cartTotals, readCart, subscribeCart } from './src/utils/cartStore';
import { BottomNav, PatientHeader } from './src/components/common';
import {
  CoachMarkGuide, GUIDE_STEPS, hasSeenGuide, markGuideSeen,
} from './src/components/CoachMarkGuide';
import { colors } from './src/theme';
import type { ScreenKey } from './src/navigation';
import { initLang } from './src/i18n';

// Simple state navigation (no navigation library yet):
// Splash -> Login -> Home; AC/Welcome header on Home only + fixed bottom nav
// (Home/Appointment/Feed/Medicine/Profile) on all post-login screens, outside
// the scroll area; Course Curator + Prescription History from Home Quick
// Services, My Orders inside Medicine Store (Medicine tab stays active),
// Settings from Profile, sign out -> Login. No dev switcher.
// Coach-mark guide: App owns the step, navigates to each step's real screen
// and passes guideHighlight so that screen rings the target control; the
// overlay card (Next/Back/Skip + progress) renders above everything. Starts
// once after first-login onboarding, and on Settings > Replay Guide.
// Backend not connected; local state only.
export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  const [guideStep, setGuideStep] = useState<number | null>(null);
  useEffect(() => { initLang(); }, []);
  const startGuide = () => { setGuideStep(0); setScreen(GUIDE_STEPS[0].screen); };
  const goGuideStep = (i: number) => { setGuideStep(i); setScreen(GUIDE_STEPS[i].screen); };
  const endGuide = () => { markGuideSeen(); setGuideStep(null); setScreen('home'); };
  const onOnboardingComplete = async () => {
    if (!(await hasSeenGuide())) startGuide();
  };
  const guideHighlight = guideStep !== null ? GUIDE_STEPS[guideStep].highlight : undefined;
  const [, forceCart] = useState(0);
  useEffect(() => subscribeCart(() => forceCart(x => x + 1)), []);
  const cartInfo = cartTotals(readCart());
  const PROFILE_SECTION = ['profile','settings','reports','scans','allergies','history','prescriptions','query','vaccination'];
  const cartHidden = PROFILE_SECTION.includes(screen) || screen === 'appointments';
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
        {screen === 'appointments' && <PatientMobileAppointments navigate={setScreen} guideHighlight={guideHighlight} />}
        {screen === 'digest' && <DailyDigest navigate={setScreen} />}
        {screen === 'medicine-store' && <PatientMedicineStore navigate={setScreen} guideHighlight={guideHighlight} />}
        {screen === 'orders' && <PatientOrders navigate={setScreen} />}
        {screen === 'prescriptions' && <PrescriptionHistory navigate={setScreen} />}
        {screen === 'reports' && <Reports navigate={setScreen} />}
        {screen === 'scans' && <Scans navigate={setScreen} />}
        {screen === 'profile' && <PatientProfile navigate={setScreen} guideHighlight={guideHighlight} />}
        {screen === 'settings' && <PatientSettings navigate={setScreen} onReplayGuide={startGuide} />}
        {screen === 'lecture' && <LiveLecture navigate={setScreen} guideHighlight={guideHighlight} />}
        {screen === 'query' && <RaiseQuery navigate={setScreen} guideHighlight={guideHighlight} />}
        {screen === 'onboarding' && <Onboarding navigate={setScreen} onComplete={onOnboardingComplete} />}
        {screen === 'allergies' && <ClinicalList kind="allergies" navigate={setScreen} />}
        {screen === 'history' && <ClinicalList kind="history" navigate={setScreen} />}
        {screen === 'cart' && <Cart navigate={setScreen} />}
        {screen === 'vaccination' && <Vaccination navigate={setScreen} />}
        {screen === 'order-detail' && <OrderDetail navigate={setScreen} />}
        {screen === 'articles' && <Articles navigate={setScreen} />}
        {screen === 'article' && <ArticleDetail navigate={setScreen} />}
        {main && cartInfo.count > 0 && !cartHidden && screen !== 'cart' && (
          <Pressable onPress={() => setScreen('cart')} style={styles.cartBar}>
            <Text style={styles.cartText}>{cartInfo.count} item{cartInfo.count > 1 ? 's' : ''} · ₹{cartInfo.total}</Text>
            <Text style={styles.cartText}>View Cart →</Text>
          </Pressable>)}
        {main && <BottomNav active={screen} navigate={setScreen} />}
        {guideStep !== null && <CoachMarkGuide step={guideStep}
          onBack={() => goGuideStep(Math.max(0, guideStep - 1))}
          onNext={() => guideStep >= GUIDE_STEPS.length - 1 ? endGuide() : goGuideStep(guideStep + 1)}
          onSkip={endGuide} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  cartBar: { position: 'absolute', bottom: 76, left: 12, right: 12, backgroundColor: colors.primary, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 13, flexDirection: 'row', justifyContent: 'space-between', elevation: 6 },
  cartText: { color: '#fff', fontWeight: '800', fontSize: 13 },
});
