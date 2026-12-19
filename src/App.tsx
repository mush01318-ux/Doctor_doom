import { useState } from 'react';
import { Icon } from '@iconify/react';
import SplashScreen from './screens/SplashScreen';
import PatientLogin from './screens/PatientLogin';
import PatientOtp from './screens/PatientOtp';
import PatientMobileHomeDashboard from './screens/PatientMobileHomeDashboard';
import PatientMobileAppointments from './screens/PatientMobileAppointments';
import PatientOrders from './screens/PatientOrders';
import PatientMedicineStore from './screens/PatientMedicineStore';
import DailyDigest from './screens/DailyDigest';
import PatientProfile from './screens/PatientProfile';
import PatientSettings from './screens/PatientSettings';
import type { ScreenKey } from './screens/interactions';

// Patient mobile only: screens stitched via in-screen buttons.
// Persistent chrome on all post-login screens: sticky AC / "Welcome back,
// Alex Carter" header (language selector + notification bell) at top and a
// fixed bottom navigation footer, both staying visible while scrolling.
const NAV: { key: ScreenKey; icon: string; label: string }[] = [
  { key: 'home', icon: 'lucide:house', label: 'Home' },
  { key: 'appointments', icon: 'lucide:calendar', label: 'Appointment' },
  { key: 'digest', icon: 'lucide:newspaper', label: 'Feed' },
  { key: 'medicine-store', icon: 'lucide:pill', label: 'Medicine' },
  { key: 'profile', icon: 'lucide:user', label: 'Profile' },
];

export default function App() {
  const [screen, setScreen] = useState<ScreenKey>('splash');
  const [lang, setLang] = useState<'EN' | 'HI'>('EN');
  const [bell, setBell] = useState(true);
  const [toast, setToast] = useState('');
  const main = screen !== 'splash' && screen !== 'login' && screen !== 'otp';
  const active = screen === 'orders' ? 'medicine-store' : screen === 'settings' ? 'profile' : screen;
  const showToast = (m: string) => { setToast(m); window.setTimeout(() => setToast(''), 3000); };
  return (
    <div className="min-h-screen bg-slate-200">
      <div className="mx-auto w-full max-w-[430px] shadow-2xl bg-background relative">
        {main && (
          <header className="sticky top-0 z-50 bg-card px-5 py-3 border-b border-border shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full border-2 border-primary bg-accent flex items-center justify-center relative shadow-sm">
                <span className="text-xs font-bold text-accent-foreground">AC</span>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary rounded-full border-2 border-card"></span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">Welcome back,</p>
                <h2 className="text-base font-heading font-bold text-foreground">Alex Carter</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button aria-label="Change language" onClick={() => { const n = lang === 'EN' ? 'HI' : 'EN'; setLang(n); showToast(n === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}
                className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
                <Icon icon="lucide:globe" className="text-xs" /><span>{lang}</span><Icon icon="lucide:chevron-down" className="text-[8px]" />
              </button>
              <button aria-label="Notifications" onClick={() => { setBell(false); showToast('No new notifications. Appointment today at 2:30 PM.'); }}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative hover:bg-accent hover:text-primary transition-colors cursor-pointer">
                <Icon icon="lucide:bell" className="text-lg" />
                {bell && <span className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>}
              </button>
            </div>
          </header>
        )}
        <div className={main ? 'pb-20' : ''}>
          {screen === 'splash' && <SplashScreen onNavigate={setScreen} />}
          {screen === 'login' && <PatientLogin onNavigate={setScreen} />}
          {screen === 'otp' && <PatientOtp onNavigate={setScreen} />}
          {screen === 'home' && <PatientMobileHomeDashboard onNavigate={setScreen} />}
          {screen === 'appointments' && <PatientMobileAppointments onNavigate={setScreen} />}
          {screen === 'orders' && <PatientOrders onNavigate={setScreen} />}
          {screen === 'medicine-store' && <PatientMedicineStore onNavigate={setScreen} />}
          {screen === 'digest' && <DailyDigest onNavigate={setScreen} />}
          {screen === 'profile' && <PatientProfile onNavigate={setScreen} />}
          {screen === 'settings' && <PatientSettings onNavigate={setScreen} />}
        </div>
        {main && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border py-2 px-4 flex justify-between items-center z-50 shadow-lg">
            {NAV.map(n => (
              <button key={n.key} onClick={() => setScreen(n.key)}
                className={`flex flex-col items-center flex-1 py-1 cursor-pointer ${active === n.key ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}>
                <Icon icon={n.icon} className="text-xl mb-0.5" />
                <span className={`text-[9px] ${active === n.key ? 'font-bold' : 'font-semibold'}`}>{n.label}</span>
              </button>
            ))}
          </nav>
        )}
        {toast && <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap">{toast}</div>}
      </div>
    </div>
  );
}
