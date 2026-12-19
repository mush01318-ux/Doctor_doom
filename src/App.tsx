import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import PatientLogin from './screens/PatientLogin';
import PatientMobileHomeDashboard from './screens/PatientMobileHomeDashboard';
import PatientMobileAppointments from './screens/PatientMobileAppointments';
import PatientOrders from './screens/PatientOrders';
import DailyDigest from './screens/DailyDigest';
import PatientProfile from './screens/PatientProfile';
import PatientSettings from './screens/PatientSettings';
import type { ScreenKey } from './screens/interactions';

const NAV: { key: ScreenKey; label: string }[] = [
  { key: 'splash', label: 'Splash' },
  { key: 'login', label: 'Login' },
  { key: 'home', label: 'Home' },
  { key: 'appointments', label: 'Appointments' },
  { key: 'orders', label: 'My Orders' },
  { key: 'digest', label: 'Daily Digest' },
  { key: 'profile', label: 'Profile' },
  { key: 'settings', label: 'Settings' },
];

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  return (
    <div className="min-h-screen bg-slate-200">
      <nav className="sticky top-0 z-50 flex flex-wrap justify-center gap-1 bg-white/95 backdrop-blur px-3 py-2 shadow-sm">
        {NAV.map((n) => (
          <button
            key={n.key}
            onClick={() => setScreen(n.key)}
            aria-current={screen === n.key ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${screen === n.key ? 'bg-sky-600 text-white' : 'text-slate-600 hover:bg-sky-50'}`}
          >
            {n.label}
          </button>
        ))}
      </nav>
      <div className="mx-auto w-full max-w-[430px] shadow-2xl">
        {screen === 'splash' && <SplashScreen onNavigate={setScreen} />}
        {screen === 'login' && <PatientLogin onNavigate={setScreen} />}
        {screen === 'home' && <PatientMobileHomeDashboard onNavigate={setScreen} />}
        {screen === 'appointments' && <PatientMobileAppointments onNavigate={setScreen} />}
        {screen === 'orders' && <PatientOrders onNavigate={setScreen} />}
        {screen === 'digest' && <DailyDigest onNavigate={setScreen} />}
        {screen === 'profile' && <PatientProfile onNavigate={setScreen} />}
        {screen === 'settings' && <PatientSettings onNavigate={setScreen} />}
      </div>
    </div>
  );
}
