import { useState } from 'react';
import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';

// Converted faithfully from the supplied sample UI (8-76df34fe.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Profile({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [allergies, setAllergies] = useState<{ name: string; severity: string; cls: string }[]>([
    { name: 'Penicillin', severity: 'Severe', cls: 'bg-destructive/10 text-destructive-foreground' },
    { name: 'Peanuts', severity: 'Moderate', cls: 'bg-orange-500/10 text-orange-600' },
    { name: 'Sulfa Drugs', severity: 'Mild', cls: 'bg-yellow-500/10 text-yellow-600' },
  ]);
  const [allergyPopup, setAllergyPopup] = useState(false);
  const [newAllergy, setNewAllergy] = useState('');
  const [newSeverity, setNewSeverity] = useState('Mild');
  const addAllergy = () => {
    const name = newAllergy.trim();
    if (!name) { toast('Enter an allergy name'); return; }
    if (allergies.some(a => a.name.toLowerCase() === name.toLowerCase())) { toast('Allergy already listed'); return; }
    const cls = newSeverity === 'Severe' ? 'bg-destructive/10 text-destructive-foreground'
      : newSeverity === 'Moderate' ? 'bg-orange-500/10 text-orange-600' : 'bg-yellow-500/10 text-yellow-600';
    setAllergies([...allergies, { name, severity: newSeverity, cls }]);
    setNewAllergy('');
    toast(`${name} added to Active Allergies`);
  };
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
      if (/Confirm Appointment/.test(text)) {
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
        if (/^(English|हिन्दी)$/.test(pillText)) { toast('App Language: English (demo)'); return; }
        selectInGroup(pill);
        toast(pillText.split('\n')[0].slice(0, 60) || 'Selected');
        return;
      }
      // Non-cursor rows with a chevron (e.g. Data Sharing & HIPAA)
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
    if (/Order Medicine/.test(text)) { onNavigate('medicine'); return; }
    if (/Order Refill/.test(text)) { toast('Refill added to your orders'); onNavigate('orders'); return; }
    if (/Sign in with Email/.test(text)) { onNavigate('otp'); return; }
    if (/Face ID|Biometric/.test(text)) { toast('Biometric sign-in (demo)'); onNavigate('home'); return; }
    if (/Continue as Guest/.test(text)) { toast('Continuing as guest'); onNavigate('home'); return; }
    if (/Sign Out/.test(text)) { toast('Signed out'); onNavigate('login'); return; }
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
    if (/Mark as Taken/.test(text)) { btn.innerText = 'Taken ✓'; toast('Marked as taken'); return; }
    if (/Taken/.test(text)) { toast('Already marked as taken'); return; }
    if (/Snooze/.test(text)) { toast('Reminder snoozed for 15 minutes'); return; }
    if (/Add New Medication Course/.test(text)) { toast('Add medication course opened'); return; }
    if (/Weekly View/.test(text)) { toast('Weekly view'); return; }
    if (/Cancel Visit/.test(text)) { btn.innerText = 'Cancelled'; toast('Visit cancelled'); return; }
    if (/Cancelled/.test(text)) { toast('Visit already cancelled'); return; }
    if (/View Summary|View Details/.test(text)) { toast('Summary opened'); return; }
    if (/Track Live|Live Map Track/.test(text)) { toast('Live tracking opened'); return; }
    if (/Call Courier/.test(text)) { toast('Calling courier…'); return; }
    if (/^Reorder$/.test(text)) { btn.innerText = 'Added ✓'; toast('Items added to a new order'); return; }
    if (/Read Full/.test(text)) { toast('Article opened'); return; }
    if (/Live Lecture|Useful Tools/.test(text)) { toast(`${text} opened`); return; }
    if (/Daily Activity/.test(text)) { onNavigate('digest'); return; }
    if (/Instructions/.test(text)) {
      const card = btn.closest('div[class*="rounded-xl"]');
      const name = card?.querySelector('h3')?.innerText || 'Prescription';
      toast(`${name}: follow the dosage on the label`);
      return;
    }
    if (/^(Active|Past & Expired)$/.test(text)) {
      selectInGroup(btn);
      const cards = Array.from(root.querySelectorAll('h3')).map((h) => h.closest('div[class*="rounded-xl"]') as HTMLElement | null).filter(Boolean) as HTMLElement[];
      cards.forEach((c) => {
        const expired = /Expired/.test(c.innerText);
        c.style.display = (text === 'Active' ? !expired : expired) ? '' : 'none';
      });
      toast(text === 'Active' ? 'Showing active prescriptions' : 'Showing past & expired prescriptions');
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
    if (!/search/i.test(input.placeholder || '')) return;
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
    {/* Profile Header */}
    <div className="bg-card px-5 pt-4 pb-6 border-b border-border shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-heading font-bold text-foreground">My Profile</h1>
        <button data-uxm-link="Patient Mobile Login Options" className="text-xs font-bold text-destructive hover:underline flex items-center gap-1">
          <Icon icon="lucide:log-out" className="text-sm" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Patient Identity Card */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full border-2 border-primary bg-accent flex items-center justify-center relative shadow-md">
          <span className="text-xl font-bold text-accent-foreground">AC</span>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-tertiary rounded-full border-2 border-card"></span>
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-heading font-bold text-foreground">Alex Carter</h2>
          <p className="text-xs text-muted-foreground font-medium">Patient ID: PAT-9041</p>
          <div className="flex items-center gap-2">
            <span className="bg-primary/10 text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Blood Type: O-Positive</span>
            <span className="bg-secondary/10 text-secondary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Age: 34</span>
          </div>
        </div>
      </div>
    </div>

    {/* Quick Vital Health Metrics */}
    <div className="px-5 mt-5">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:activity" className="text-lg text-primary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Heart Rate</p>
          <p className="text-sm font-bold text-foreground mt-0.5">72 bpm</p>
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

    {/* Account, Clinical & App Settings List */}
    <div className="px-5 mt-6 space-y-5">
      {/* Section 1: Clinical Documents */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Clinical Records</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm">
          {/* Item 1 */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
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
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:shield" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Vaccine Passport</p>
                <p className="text-[10px] text-muted-foreground">3 Registered Doses • Verified</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Section 1.5: Allergies & Medical History */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Allergies &amp; Medical History</h3>
        <div className="bg-card border border-border rounded-xl p-4 space-y-4 shadow-sm">
          {/* Allergies List — tap to open popup */}
          <div className="cursor-pointer" role="button" aria-label="View Active Allergies"
            onClick={(e) => { e.stopPropagation(); setAllergyPopup(true); }}>
            <div className="flex items-center gap-2 mb-2">
              <Icon icon="lucide:circle-alert" className="text-destructive text-sm" />
              <h4 className="text-xs font-bold text-foreground">Active Allergies</h4>
              <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground ml-auto" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {allergies.map(a => (
                <span key={a.name} className={`${a.cls} text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1`}>
                  {a.name} <span className="text-[8px] opacity-75">({a.severity})</span>
                </span>
              ))}
              {allergies.length === 0 && <span className="text-[10px] text-muted-foreground">No active allergies</span>}
            </div>
          </div>
          
          <hr className="border-border" />

          {/* Medical History */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Icon icon="lucide:activity" className="text-secondary text-sm" />
              <h4 className="text-xs font-bold text-foreground">Diagnosed Conditions</h4>
            </div>
            <ul className="space-y-2">
              <li className="flex justify-between items-center text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span className="font-medium text-foreground">Asthma</span>
                </div>
                <span className="text-muted-foreground">Diagnosed 2018</span>
              </li>
              <li className="flex justify-between items-center text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span className="font-medium text-foreground">Hypertension</span>
                </div>
                <span className="text-muted-foreground">Controlled • Active</span>
              </li>
              <li className="flex justify-between items-center text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                  <span className="font-medium text-foreground">Appendectomy</span>
                </div>
                <span className="text-muted-foreground">Surgical • 2015</span>
              </li>
            </ul>
          </div>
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
                <p className="text-[10px] text-muted-foreground">Notifications, biometrics, language, HIPAA settings</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>

        </div>
      </div>
    </div>

    {/* HIPAA Compliance Notice */}
    <div className="p-5">
      <div className="bg-muted/40 border border-border rounded-xl p-4 flex gap-3 items-start">
        <Icon icon="lucide:shield" className="text-tertiary text-lg shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground">Secure HIPAA Environment</h4>
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">
            Your personal health information (PHI) is encrypted and guarded under strict HIPAA guidelines. CareFlow never shares your clinical history.
          </p>
        </div>
      </div>
    </div>
  </div>

  </div>

  {allergyPopup && (
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-5"
      onClick={(e) => { e.stopPropagation(); setAllergyPopup(false); }}>
      <div className="relative w-full max-w-[380px] bg-card border border-border rounded-2xl shadow-lg p-5"
        onClick={(e) => e.stopPropagation()}>
        <button aria-label="Close" onClick={() => setAllergyPopup(false)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent transition-colors">
          <Icon icon="lucide:x" className="text-base" />
        </button>
        <div className="flex items-center gap-2 mb-3 pr-10">
          <Icon icon="lucide:circle-alert" className="text-destructive text-base" />
          <h4 className="text-sm font-heading font-bold text-foreground">Active Allergies</h4>
        </div>
        <ul className="space-y-2 mb-4">
          {allergies.map(a => (
            <li key={a.name} className="flex items-center justify-between gap-2">
              <span className={`${a.cls} text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1`}>
                {a.name} <span className="text-[9px] opacity-75">({a.severity})</span>
              </span>
              <button aria-label={`Remove ${a.name}`}
                onClick={() => { setAllergies(allergies.filter(x => x.name !== a.name)); toast(`${a.name} removed`); }}
                className="w-6 h-6 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-destructive/10 hover:text-destructive transition-colors shrink-0">
                <Icon icon="lucide:x" className="text-xs" />
              </button>
            </li>
          ))}
          {allergies.length === 0 && <li className="text-xs text-muted-foreground">No active allergies</li>}
        </ul>
        <div className="flex gap-2">
          <input value={newAllergy} onChange={(e) => setNewAllergy(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') addAllergy(); }}
            placeholder="Add allergy (e.g. Dust)" aria-label="New allergy"
            className="flex-1 min-w-0 bg-muted border border-border rounded-xl px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary" />
          <select value={newSeverity} onChange={(e) => setNewSeverity(e.target.value)} aria-label="Severity"
            className="bg-muted border border-border rounded-xl px-2 py-2.5 text-xs font-semibold text-foreground outline-none cursor-pointer">
            <option>Mild</option><option>Moderate</option><option>Severe</option>
          </select>
          <button onClick={addAllergy}
            className="bg-primary text-primary-foreground text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer hover:opacity-90 transition-opacity shrink-0">
            Add
          </button>
        </div>
      </div>
    </div>
  )}
    </div>
  );
}
