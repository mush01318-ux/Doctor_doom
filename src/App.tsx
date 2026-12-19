import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import PatientLogin from './screens/PatientLogin';
import PatientMobileHomeDashboard from './screens/PatientMobileHomeDashboard';
import PatientMobileAppointments from './screens/PatientMobileAppointments';
import PatientOrders from './screens/PatientOrders';
import PatientMedicineStore from './screens/PatientMedicineStore';
import DailyDigest from './screens/DailyDigest';
import PatientProfile from './screens/PatientProfile';
import PatientSettings from './screens/PatientSettings';
import type { ScreenKey } from './screens/interactions';

// Patient mobile only: screens are stitched together through their own
// buttons and bottom navigation. No external screen switcher.
export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  return (
    <div className="min-h-screen bg-slate-200">
      <div className="mx-auto w-full max-w-[430px] shadow-2xl">
        {screen === 'splash' && <SplashScreen onNavigate={setScreen} />}
        {screen === 'login' && <PatientLogin onNavigate={setScreen} />}
        {screen === 'home' && <PatientMobileHomeDashboard onNavigate={setScreen} />}
        {screen === 'appointments' && <PatientMobileAppointments onNavigate={setScreen} />}
        {screen === 'orders' && <PatientOrders onNavigate={setScreen} />}
        {screen === 'medicine-store' && <PatientMedicineStore onNavigate={setScreen} />}
        {screen === 'digest' && <DailyDigest onNavigate={setScreen} />}
        {screen === 'profile' && <PatientProfile onNavigate={setScreen} />}
        {screen === 'settings' && <PatientSettings onNavigate={setScreen} />}
      </div>
    </div>
  );
}
