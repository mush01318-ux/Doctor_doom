import { useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';
import DigiLockerImport from '../../components/DigiLockerImport';
import AppUpdateDev from '../../components/AppUpdateDev';

// Converted faithfully from the supplied sample UI (8-76df34fe.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Profile({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  // Onboarding-captured profile (localStorage) reflected here when present.
  const saved = (() => { try { return JSON.parse(localStorage.getItem('careflow_profile') || 'null'); } catch { return null; } })();
  const profileName: string = saved?.name || 'Alex Carter';
  const initials = profileName.split(/\s+/).map((w: string) => w[0]).slice(0, 2).join('').toUpperCase() || 'AC';
  const bloodGroup: string = saved?.bloodGroup || 'O-Positive';
  const age = saved?.dob ? Math.max(0, Math.floor((Date.now() - new Date(saved.dob).getTime()) / 31557600000)) : 34;
  type ClinicalEntry = { name: string; severity?: string; cls?: string; detail?: string;
    status: 'verified' | 'pending-document' | 'document-submitted' | 'removal-pending';
    docName?: string; audit: string };
  const [allergies, setAllergies] = useState<ClinicalEntry[]>(
    Array.isArray(saved?.allergies) && saved.allergies.length
      ? saved.allergies.map((name: string) => ({ name, severity: 'Mild', cls: 'bg-yellow-500/10 text-yellow-600', status: 'pending-document' as const, audit: 'Added by you at onboarding' }))
      : [
        { name: 'Penicillin', severity: 'Severe', cls: 'bg-destructive/10 text-destructive-foreground', status: 'verified', docName: 'Allergy report 2023.pdf', audit: 'Verified by clinic staff' },
        { name: 'Peanuts', severity: 'Moderate', cls: 'bg-orange-500/10 text-orange-600', status: 'verified', docName: 'Prescription record.pdf', audit: 'Verified by clinic staff' },
        { name: 'Sulfa Drugs', severity: 'Mild', cls: 'bg-yellow-500/10 text-yellow-600', status: 'pending-document', audit: 'Added by you — document pending' },
      ]);
  const [history, setHistory] = useState<ClinicalEntry[]>(
    Array.isArray(saved?.medicalHistory) && saved.medicalHistory.length
      ? saved.medicalHistory.map((name: string) => ({ name, detail: 'Active', status: 'pending-document' as const, audit: 'Added by you at onboarding' }))
      : [
        { name: 'Asthma', detail: 'Diagnosed 2018', status: 'verified', docName: 'Asthma report.pdf', audit: 'Verified by clinic staff' },
        { name: 'Hypertension', detail: 'Controlled \u2022 Active', status: 'verified', docName: 'Cardiology report.pdf', audit: 'Verified by clinic staff' },
        { name: 'Appendectomy', detail: 'Surgical \u2022 2015', status: 'pending-document', audit: 'Added by you — document pending' },
      ]);
  const [manage, setManage] = useState<'allergies' | 'history' | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const [removeReason, setRemoveReason] = useState('');
  const [removeDoc, setRemoveDoc] = useState('');
  const [historyPopup, setHistoryPopup] = useState(false);
  const [newCondition, setNewCondition] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [conditionDoc, setConditionDoc] = useState('');
  const addCondition = () => {
    const name = newCondition.trim();
    if (!name) { toast('Enter a condition name'); return; }
    if (history.some(h => h.name.toLowerCase() === name.toLowerCase())) { toast('Condition already listed'); return; }
    setHistory([...history, { name, detail: newDetail.trim() || 'Active',
      status: conditionDoc ? 'document-submitted' : 'pending-document', docName: conditionDoc || undefined,
      audit: `Added by you ${new Date().toLocaleDateString('en-IN')}` }]);
    setNewCondition(''); setNewDetail(''); setConditionDoc('');
    toast(conditionDoc ? `${name} added — document sent for verification` : `${name} added — pending validating document`);
  };
  const [allergyPopup, setAllergyPopup] = useState(false);
  const [newAllergy, setNewAllergy] = useState('');
  const [newSeverity, setNewSeverity] = useState('Mild');
  const [allergyDoc, setAllergyDoc] = useState('');
  const addAllergy = () => {
    const name = newAllergy.trim();
    if (!name) { toast('Enter an allergy name'); return; }
    if (allergies.some(a => a.name.toLowerCase() === name.toLowerCase())) { toast('Allergy already listed'); return; }
    const cls = newSeverity === 'Severe' ? 'bg-destructive/10 text-destructive-foreground'
      : newSeverity === 'Moderate' ? 'bg-orange-500/10 text-orange-600' : 'bg-yellow-500/10 text-yellow-600';
    setAllergies([...allergies, { name, severity: newSeverity, cls,
      status: allergyDoc ? 'document-submitted' : 'pending-document', docName: allergyDoc || undefined,
      audit: `Added by you ${new Date().toLocaleDateString('en-IN')}` }]);
    setNewAllergy(''); setAllergyDoc('');
    toast(allergyDoc ? `${name} added — document sent for verification` : `${name} added — pending validating document`);
  };
  // Removal is a verified request, never instant: entry stays visible,
  // flagged, until clinic staff approve against the validating document.
  const requestRemoval = (kind: 'allergies' | 'history', name: string) => {
    if (!removeReason.trim()) { toast('Give a reason for removal'); return; }
    if (!removeDoc) { toast('Attach a validating document (report) to request removal'); return; }
    const stamp = `Removal requested by you ${new Date().toLocaleDateString('en-IN')} — ${removeReason.trim()}`;
    const apply = (list: ClinicalEntry[]) => list.map(e => e.name === name
      ? { ...e, status: 'removal-pending' as const, docName: removeDoc, audit: stamp } : e);
    if (kind === 'allergies') setAllergies(apply(allergies)); else setHistory(apply(history));
    setRemoving(null); setRemoveReason(''); setRemoveDoc('');
    toast('Removal request sent — entry stays visible until staff verify the document');
  };
  const statusLabel = (e: ClinicalEntry) => e.status === 'verified' ? 'Verified'
    : e.status === 'document-submitted' ? 'Document submitted — pending verification'
    : e.status === 'removal-pending' ? 'Removal pending staff verification' : 'Pending validating document';
  // Generic local wiring for the converted sample markup: navigation via
  // data-uxm-link / data-nav, toggles, tabs/selection groups, search
  // filtering and toast feedback. No dead controls; backend connects later.
  const LINK_MAP: Record<string, string> = {
    'Patient Mobile Splash Screen': 'splash',
    'Patient Mobile Login Options': 'login',
    'Patient Mobile Login': 'login',
    'Patient Mobile Home Dashboard': 'home',
    'Patient Mobile Appointment Booking': 'appointments',
    'Patient Mobile My Orders': 'orders',
    'Patient Mobile Medicine Store': 'medicine',
    'Patient Mobile Feed Digest': 'digest',
    'Patient Mobile Profile': 'profile',
    'Patient Mobile Settings': 'settings',
    'Patient Mobile Prescription History': 'prescriptions',
    'Patient Mobile Course Curator': 'course',
    'Web Staff Reception Workspace': 'staff',
    'Web Admin KPI Dashboard': 'admin',
  };
  const selectInGroup = (el: HTMLElement) => {
    const parent = el.parentElement;
    if (!parent) return;
    const siblings = Array.from(parent.children).filter(
      (c) => c.tagName === el.tagName && (el.tagName === 'BUTTON' || (c as HTMLElement).className.includes('cursor-pointer')),
    ) as HTMLElement[];
    if (siblings.length < 2) return;
    siblings.forEach((b) => { if (!b.dataset.origClass) b.dataset.origClass = b.className; });
    const active = siblings.find((b) => {
      if (b === el) return false;
      const cls = (b.dataset.origClass || '').split(/\s+/);
      return cls.includes('bg-primary') || cls.includes('border-primary') || (cls.includes('bg-card') && cls.includes('shadow-sm'));
    });
    if (!active) return;
    const activeClass = active.dataset.origClass || active.className;
    const inactiveClass = el.dataset.origClass || el.className;
    siblings.forEach((b) => {
      b.className = b === el ? activeClass
        : (b.dataset.origClass === activeClass ? inactiveClass : (b.dataset.origClass || b.className));
    });
  };
  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const root = e.currentTarget;
    if ((target as HTMLInputElement).type === 'radio') return; // label handled below
    const label = target.closest('label') as HTMLLabelElement | null;
    if (label && label.htmlFor) {
      const text = label.innerText.replace(/\s+/g, ' ').trim();
      if (/Confirm Appointment|अपॉइंटमेंट की पुष्टि करें/.test(text)) {
        const inputs = Array.from(root.querySelectorAll('input[type="text"], input[type="tel"]')) as HTMLInputElement[];
        const empty = inputs.find((i) => !i.value.trim());
        if (empty) { e.preventDefault(); toast('Please complete patient information'); empty.focus(); return; }
        toast('Appointment confirmed');
        return;
      }
      if (text) toast(text);
      return; // native label -> radio tab switch
    }
    const btn = target.closest('button') as HTMLButtonElement | null;
    if (!btn) {
      // Toggle switches (div-based in the samples)
      let el: HTMLElement | null = target;
      while (el && el !== root) {
        if (el.classList.contains('w-9') && el.classList.contains('rounded-full') && el.classList.contains('cursor-pointer')) {
          const on = el.classList.contains('bg-primary');
          el.classList.toggle('bg-primary', !on);
          el.classList.toggle('bg-muted', on);
          el.classList.toggle('justify-end', !on);
          el.classList.toggle('justify-start', on);
          const knob = el.firstElementChild as HTMLElement | null;
          if (knob && knob.className.includes('absolute')) {
            knob.classList.toggle('right-0.5', !on);
            knob.classList.toggle('left-0.5', on);
          }
          const row = el.parentElement;
          const name = (row?.innerText || 'Setting').split('\n')[0].trim();
          toast(`${name} ${on ? 'off' : 'on'}`);
          return;
        }
        el = el.parentElement;
      }
      const pill = target.closest('.cursor-pointer') as HTMLElement | null;
      const pillText = (pill?.innerText || '').replace(/\s+/g, ' ').trim();
      if (pill && /^(EN|HI)$/.test(pillText)) {
        const span = pill.querySelector('span');
        const next = pillText === 'EN' ? 'HI' : 'EN';
        if (span) span.textContent = next;
        toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)');
        return;
      }
      const exact = target.closest('span, div') as HTMLElement | null;
      if (exact && exact.innerText.trim() === 'Claim Voucher') {
        exact.innerText = 'Claimed ✓';
        toast('Voucher claimed');
        return;
      }
      if (pill) {
        if (/^View All$/.test(pillText)) { toast('Showing all orders'); return; }
        if (/^(English|हिन्दी)$/.test(pillText)) { const n = localStorage.getItem('careflow_web_lang') === 'HI' ? 'EN' : 'HI'; localStorage.setItem('careflow_web_lang', n); window.dispatchEvent(new Event('careflow-lang')); toast(n === 'HI' ? 'भाषा: हिन्दी' : 'Language: English'); return; }
        selectInGroup(pill);
        toast(pillText.split('\n')[0].slice(0, 60) || 'Selected');
        return;
      }
      // Non-cursor rows with a chevron (e.g. Data Sharing & DPDP)
      let row: HTMLElement | null = target;
      while (row && row !== root) {
        const t = (row.innerText || '').replace(/\s+/g, ' ').trim();
        if (row.className.includes('justify-between') && /^(Data Sharing|App Language|Change Password|Contact Support|Terms)/.test(t)) {
          toast(`${t.split(' Manage')[0].split(' Change default')[0].split(' Update')[0].split(' Get help')[0].split(' Read')[0]} opened`);
          return;
        }
        row = row.parentElement;
      }
      return;
    }
    if (btn.disabled) return;
    if (btn.className.includes('cursor-not-allowed')) { toast('Not available'); return; }
    const text = btn.innerText.replace(/\s+/g, ' ').trim();
    const aria = btn.getAttribute('aria-label') || '';
    if (btn.dataset.nav) { onNavigate(btn.dataset.nav); return; }
    if (/Order Medicine|दवा ऑर्डर करें/.test(text)) { onNavigate('medicine'); return; }
    if (/Order Refill|रिफ़िल ऑर्डर करें/.test(text)) { toast('Refill added to your orders'); onNavigate('orders'); return; }
    if (/Sign in with Email|ईमेल से साइन इन करें/.test(text)) { onNavigate('otp'); return; }
    if (/Face ID|Biometric/.test(text)) { toast('Biometric sign-in (demo)'); onNavigate('home'); return; }
    if (/Continue as Guest|अतिथि के रूप में जारी रखें/.test(text)) { toast('Continuing as guest'); onNavigate('home'); return; }
    if (/Sign Out|साइन आउट/.test(text)) { toast('Signed out'); onNavigate('login'); return; }
    if (aria === 'Notifications') { toast('No new notifications. Appointment today at 2:30 PM.'); return; }
    if (aria === 'Edit reminder') { toast('Edit reminder opened'); return; }
    if (aria === 'Share') {
      navigator.clipboard?.writeText(window.location.href)?.catch(() => undefined);
      toast('Link copied (demo)');
      return;
    }
    if (aria === 'Previous' || aria === 'Next') { toast(aria === 'Previous' ? 'Previous week' : 'Next week'); return; }
    const link = btn.dataset.uxmLink;
    if (link && LINK_MAP[link]) { onNavigate(LINK_MAP[link]); return; }
    if (/Mark as Taken|ली गई के रूप में चिह्नित करें/.test(text)) { btn.innerText = 'Taken ✓'; toast('Marked as taken'); return; }
    if (/Taken|ली गई/.test(text)) { toast('Already marked as taken'); return; }
    if (/Snooze|स्नूज़ करें/.test(text)) { toast('Reminder snoozed for 15 minutes'); return; }
    if (/Add New Medication Course|नया दवा कोर्स जोड़ें/.test(text)) { toast('Add medication course opened'); return; }
    if (/Weekly View|साप्ताहिक दृश्य/.test(text)) { toast('Weekly view'); return; }
    if (/Cancel Visit|विज़िट रद्द करें/.test(text)) { btn.innerText = 'Cancelled'; toast('Visit cancelled'); return; }
    if (/Cancelled|रद्द किया गया/.test(text)) { toast('Visit already cancelled'); return; }
    if (/View Summary|View Details/.test(text)) { toast('Summary opened'); return; }
    if (/Track Live|Live Map Track/.test(text)) { toast('Live tracking opened'); return; }
    if (/Call Courier|कूरियर को कॉल करें/.test(text)) { toast('Calling courier…'); return; }
    if (/^Reorder$/.test(text)) { btn.innerText = 'Added ✓'; toast('Items added to a new order'); return; }
    if (/Read Full|पूरा लेख पढ़ें|पूरी गाइड पढ़ें/.test(text)) { toast('Article opened'); return; }
    if (/Live Lecture/.test(text)) { toast(`${text} opened`); return; }
    if (/Daily Activity|दैनिक गतिविधि/.test(text)) { onNavigate('digest'); return; }
    if (/Instructions|निर्देश/.test(text)) {
      const card = btn.closest('div[class*="rounded-xl"]');
      const name = card?.querySelector('h3')?.innerText || 'Prescription';
      toast(`${name}: follow the dosage on the label`);
      return;
    }
    if (/^(Active|Past & Expired|सक्रिय|पुराने और समाप्त)$/.test(text)) {
      selectInGroup(btn);
      const cards = Array.from(root.querySelectorAll('h3')).map((h) => h.closest('div[class*="rounded-xl"]') as HTMLElement | null).filter(Boolean) as HTMLElement[];
      cards.forEach((c) => {
        const expired = /Expired/.test(c.innerText);
        c.style.display = ((text === 'Active' || text === 'सक्रिय') ? !expired : expired) ? '' : 'none';
      });
      toast((text === 'Active' || text === 'सक्रिय') ? 'Showing active prescriptions' : 'Showing past & expired prescriptions');
      return;
    }
    if (/^\d+$/.test(text)) { // like button
      const span = btn.querySelector('span');
      const liked = btn.classList.toggle('text-red-500');
      if (span) span.textContent = String(parseInt(text, 10) + (liked ? 1 : -1));
      toast(liked ? 'Liked' : 'Like removed');
      return;
    }
    // Tabs / dates / time slots and any remaining control
    selectInGroup(btn);
    toast(text.slice(0, 60) || 'Done');
  };
  const handleInput = (e: FormEvent<HTMLDivElement>) => {
    const input = e.target as HTMLInputElement;
    if (!/search|खोज/i.test(input.placeholder || '')) return;
    const q = input.value.trim().toLowerCase();
    const root = e.currentTarget;
    const candidates = Array.from(root.querySelectorAll('div[class*="bg-card"][class*="rounded"]')) as HTMLElement[];
    const leaf = candidates.filter((c) =>
      !c.querySelector('input') && !c.className.includes('absolute bottom-0') &&
      !candidates.some((o) => o !== c && c.contains(o)));
    leaf.forEach((c) => {
      c.style.display = !q || c.innerText.toLowerCase().includes(q) ? '' : 'none';
    });
  };
  const handleChange = (e: FormEvent<HTMLDivElement>) => {
    const el = e.target as HTMLSelectElement;
    if (el.tagName === 'SELECT') toast(`Selected: ${el.value}`);
  };
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Profile Header — clinical green, rounded bottom edges (phone) */}
    <div className="bg-gradient-to-br from-teal-700 via-emerald-700 to-teal-800 text-white px-5 pt-5 pb-7 rounded-b-[28px] shadow-md">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-lg font-heading font-bold text-white">My Profile</h1>
        <button data-uxm-link="Patient Mobile Login Options" aria-label="Sign Out" className="shrink-0 text-xs font-bold text-teal-900 bg-white rounded-full px-3.5 py-2 min-h-10 hover:bg-teal-50 flex items-center gap-1.5 cursor-pointer shadow-sm">
          <Icon icon="lucide:log-out" className="text-sm" />
          <span>Sign Out</span>
        </button>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full border-[3px] border-white/80 bg-white/15 flex items-center justify-center relative shadow-md shrink-0">
          <span className="text-xl font-bold text-white">{initials}</span>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-300 rounded-full border-2 border-teal-800"></span>
        </div>
        <div className="space-y-1 min-w-0">
          <h2 className="text-lg font-heading font-bold text-white leading-tight truncate">{profileName}</h2>
          <p className="text-xs text-teal-100 font-medium">Patient ID: PAT-9041</p>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="bg-white/20 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">Blood Type: {bloodGroup}</span>
            <span className="bg-white/20 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">Age: {age}</span>
          </div>
        </div>
      </div>
    </div>

    {/* Quick Vital Health Metrics */}
    <div className="px-5 mt-5">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:calendar" className="text-lg text-primary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Next Visit</p>
          <p className="text-sm font-bold text-foreground mt-0.5">Today 2:30 PM</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:scale" className="text-lg text-secondary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Weight</p>
          <p className="text-sm font-bold text-foreground mt-0.5">78 kg</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:ruler" className="text-lg text-tertiary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Height</p>
          <p className="text-sm font-bold text-foreground mt-0.5">182 cm</p>
        </div>
      </div>
    </div>

    {/* Insurance Details Card */}
    <div className="px-5 mt-5">
      <div className="bg-gradient-to-br from-primary to-primary-text text-primary-foreground p-4 rounded-xl shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-24 h-24 bg-card/10 rounded-full translate-x-6 translate-y-6"></div>
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-primary-foreground/80">Primary Medical Insurance</p>
            <h3 className="text-sm font-heading font-bold text-white mt-0.5">Blue Shield Premium</h3>
          </div>
          <Icon icon="lucide:shield-check" className="text-2xl text-white/90" />
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[9px] text-primary-foreground/75 font-mono">POLICY NUMBER</p>
            <p className="text-xs font-bold text-white tracking-wider">#BSP-9841-28</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] text-primary-foreground/75 font-mono">CO-PAY STATUS</p>
            <p className="text-xs font-bold text-white">100% Covered</p>
          </div>
        </div>
      </div>
    </div>

    {saved?.emergencyName && (
      <div className="px-5 mt-5">
        <div className="bg-card border border-border rounded-xl p-3.5 shadow-sm flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
            <Icon icon="lucide:phone" className="text-base" />
          </div>
          <div>
            <p className="text-xs font-bold text-foreground">Emergency Contact</p>
            <p className="text-[10px] text-muted-foreground">{saved.emergencyName}{saved.emergencyPhone ? ` • ${saved.emergencyPhone}` : ''}</p>
          </div>
        </div>
      </div>
    )}

    {/* Account, Clinical & App Settings List */}
    <div className="px-5 mt-6 space-y-5">
      {/* Section 1: Clinical Documents */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Clinical Records</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm">
          {/* Item 1 */}
          <div data-nav="reports" className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:file-text" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Lab Test Results</p>
                <p className="text-[10px] text-muted-foreground">Cardiology Panel • Completed Oct 10</p>
              </div>
            </div>
            <Icon icon="lucide:download" className="text-sm text-muted-foreground hover:text-primary" />
          </div>
          {/* Item 2 */}
          <div data-nav="vaccination" role="button" aria-label="Vaccination Record" className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:shield" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Vaccination Record</p>
                <p className="text-[10px] text-muted-foreground">3 Registered Doses • Verified</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>
        </div>
      </div>

      <button type="button" data-nav="scans" aria-label="X-Ray and Scan Reports"
        className="w-full text-left bg-card border border-border rounded-xl p-3.5 flex items-center justify-between shadow-sm hover:bg-muted/10 transition-colors cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center"><Icon icon="lucide:scan" className="text-base" /></div>
          <div><p className="text-xs font-bold text-foreground">X-Ray &amp; Scan Reports</p>
          <p className="text-[10px] text-muted-foreground">Chest X-Ray • Pending review</p></div>
        </div>
        <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
      </button>
      <button type="button" data-nav="reports" aria-label="Reports and Lab Test Results"
        className="w-full text-left bg-card border border-border rounded-xl p-3.5 flex items-center justify-between shadow-sm hover:bg-muted/10 transition-colors cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Icon icon="lucide:flask-conical" className="text-base" /></div>
          <div><p className="text-xs font-bold text-foreground">Reports &amp; Lab Test Results</p>
          <p className="text-[10px] text-muted-foreground">View, download and upload validating documents</p></div>
        </div>
        <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
      </button>
      <DigiLockerImport toast={toast} onImport={(n)=>toast(n+" — Verified, source DigiLocker")} />
      {/* Section 1.5: Allergies & Medical History — buttons only, details in popups */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Allergies &amp; Medical History</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          <button type="button" data-guide="profile-allergies" aria-label="View Active Allergies"
            onClick={(e) => { e.stopPropagation(); onNavigate('allergies'); }}
            className="w-full text-left p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center">
                <Icon icon="lucide:circle-alert" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Active Allergies</p>
                <p className="text-[10px] text-muted-foreground">Tap to view and manage</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>
          <button type="button" data-guide="profile-history" aria-label="View Medical History"
            onClick={(e) => { e.stopPropagation(); onNavigate('history'); }}
            className="w-full text-left p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:activity" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Medical History</p>
                <p className="text-[10px] text-muted-foreground">Tap to view and manage</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Section 2: Unified App Settings & Preferences Link */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Account Settings</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          
          {/* App Settings Link */}
          <button data-uxm-link="Patient Mobile Settings" className="w-full text-left p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:settings" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Settings &amp; Preferences</p>
                <p className="text-[10px] text-muted-foreground">Notifications, biometrics, language, DPDP settings</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>
          <button data-nav="query" className="w-full text-left p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:message-circle" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Raise Query with Staff</p>
                <p className="text-[10px] text-muted-foreground">Message the clinic support team</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>

        </div>
      </div>
    </div>

    {/* DPDP Compliance Notice */}
    <div className="p-5">
      <AppUpdateDev toast={toast} />
      <div className="bg-muted/40 border border-border rounded-xl p-4 flex gap-3 items-start">
        <Icon icon="lucide:shield" className="text-tertiary text-lg shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground">Secure DPDP Environment</h4>
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">
            Your personal health information (PHI) is encrypted and guarded under India's DPDP Act. CareFlow never shares your clinical history.
          </p>
        </div>
      </div>
    </div>
  </div>

  </div>

  {(allergyPopup || historyPopup) && (() => {
    const kind = allergyPopup ? 'allergies' as const : 'history' as const;
    const entries = allergyPopup ? allergies : history;
    const close = () => { setAllergyPopup(false); setHistoryPopup(false); setManage(null); setRemoving(null); };
    return (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-end justify-center p-2 box-border overflow-x-hidden"
      onClick={(e) => { e.stopPropagation(); close(); }}>
      <div role="dialog" aria-modal="true" aria-label={allergyPopup ? 'Active Allergies' : 'Medical History'}
        className="relative w-full max-w-[min(430px,calc(100vw-16px))] box-border h-[92dvh] bg-card border border-border rounded-3xl shadow-lg flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-4 sm:px-5 pt-5 pb-3 border-b border-border">
          <Icon icon={allergyPopup ? 'lucide:circle-alert' : 'lucide:activity'} className={allergyPopup ? 'text-destructive text-xl' : 'text-secondary text-xl'} />
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-heading font-bold text-foreground">{allergyPopup ? 'Active Allergies' : 'Medical History'}</h4>
            <p className="text-[11px] text-muted-foreground">Entries are never removed instantly. Changes need a validating document and staff verification.</p>
          </div>
          <button onClick={() => { setManage(manage === kind ? null : kind); setRemoving(null); }}
            className="text-xs font-bold border border-border rounded-full px-3.5 py-2 cursor-pointer hover:bg-muted transition-colors shrink-0">
            {manage === kind ? 'Done' : 'Manage'}
          </button>
          <button aria-label="Close" onClick={close}
            className="w-9 h-9 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent transition-colors shrink-0">
            <Icon icon="lucide:x" className="text-base" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 sm:px-5 py-4 box-border">
          <ul className="space-y-3">
            {entries.map(e => (
              <li key={e.name} className="border border-border rounded-2xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-foreground">{e.name}
                      {e.severity && <span className={`${e.cls} text-[10px] font-bold px-2 py-0.5 rounded-full ml-2`}>{e.severity}</span>}
                    </p>
                    {e.detail && <p className="text-xs text-muted-foreground mt-0.5">{e.detail}</p>}
                    <p className="text-[11px] mt-1.5 font-semibold">{statusLabel(e)}{e.docName ? ` \u2022 ${e.docName}` : ''}</p>
                    <p className="text-[11px] text-muted-foreground">{e.audit}</p>
                  </div>
                  {manage === kind && e.status !== 'removal-pending' && (
                    <button onClick={() => { setRemoving(removing === e.name ? null : e.name); setRemoveReason(''); setRemoveDoc(''); }}
                      className="text-[11px] font-bold text-destructive border border-border rounded-full px-3 py-1.5 cursor-pointer hover:bg-destructive/10 shrink-0">
                      Request removal
                    </button>
                  )}
                </div>
                {manage === kind && removing === e.name && (
                  <div className="mt-3 bg-destructive/5 border border-destructive/20 rounded-xl p-3.5 space-y-2.5">
                    <p className="text-xs font-bold text-destructive">Remove {e.name} from your record?</p>
                    <p className="text-[11px] text-muted-foreground">This stays visible to your care team until staff verify your document. It is not deleted now.</p>
                    <input value={removeReason} onChange={(ev) => setRemoveReason(ev.target.value)}
                      placeholder="Reason (e.g. retested, no longer allergic)" aria-label="Reason for removal"
                      className="w-full bg-card border border-border rounded-xl px-3 py-2.5 text-xs outline-none focus:border-primary" />
                    <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer border border-dashed border-border rounded-xl px-3 py-2.5 bg-card">
                      <Icon icon="lucide:file-up" className="text-base shrink-0" />
                      <span className="truncate">{removeDoc || 'Attach validating document (report, prescription)'}</span>
                      <input type="file" accept=".pdf,image/*" className="hidden" aria-label="Validating document"
                        onChange={(ev) => setRemoveDoc(ev.target.files?.[0]?.name || '')} />
                    </label>
                    <div className="flex gap-2">
                      <button onClick={() => requestRemoval(kind, e.name)}
                        className="bg-destructive text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer">Submit removal request</button>
                      <button onClick={() => setRemoving(null)}
                        className="border border-border text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer">Cancel</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
            {entries.length === 0 && <li className="text-xs text-muted-foreground">No entries recorded</li>}
          </ul>
          {manage === kind && (
            <div className="mt-5 border border-border rounded-2xl p-4 space-y-2.5">
              <p className="text-xs font-bold">Add {allergyPopup ? 'allergy' : 'condition'}</p>
              <div className="flex flex-wrap gap-2">
                {allergyPopup ? (<>
                  <input value={newAllergy} onChange={(ev) => setNewAllergy(ev.target.value)} placeholder="Add allergy (e.g. Dust)" aria-label="New allergy"
                    className="flex-1 min-w-0 basis-[140px] bg-muted border border-border rounded-xl px-3 py-2.5 text-xs outline-none focus:border-primary" />
                  <select value={newSeverity} onChange={(ev) => setNewSeverity(ev.target.value)} aria-label="Severity"
                    className="bg-muted border border-border rounded-xl px-2 py-2.5 text-xs font-semibold outline-none cursor-pointer">
                    <option>Mild</option><option>Moderate</option><option>Severe</option>
                  </select>
                </>) : (<>
                  <input value={newCondition} onChange={(ev) => setNewCondition(ev.target.value)} placeholder="Add condition" aria-label="New condition"
                    className="flex-1 min-w-0 basis-[140px] bg-muted border border-border rounded-xl px-3 py-2.5 text-xs outline-none focus:border-primary" />
                  <input value={newDetail} onChange={(ev) => setNewDetail(ev.target.value)} placeholder="Detail (e.g. 2024)" aria-label="Condition detail"
                    className="flex-1 min-w-0 basis-[110px] bg-muted border border-border rounded-xl px-3 py-2.5 text-xs outline-none focus:border-primary" />
                </>)}
              </div>
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer border border-dashed border-border rounded-xl px-3 py-2.5">
                <Icon icon="lucide:file-up" className="text-base shrink-0" />
                <span className="truncate">{(allergyPopup ? allergyDoc : conditionDoc) || 'Attach validating document (optional, report / prescription)'}</span>
                <input type="file" accept=".pdf,image/*" className="hidden" aria-label="Validating document for new entry"
                  onChange={(ev) => (allergyPopup ? setAllergyDoc : setConditionDoc)(ev.target.files?.[0]?.name || '')} />
              </label>
              <button onClick={allergyPopup ? addAllergy : addCondition}
                className="bg-primary text-primary-foreground text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer hover:opacity-90">Add entry</button>
              <p className="text-[11px] text-muted-foreground">Without a document the entry shows as pending validating document.</p>
            </div>
          )}
        </div>
      </div>
    </div>);
  })()}
    </div>
  );
}
