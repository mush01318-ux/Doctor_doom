import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';
import InitialsAvatar from '../../components/InitialsAvatar';

// Converted faithfully from the supplied sample UI (5-6db6fb52.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Appointments({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
<div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans overflow-x-hidden pb-24">
  {/* CSS-only Interactive Tab Controllers */}
  <input type="radio" id="tab-my-appointments" name="appointment-main-tabs" className="peer/my-appts hidden" defaultChecked />
  <input type="radio" id="tab-book-new" name="appointment-main-tabs" className="peer/book-new hidden" />

  {/* Header */}
  <header className="bg-card px-4 h-[68px] box-border border-b border-border shadow-sm flex items-center justify-between peer-checked/book-new:[&_.appt-my]:hidden [&_.appt-book]:hidden peer-checked/book-new:[&_.appt-book]:block">
    <div className="flex items-center gap-3">
      <div>
        {/* Dynamic Title based on Active Main Tab */}
        <h3 className="appt-my font-heading font-bold text-sm text-foreground block">My Appointments</h3>
        <h3 className="appt-book font-heading font-bold text-sm text-foreground">Book Appointment</h3>
        <p className="appt-my text-[10px] text-muted-foreground block">Track and manage your scheduled clinic visits</p>
        <p className="appt-book text-[10px] text-muted-foreground">Secure clinic reservation in 3 steps</p>
      </div>
    </div>
    </header>

  {/* VIEW 1: MY APPOINTMENTS (PEER-CONTROLLED) */}
  <div className="peer-checked/my-appts:block hidden flex-1 p-4 space-y-4">
    {/* Quick Add "+ New Appointment" CTA */}
    <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground p-4 rounded-xl shadow-md relative overflow-hidden flex items-center justify-between">
      <div className="absolute right-0 bottom-0 w-24 h-24 bg-card/10 rounded-full translate-x-6 translate-y-6"></div>
      <div className="relative z-10 space-y-1">
        <h4 className="font-heading font-bold text-sm text-white">Joint pain or stiffness?</h4>
        <p className="text-[11px] text-white/80">Schedule a consultation with our rheumatologist, orthopaedic surgeon or physiotherapist</p>
      </div>
      <label htmlFor="tab-book-new" data-guide="appt-new" className="relative z-10 bg-card text-primary hover:bg-slate-50 text-xs font-bold py-2 px-3.5 rounded-lg flex items-center gap-1 shadow-sm cursor-pointer transition-all active:scale-95 shrink-0">
        <Icon icon="lucide:plus" className="text-xs" />
        <span>New Appointment</span>
      </label>
    </div>

    {/* Segmented Tab Bar for Sub-views (Upcoming, Completed, Cancelled) */}
    <div className="bg-muted p-1 rounded-lg grid grid-cols-3 text-center text-xs font-semibold relative">
      <input type="radio" id="subtab-upcoming" name="appt-subtabs" className="peer/sub-up hidden" defaultChecked />
      <input type="radio" id="subtab-completed" name="appt-subtabs" className="peer/sub-comp hidden" />
      <input type="radio" id="subtab-cancelled" name="appt-subtabs" className="peer/sub-canc hidden" />

      <label htmlFor="subtab-upcoming" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-up:bg-card peer-checked/sub-up:text-primary peer-checked/sub-up:shadow-sm">
        Upcoming
      </label>
      <label htmlFor="subtab-completed" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-comp:bg-card peer-checked/sub-comp:text-primary peer-checked/sub-comp:shadow-sm">
        Completed
      </label>
      <label htmlFor="subtab-cancelled" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-canc:bg-card peer-checked/sub-canc:text-primary peer-checked/sub-canc:shadow-sm">
        Cancelled
      </label>

      {/* SUB-TAB 1: UPCOMING APPOINTMENTS */}
      <div className="peer-checked/sub-up:block hidden text-left mt-4 col-span-3 space-y-3">
        {/* Card 1 (Confirmed) */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-9041</span>
            <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Confirmed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              SJ
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Rheumatology Clinic • Rheumatologist</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-primary" />
              Today, Oct 12
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-primary" />
              2:30 PM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 border border-border hover:bg-muted text-foreground text-[11px] font-medium rounded-lg transition-all">
              Cancel Visit
            </button>
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary hover:bg-primary/95 text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Reschedule
            </label>
          </div>
        </div>

        {/* Card 2 (Pending) */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-8104</span>
            <span className="bg-amber-500/10 text-amber-600 text-[9px] font-bold px-2 py-0.5 rounded-full">Pending</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              MV
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Marcus Vance</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Orthopaedics Clinic • Orthopaedic Surgeon</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-secondary" />
              Oct 18, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-secondary" />
              10:00 AM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 border border-border hover:bg-muted text-foreground text-[11px] font-medium rounded-lg transition-all">
              Cancel Visit
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB 2: COMPLETED APPOINTMENTS */}
      <div className="peer-checked/sub-comp:block hidden text-left mt-4 col-span-3 space-y-3">
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3 opacity-90">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-7612</span>
            <span className="bg-emerald-500/10 text-emerald-600 text-[9px] font-bold px-2 py-0.5 rounded-full">Completed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              SJ
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Rheumatology Clinic • Arthritis Follow-up</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-muted-foreground" />
              Sep 28, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-muted-foreground" />
              11:15 AM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 bg-muted text-foreground text-[11px] font-medium rounded-lg hover:bg-accent transition-all">
              View Summary
            </button>
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Book Again
            </label>
          </div>
        </div>
      </div>

      {/* SUB-TAB 3: CANCELLED APPOINTMENTS */}
      <div className="peer-checked/sub-canc:block hidden text-left mt-4 col-span-3 space-y-3">
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3 opacity-75">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-6411</span>
            <span className="bg-destructive/10 text-destructive-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Cancelled</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-slate-400">
              MV
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-slate-500">Dr. Marcus Vance</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Physiotherapy Clinic • Knee Rehab Review</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-muted-foreground" />
              Sep 14, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-muted-foreground" />
              03:30 PM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Rebook Appointment
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* VIEW 2: BOOK NEW APPOINTMENT (3-STEP FORM) */}
  <div className="peer-checked/book-new:block hidden flex-1 p-4 space-y-4">
    {/* Step 1: Select Doctor & Specialty */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">1. Select Clinician</h4>
      <div className="bg-card rounded-xl border border-border p-3 flex items-center gap-3.5 shadow-sm">
        <InitialsAvatar name="Sarah Jenkins" className="w-14 h-14 rounded-lg border border-border" textClassName="text-lg" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
            <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Rheumatologist</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">MD, DM (Rheumatology) · 12 Years Experience</p>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-500">
            <Icon icon="lucide:star" className="fill-amber-500" />
            <span className="font-semibold">4.9</span>
            <span className="text-muted-foreground">(240 verified reviews)</span>
          </div>
        </div>
      </div>
    </section>

    {/* Step 2: Select Date & Time Slot */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">2. Choose Date &amp; Time</h4>
      
      {/* Calendar Row */}
      <div className="bg-card rounded-xl border border-border p-3 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-foreground">October 2024</span>
          <div className="flex gap-1">
            <button className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground" aria-label="Previous month">
              <Icon icon="lucide:arrow-left" className="text-xs" />
            </button>
            <button className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground">
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
          </div>
        </div>
        
        {/* Date Pills */}
        <div className="flex justify-between gap-1.5 overflow-x-auto pb-1">
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Mon</span>
            <span className="text-xs font-bold text-foreground mt-0.5">11</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-primary text-primary-foreground text-center flex flex-col items-center border border-transparent shadow-sm">
            <span className="text-[10px] text-foreground/80">Tue</span>
            <span className="text-xs font-bold text-primary-foreground mt-0.5">12</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Wed</span>
            <span className="text-xs font-bold text-foreground mt-0.5">13</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Thu</span>
            <span className="text-xs font-bold text-foreground mt-0.5">14</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Fri</span>
            <span className="text-xs font-bold text-foreground mt-0.5">15</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center opacity-40 cursor-not-allowed">
            <span className="text-[10px] text-muted-foreground">Sat</span>
            <span className="text-xs font-bold text-foreground mt-0.5">16</span>
          </button>
        </div>

        {/* Available Time Slot Pills */}
        <div className="mt-4">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Available Slots (Tomorrow)</p>
          <div className="grid grid-cols-3 gap-2">
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              09:00 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-primary bg-accent text-center text-xs text-accent-foreground font-semibold transition-all">
              10:30 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              11:00 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              02:00 PM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              03:30 PM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all opacity-40 cursor-not-allowed">
              04:00 PM
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* Step 3: Patient Details Form */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">3. Patient Information</h4>
      <div className="bg-card rounded-xl border border-border p-3.5 space-y-3 shadow-sm">
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Patient Full Name</label>
          <input type="text" defaultValue="Alexander Mercer" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Reason for Visit</label>
          <select className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all">
            <option>Routine Joint &amp; Bone Checkup</option>
            <option>Joint Pain / Morning Stiffness Evaluation</option>
            <option>Physiotherapy / Rehab Review</option>
            <option>Follow-up Consultation</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Contact Phone Number</label>
          <input type="tel" defaultValue="+1 (555) 234-5678" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" />
        </div>
      </div>
    </section>

    {/* Confirmation & Notice */}
    <div className="bg-amber-500/5 border border-amber-500/20 p-3 rounded-xl flex items-start gap-2.5">
      <Icon icon="lucide:info" className="text-amber-600 text-lg mt-0.5" />
      <p className="text-[10px] text-amber-800 leading-relaxed">
        <strong>Cancellation Policy:</strong> Rescheduling or cancelling is permitted up to 4 hours before the appointment. Late actions may incur a clinic service fee.
      </p>
    </div>

    {/* Booking Actions Footer (inside the view container) */}
    <div className="pt-4 flex gap-3">
      <label htmlFor="tab-my-appointments" className="flex-1 py-3 bg-muted text-foreground text-xs font-bold rounded-xl hover:bg-accent text-center transition-all cursor-pointer">
        Cancel
      </label>
      <label htmlFor="tab-my-appointments" className="flex-[2] py-3 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 text-center transition-all shadow-md cursor-pointer">
        Confirm Appointment
      </label>
    </div>
  </div>

  {/* End of content */}
  <div aria-hidden="true" className="mx-auto my-6 h-px w-[80vw] max-w-[80%] bg-border/70" />

  </div>
    </div>
  );
}
