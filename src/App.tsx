import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import Splash from './screens/app/Splash';
import Login from './screens/app/Login';
import Otp from './screens/app/Otp';
import Home from './screens/app/Home';
import CourseCurator from './screens/app/CourseCurator';
import Appointments from './screens/app/Appointments';
import Digest from './screens/app/Digest';
import MedicineStore from './screens/app/MedicineStore';
import Orders from './screens/app/Orders';
import Profile from './screens/app/Profile';
import Settings from './screens/app/Settings';
import Prescriptions from './screens/app/Prescriptions';
import WebHome from './screens/web/WebHome';
import WebServices from './screens/web/WebServices';
import WebTeam from './screens/web/WebTeam';
import WebPricing from './screens/web/WebPricing';
import WebContact from './screens/web/WebContact';
import AdminDashboard from './screens/admin/AdminDashboard';
import AdminPatients from './screens/admin/AdminPatients';
import AdminStaff from './screens/admin/AdminStaff';
import AdminCatalogue from './screens/admin/AdminCatalogue';
import StaffReception from './screens/admin/StaffReception';
import StaffFulfillment from './screens/admin/StaffFulfillment';
import StaffInbox from './screens/admin/StaffInbox';

// Root = selector (Web Public / Web Staff/Admin / App). Hash routes so
// GitHub Pages deep-links work: #/web, #/admin, #/app (+ screen suffix).
const APP_SCREENS = ['splash','login','otp','home','course','appointments','digest','medicine','orders','profile','settings','prescriptions'];
const WEB_SCREENS: Record<string,string> = {'web-home':'home','web-services':'services','web-team':'team','web-pricing':'pricing','web-contact':'contact'};
const ADMIN_SCREENS: Record<string,string> = {'admin-dashboard':'dashboard','admin-patients':'patients','admin-staff':'staff','admin-catalogue':'catalogue','staff-reception':'reception','staff-fulfillment':'fulfillment','staff-inbox':'inbox'};

function routeFromHash(): string {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (!h) return 'selector';
  const [surface, screen] = h.split('/');
  if (surface === 'app') return APP_SCREENS.includes(screen) ? screen : 'splash';
  if (surface === 'web') return 'web-' + (['home','services','team','pricing','contact'].includes(screen) ? screen : 'home');
  if (surface === 'admin') return Object.keys(ADMIN_SCREENS).find(k => ADMIN_SCREENS[k] === screen) || 'admin-dashboard';
  return 'selector';
}
function hashFor(key: string): string {
  if (key === 'selector') return '#/';
  if (key === 'app') return '#/app/splash';
  if (key === 'web') return '#/admin/reception'; // login "Web Staff Portal"
  if (key === 'admin') return '#/admin/dashboard';
  if (APP_SCREENS.includes(key)) return '#/app/' + key;
  if (WEB_SCREENS[key]) return '#/web/' + WEB_SCREENS[key];
  if (ADMIN_SCREENS[key]) return '#/admin/' + ADMIN_SCREENS[key];
  return '#/';
}

const NAV = [
  { key: 'home', icon: 'lucide:house', label: 'Home' },
  { key: 'appointments', icon: 'lucide:calendar', label: 'Appointment' },
  { key: 'digest', icon: 'lucide:newspaper', label: 'Feed' },
  { key: 'medicine', icon: 'lucide:pill', label: 'Medicine' },
  { key: 'profile', icon: 'lucide:user', label: 'Profile' },
];

export default function App() {
  const [screen, setScreen] = useState(routeFromHash);
  const [lang, setLang] = useState<'EN'|'HI'>('EN');
  const [bell, setBell] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  useEffect(() => {
    const on = () => { setScreen(routeFromHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const navigate = (key: string) => { window.location.hash = hashFor(key); };
  const toast = (m: string) => { setToastMsg(m); window.setTimeout(() => setToastMsg(''), 3000); };
  const props = { onNavigate: navigate, toast };

  if (screen === 'selector') return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-3xl text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-3xl font-heading font-extrabold text-foreground">CareFlow</span>
          <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">Pro</span>
        </div>
        <p className="text-muted-foreground mb-10">Your Trusted Clinical Companion</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { key: 'web-home', icon: 'lucide:globe', title: 'Web Public', sub: 'Clinic website', badge: '' },
            { key: 'admin-dashboard', icon: 'lucide:layout-dashboard', title: 'Web Staff/Admin', sub: 'Staff & admin portal', badge: 'Tablet / Desktop only' },
            { key: 'splash', icon: 'lucide:smartphone', title: 'App', sub: 'Patient mobile app', badge: '' },
          ].map(o => (
            <button key={o.key} onClick={() => navigate(o.key)}
              className="relative bg-card border border-border rounded-2xl shadow-theme p-8 cursor-pointer hover:border-primary hover:shadow-lg transition-all flex flex-col items-center gap-3">
              {o.badge && <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full border border-border">{o.badge}</span>}
              <span className="w-14 h-14 rounded-full bg-accent flex items-center justify-center"><Icon icon={o.icon} className="text-2xl text-primary" /></span>
              <span className="font-heading font-bold text-foreground">{o.title}</span>
              <span className="text-xs text-muted-foreground">{o.sub}</span>
            </button>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground mt-10">Secured by CareFlow Clinical Systems</p>
      </div>
      {toastMsg && <Toast msg={toastMsg} />}
    </div>
  );

  if (screen.startsWith('web-')) return (<>
    {screen === 'web-home' && <WebHome {...props} />}
    {screen === 'web-services' && <WebServices {...props} />}
    {screen === 'web-team' && <WebTeam {...props} />}
    {screen === 'web-pricing' && <WebPricing {...props} />}
    {screen === 'web-contact' && <WebContact {...props} />}
    {toastMsg && <Toast msg={toastMsg} />}
  </>);

  if (ADMIN_SCREENS[screen]) return (<>
    {screen === 'admin-dashboard' && <AdminDashboard {...props} />}
    {screen === 'admin-patients' && <AdminPatients {...props} />}
    {screen === 'admin-staff' && <AdminStaff {...props} />}
    {screen === 'admin-catalogue' && <AdminCatalogue {...props} />}
    {screen === 'staff-reception' && <StaffReception {...props} />}
    {screen === 'staff-fulfillment' && <StaffFulfillment {...props} />}
    {screen === 'staff-inbox' && <StaffInbox {...props} />}
    {toastMsg && <Toast msg={toastMsg} />}
  </>);

  const main = !['splash','login','otp'].includes(screen);
  const active = screen === 'orders' ? 'medicine' : screen === 'settings' ? 'profile'
    : ['course','prescriptions'].includes(screen) ? 'home' : screen;
  return (
    <div className="min-h-screen bg-slate-200">
      <div className="mx-auto w-full max-w-[430px] shadow-2xl bg-background relative min-h-screen">
        {screen === 'home' && (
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
              <button aria-label="Change language" onClick={() => { const n = lang === 'EN' ? 'HI' : 'EN'; setLang(n); toast(n === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}
                className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
                <Icon icon="lucide:globe" className="text-xs" /><span>{lang}</span><Icon icon="lucide:chevron-down" className="text-[8px]" />
              </button>
              <button aria-label="Notifications" onClick={() => { setBell(false); toast('No new notifications. Appointment today at 2:30 PM.'); }}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative hover:bg-accent hover:text-primary transition-colors cursor-pointer">
                <Icon icon="lucide:bell" className="text-lg" />
                {bell && <span className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>}
              </button>
            </div>
          </header>
        )}
        <div className={main ? 'pb-20' : ''}>
          {screen === 'splash' && <Splash {...props} />}
          {screen === 'login' && <Login {...props} />}
          {screen === 'otp' && <Otp {...props} />}
          {screen === 'home' && <Home {...props} />}
          {screen === 'course' && <CourseCurator {...props} />}
          {screen === 'appointments' && <Appointments {...props} />}
          {screen === 'digest' && <Digest {...props} />}
          {screen === 'medicine' && <MedicineStore {...props} />}
          {screen === 'orders' && <Orders {...props} />}
          {screen === 'profile' && <Profile {...props} />}
          {screen === 'settings' && <Settings {...props} />}
          {screen === 'prescriptions' && <Prescriptions {...props} />}
        </div>
        {main && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border py-2 px-4 flex justify-between items-center z-50 shadow-lg">
            {NAV.map(n => (
              <button key={n.key} onClick={() => navigate(n.key)}
                className={`flex flex-col items-center flex-1 py-1 cursor-pointer ${active === n.key ? 'text-primary' : 'text-muted-foreground hover:text-primary transition-colors'}`}>
                <Icon icon={n.icon} className="text-xl mb-0.5" />
                <span className={`text-[9px] ${active === n.key ? 'font-bold' : 'font-semibold'}`}>{n.label}</span>
              </button>
            ))}
          </nav>
        )}
        {toastMsg && <Toast msg={toastMsg} />}
      </div>
    </div>
  );
}
function Toast({ msg }: { msg: string }) {
  return <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg max-w-[90vw] text-center">{msg}</div>;
}
