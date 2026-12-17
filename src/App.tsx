import { useState } from 'react';
import SplashScreen from './screens/SplashScreen';
import PatientLogin from './screens/PatientLogin';
import PatientMobileHomeDashboard from './screens/PatientMobileHomeDashboard';
import PatientMobileAppointmentBooking from './screens/PatientMobileAppointmentBooking';
import WebAdminKPIDashboard from './screens/WebAdminKPIDashboard';
import WebStaffReceptionWorkspace from './screens/WebStaffReceptionWorkspace';
import type { ScreenKey } from './screens/interactions';

const NAV: { key: ScreenKey; label: string }[] = [
  { key: 'splash', label: 'Splash' },
  { key: 'login', label: 'Login' },
  { key: 'home', label: 'Home' },
  { key: 'booking', label: 'Booking' },
  { key: 'web-admin', label: 'Web Admin' },
  { key: 'web-staff', label: 'Web Staff' },
];

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  const mobile = screen === 'splash' || screen === 'login' || screen === 'home' || screen === 'booking';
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
      <div className={mobile ? 'mx-auto w-full max-w-[430px] shadow-2xl' : 'w-full'}>
        {screen === 'splash' && <SplashScreen onNavigate={setScreen} />}
        {screen === 'login' && <PatientLogin onNavigate={setScreen} />}
        {screen === 'home' && <PatientMobileHomeDashboard onNavigate={setScreen} />}
        {screen === 'booking' && <PatientMobileAppointmentBooking onNavigate={setScreen} />}
        {screen === 'web-admin' && <WebAdminKPIDashboard onNavigate={setScreen} />}
        {screen === 'web-staff' && <WebStaffReceptionWorkspace onNavigate={setScreen} />}
      </div>
    </div>
  );
}
