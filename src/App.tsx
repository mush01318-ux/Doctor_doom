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
import Reports from './screens/app/Reports';
import Scans from './screens/app/Scans';
import LiveLecture from './screens/app/LiveLecture';
import RaiseQuery from './screens/app/RaiseQuery';
import Onboarding from './screens/app/Onboarding';
import Cart from './screens/app/Cart';
import Vaccination from './screens/app/Vaccination';
import OrderDetail from './screens/app/OrderDetail';
import ClinicalList from './screens/app/ClinicalList';
import Articles from './screens/app/Articles';
import ArticleDetail from './screens/app/ArticleDetail';
import { readCart, cartTotals } from './utils/cartStore';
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
import PortalLogin, { SESSION_KEYS } from './screens/admin/PortalLogin';
import SystemConfiguration from './screens/admin/SystemConfiguration';
import { redirectToStoreIfPhone } from './utils/appStore';
import { applyTranslations, LANG_KEY, type Lang } from './i18n';
import CoachGuide, { GUIDE_EVENT, GUIDE_PENDING_KEY } from './components/CoachGuide';
import HelpAgent from './components/HelpAgent';

// Root = selector (Web Public / Web Admin / Web Staff / App). Admin and
// Staff are separate portals with different privileges: separate shells,
// nav and route namespaces (#/admin/…, #/staff/…). Mock separation only —
// real enforcement is backend RBAC/RLS. Hash routes for GitHub Pages.
const APP_SCREENS = ['splash','login','otp','home','course','appointments','digest','medicine','orders','profile','settings','prescriptions','reports','scans','lecture','query','onboarding','allergies','history','cart','order-detail','vaccination','articles','article'];
const WEB_SCREENS: Record<string,string> = {'web-home':'home','web-services':'services','web-team':'team','web-pricing':'pricing','web-contact':'contact'};
const ADMIN_SCREENS: Record<string,string> = {'admin-login':'login','admin-dashboard':'dashboard','admin-patients':'patients','admin-staff':'staff','admin-catalogue':'catalogue','admin-reception':'reception','admin-fulfillment':'fulfillment','admin-inbox':'inbox','admin-config':'config'};
const STAFF_SCREENS: Record<string,string> = {'staff-login':'login','staff-reception':'reception','staff-fulfillment':'fulfillment','staff-inbox':'inbox','staff-patients':'patients','staff-config':'config'};

function routeFromHash(): string {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (!h) return 'selector';
  const [surface, screen] = h.split('/');
  if (surface === 'app') return APP_SCREENS.includes(screen) ? screen : 'splash';
  if (surface === 'web') return 'web-' + (['home','services','team','pricing','contact'].includes(screen) ? screen : 'home');
  if (surface === 'admin') return Object.keys(ADMIN_SCREENS).find(k => ADMIN_SCREENS[k] === screen) || 'admin-dashboard';
  if (surface === 'staff') return screen === 'dashboard' ? 'staff-reception' : Object.keys(STAFF_SCREENS).find(k => STAFF_SCREENS[k] === screen) || 'staff-reception';
  return 'selector';
}
function hashFor(key: string): string {
  if (key === 'selector') return '#/';
  if (key === 'app') return '#/app/splash';
  if (key === 'staff') return '#/staff/login'; // Staff Portal entry -> login
  if (key === 'admin') return '#/admin/login'; // Admin Portal entry -> login
  if (APP_SCREENS.includes(key)) return '#/app/' + key;
  if (WEB_SCREENS[key]) return '#/web/' + WEB_SCREENS[key];
  if (ADMIN_SCREENS[key]) return '#/admin/' + ADMIN_SCREENS[key];
  if (STAFF_SCREENS[key]) return '#/staff/' + STAFF_SCREENS[key];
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
  const [lang, setLang] = useState<Lang>(() => localStorage.getItem(LANG_KEY) === 'HI' ? 'HI' : 'EN');
  const [bell, setBell] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const [guideOpen, setGuideOpen] = useState(false);
  useEffect(() => {
    const on = () => { setScreen(routeFromHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    const on = () => setLang(localStorage.getItem(LANG_KEY) === 'HI' ? 'HI' : 'EN');
    window.addEventListener('careflow-lang', on);
    return () => window.removeEventListener('careflow-lang', on);
  }, []);
  // Coach-mark guide: starts once after the onboarding wizard (pending flag
  // set by Onboarding) and on Replay Guide from Settings (GUIDE_EVENT).
  useEffect(() => {
    if (screen === 'home' && localStorage.getItem(GUIDE_PENDING_KEY) === '1') {
      localStorage.removeItem(GUIDE_PENDING_KEY);
      const t = window.setTimeout(() => setGuideOpen(true), 400);
      return () => window.clearTimeout(t);
    }
  }, [screen]);
  useEffect(() => {
    const on = () => setGuideOpen(true);
    window.addEventListener(GUIDE_EVENT, on);
    return () => window.removeEventListener(GUIDE_EVENT, on);
  }, []);
  // Hindi UI labels (app + website + selector; portals stay English).
  // Dictionary translation of rendered labels; names/brand unchanged.
  useEffect(() => {
    if (screen.startsWith('admin-') || screen.startsWith('staff-')) return;
    let applying = false;
    const apply = () => { if (applying) return; applying = true; applyTranslations(document.body, lang); applying = false; };
    apply();
    const obs = new MutationObserver(() => apply());
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => obs.disconnect();
  }, [lang, screen]);
  const navigate = (key: string) => {
    if (key === 'admin-logout') { sessionStorage.removeItem(SESSION_KEYS.admin); window.location.hash = '#/admin/login'; return; }
    if (key === 'staff-logout') { sessionStorage.removeItem(SESSION_KEYS.staff); window.location.hash = '#/staff/login'; return; }
    // App entry from selector/website: phones go to their app store,
    // desktop opens the app demo.
    if (key === 'app' && redirectToStoreIfPhone()) return;
    window.location.hash = hashFor(key);
  };
  // Auth gate (mock): portal screens require that portal's session.
  useEffect(() => {
    if (screen.startsWith('admin-') && screen !== 'admin-login' && !sessionStorage.getItem(SESSION_KEYS.admin))
      window.location.hash = '#/admin/login';
    if (screen.startsWith('staff-') && screen !== 'staff-login' && !sessionStorage.getItem(SESSION_KEYS.staff))
      window.location.hash = '#/staff/login';
  }, [screen]);
  const toast = (m: string) => { setToastMsg(m); window.setTimeout(() => setToastMsg(''), 3000); };
  const props = { onNavigate: navigate, toast };

  if (screen === 'selector') return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="web-h2-sm font-heading font-extrabold text-foreground">CareFlow</span>
          <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">Pro</span>
        </div>
        <p className="text-muted-foreground mb-10">Your Trusted Clinical Companion</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: 'web-home', icon: 'lucide:globe', title: 'Web Public', sub: 'Clinic website', badge: '' },
            { key: 'admin-login', icon: 'lucide:layout-dashboard', title: 'Web Admin', sub: 'Admin portal — full privileges', badge: 'Tablet / Desktop only' },
            { key: 'staff-login', icon: 'lucide:clipboard-list', title: 'Web Staff', sub: 'Staff portal — reception & support', badge: 'Tablet / Desktop only' },
            { key: 'app', icon: 'lucide:smartphone', title: 'App', sub: 'Patient mobile app', badge: '' },
          ].map(o => (
            <button key={o.key} onClick={() => navigate(o.key)}
              className="relative bg-card border border-border rounded-2xl shadow-theme p-5 pt-10 sm:p-8 cursor-pointer min-h-10 hover:border-primary hover:shadow-lg transition-all flex flex-col items-center gap-3">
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
    <HelpAgent toast={toast} onNavigate={navigate} />
    {toastMsg && <Toast msg={toastMsg} />}
  </>);

  if (ADMIN_SCREENS[screen]) return (<>
    {screen === 'admin-login' && <PortalLogin portal="admin" onNavigate={navigate} />}
    {screen === 'admin-dashboard' && <AdminDashboard {...props} />}
    {screen === 'admin-patients' && <AdminPatients {...props} portal="admin" />}
    {screen === 'admin-staff' && <AdminStaff {...props} />}
    {screen === 'admin-catalogue' && <AdminCatalogue {...props} />}
    {screen === 'admin-reception' && <StaffReception {...props} portal="admin" />}
    {screen === 'admin-fulfillment' && <StaffFulfillment {...props} portal="admin" />}
    {screen === 'admin-inbox' && <StaffInbox {...props} portal="admin" readOnly />}
    {screen === 'admin-config' && <SystemConfiguration {...props} portal="admin" />}
    {toastMsg && <Toast msg={toastMsg} />}
  </>);

  if (STAFF_SCREENS[screen]) return (<>
    {screen === 'staff-login' && <PortalLogin portal="staff" onNavigate={navigate} />}
    {screen === 'staff-reception' && <StaffReception {...props} portal="staff" />}
    {screen === 'staff-fulfillment' && <StaffFulfillment {...props} portal="staff" />}
    {screen === 'staff-inbox' && <StaffInbox {...props} />}
    {screen === 'staff-patients' && <AdminPatients {...props} portal="staff" />}
    {screen === 'staff-config' && <SystemConfiguration {...props} portal="staff" />}
    {toastMsg && <Toast msg={toastMsg} />}
  </>);

  const main = !['splash','login','otp','onboarding'].includes(screen);
  const PROFILE_SECTION = ['profile','settings','reports','scans','allergies','history','prescriptions','vaccination'];
  const active = ['orders','cart','order-detail'].includes(screen) ? 'medicine'
    : PROFILE_SECTION.includes(screen) ? 'profile'
    : ['course','lecture','query','onboarding'].includes(screen) ? 'home'
    : ['articles','article'].includes(screen) ? 'digest' : screen;
  const [cartInfo,setCartInfo]=useState(()=>cartTotals());
  useEffect(()=>{const f=()=>setCartInfo(cartTotals(readCart()));window.addEventListener('careflow-cart',f);return()=>window.removeEventListener('careflow-cart',f);},[]);
  const cartHidden = PROFILE_SECTION.includes(screen) || screen==='appointments';
  return (
    <div className="min-h-screen bg-slate-200">
      <div className="mx-auto w-full max-w-[430px] shadow-2xl bg-background relative min-h-screen">
        {screen === 'home' && (
          <header className="sticky top-0 z-50 bg-card px-5 h-[68px] box-border border-b border-border shadow-sm flex items-center justify-between">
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
              <button aria-label="Change language" onClick={() => { const n: Lang = lang === 'EN' ? 'HI' : 'EN'; localStorage.setItem(LANG_KEY, n); setLang(n); window.dispatchEvent(new Event('careflow-lang')); toast(n === 'HI' ? 'भाषा: हिन्दी' : 'Language: English'); }}
                className="flex items-center gap-1 bg-muted px-2.5 py-1.5 min-h-10 rounded-full text-[11px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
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
          {screen === 'reports' && <Reports {...props} />}
          {screen === 'scans' && <Scans {...props} />}
          {screen === 'lecture' && <LiveLecture {...props} />}
          {screen === 'query' && <RaiseQuery {...props} />}
          {screen === 'onboarding' && <Onboarding {...props} />}
          {screen === 'allergies' && <ClinicalList kind="allergies" {...props} />}
          {screen === 'history' && <ClinicalList kind="history" {...props} />}
          {screen === 'cart' && <Cart {...props} />}
          {screen === 'vaccination' && <Vaccination {...props} />}
          {screen === 'order-detail' && <OrderDetail {...props} />}
          {screen === 'articles' && <Articles {...props} />}
          {screen === 'article' && <ArticleDetail {...props} />}
        </div>
        {main && cartInfo.count>0 && !cartHidden && screen!=='cart' && (
          <button onClick={()=>navigate('cart')} aria-label="View cart"
            className="fixed bottom-[76px] left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[406px] z-50 bg-primary text-primary-foreground rounded-full shadow-xl px-5 py-3 flex items-center gap-3 cursor-pointer">
            <Icon icon="lucide:shopping-cart" className="text-lg shrink-0"/>
            <span className="text-xs font-bold flex-1 text-left">{cartInfo.count} item{cartInfo.count>1?'s':''} · ₹{cartInfo.total}</span>
            <span className="text-xs font-bold">View Cart</span>
            <Icon icon="lucide:arrow-right" className="text-base shrink-0"/>
          </button>
        )}
        {main && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border py-2 px-4 flex justify-between items-center z-50 shadow-lg">
            {NAV.map(n => (
              <button key={n.key} onClick={() => navigate(n.key)} aria-current={active === n.key ? 'page' : undefined}
                className={`flex flex-col items-center flex-1 py-1 mx-0.5 rounded-xl border cursor-pointer transition-colors ${active === n.key ? 'text-primary border-primary' : 'text-muted-foreground border-transparent hover:text-primary hover:border-border'}`}>
                <Icon icon={n.icon} className="text-xl mb-0.5" />
                <span className={`text-[9px] ${active === n.key ? 'font-bold' : 'font-semibold'}`}>{n.label}</span>
              </button>
            ))}
          </nav>
        )}
        {guideOpen && <CoachGuide lang={lang} onNavigate={navigate} onClose={() => { setGuideOpen(false); navigate('home'); }} />}
        {toastMsg && <Toast msg={toastMsg} />}
      </div>
    </div>
  );
}
function Toast({ msg }: { msg: string }) {
  return <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[60] bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg max-w-[90vw] text-center">{msg}</div>;
}
