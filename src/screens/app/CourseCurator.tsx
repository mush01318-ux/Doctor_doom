import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';

// Converted faithfully from the supplied sample UI (4-35495d58.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function CourseCurator({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
    if (/Live Lecture|Useful Tools/.test(text)) { toast(`${text} opened`); return; }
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
  {/* Scrollable Content */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Screen Header */}
    <div className="bg-card px-5 py-4 border-b border-border flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button data-uxm-link="Patient Mobile Home Dashboard" className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-primary transition-colors cursor-pointer" aria-label="Back">
          <Icon icon="lucide:arrow-left" className="text-lg" />
        </button>
        <div>
          <h1 className="text-base font-heading font-bold text-foreground">Course Curator</h1>
          <p className="text-[11px] text-muted-foreground">Smart Medication Reminders</p>
        </div>
      </div>
      <span className="bg-primary/10 text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
        3 Active Courses
      </span>
    </div>

    {/* Interactive Calendar Row */}
    <div className="bg-card px-5 py-3 border-b border-border">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold text-foreground">Today, Oct 12</span>
        <button className="text-primary text-[11px] font-bold hover:underline flex items-center gap-0.5 cursor-pointer">
          <span>Weekly View</span>
          <Icon icon="lucide:chevron-right" className="text-[10px]" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1.5 text-center">
        {/* Mon */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">M</p>
          <p className="text-xs font-bold text-foreground mt-0.5">11</p>
        </div>
        {/* Tue (Active Today) */}
        <div className="py-2 rounded-lg bg-primary text-primary-foreground shadow-sm transition-all cursor-pointer">
          <p className="text-[10px] opacity-80 font-semibold">T</p>
          <p className="text-xs font-bold mt-0.5">12</p>
        </div>
        {/* Wed */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">W</p>
          <p className="text-xs font-bold text-foreground mt-0.5">13</p>
        </div>
        {/* Thu */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">T</p>
          <p className="text-xs font-bold text-foreground mt-0.5">14</p>
        </div>
        {/* Fri */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">F</p>
          <p className="text-xs font-bold text-foreground mt-0.5">15</p>
        </div>
        {/* Sat */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">S</p>
          <p className="text-xs font-bold text-foreground mt-0.5">16</p>
        </div>
        {/* Sun */}
        <div className="py-2 rounded-lg bg-muted/40 hover:bg-muted transition-all cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-semibold">S</p>
          <p className="text-xs font-bold text-foreground mt-0.5">17</p>
        </div>
      </div>
    </div>

    {/* Hero Illustration Panel */}
    <div className="mx-5 mt-5 bg-gradient-to-br from-accent to-background p-4 rounded-xl border border-primary/10 flex items-center gap-4">
      <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-card/80 p-1 border border-border">
        <img src="https://uxmagic.blob.core.windows.net/public/agent-images/course-curator-header-1797832946169-0pm3ee03d5lp.png" alt="Smart Course Curator reminder illustration" className="w-full h-full object-contain" width="1024" height="1024" />
      </div>
      <div className="flex-1">
        <h3 className="text-xs font-bold text-foreground leading-tight">Medication Adherence</h3>
        <p className="text-[11px] text-foreground mt-0.5 leading-relaxed">
          Your current adherence rate is <span className="text-foreground font-bold">94%</span> this week. Keep up the great work!
        </p>
        {/* Simple progress bar */}
        <div className="w-full bg-muted h-1.5 rounded-full mt-2 overflow-hidden">
          <div className="bg-tertiary h-full w-[94%] rounded-full"></div>
        </div>
      </div>
    </div>

    {/* Today's Schedule */}
    <div className="px-5 mt-6">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Today's Reminders</h3>
        <span className="text-[10px] text-muted-foreground font-semibold">3 Reminders Set</span>
      </div>

      {/* Course List */}
      <div className="space-y-3">
        {/* Morning Course (Taken) */}
        <div className="bg-card border border-border rounded-xl p-3.5 shadow-sm relative overflow-hidden flex items-start justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-tertiary"></div>
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0">
              <Icon icon="lucide:check" className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-foreground">Amoxicillin 500mg</span>
                <span className="bg-tertiary/10 text-tertiary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Taken</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">1 Capsule • Take 1 hour after breakfast</p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground font-medium">
                <span className="flex items-center gap-1">
                  <Icon icon="lucide:clock" className="text-xs" />
                  08:00 AM
                </span>
                <span className="flex items-center gap-1 text-tertiary-text">
                  <Icon icon="lucide:circle-check" className="text-xs" />
                  Logged at 08:12 AM
                </span>
              </div>
            </div>
          </div>
          <button className="text-muted-foreground hover:text-foreground p-1 cursor-pointer" aria-label="Edit reminder">
            <Icon icon="lucide:pencil" className="text-sm" />
          </button>
        </div>

        {/* Afternoon Course (Pending) */}
        <div className="bg-card border border-primary/20 rounded-xl p-3.5 shadow-sm relative overflow-hidden flex flex-col gap-3">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Icon icon="lucide:clock" className="text-lg animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-foreground">Albuterol Inhaler</span>
                  <span className="bg-accent text-accent-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Due Now</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">2 Puffs • Every 4-6 hours as needed</p>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground font-medium">
                  <span className="flex items-center gap-1 text-primary-text font-bold">
                    <Icon icon="lucide:clock" className="text-xs" />
                    02:00 PM
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon icon="lucide:info" className="text-xs" />
                    Next: 06:00 PM
                  </span>
                </div>
              </div>
            </div>
            <button className="text-muted-foreground hover:text-foreground p-1 cursor-pointer" aria-label="Edit reminder">
              <Icon icon="lucide:pencil" className="text-sm" />
            </button>
          </div>
          {/* Action Buttons for Due Medication */}
          <div className="flex gap-2 border-t border-border pt-3 mt-1">
            <button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer">
              <Icon icon="lucide:circle-check" className="text-sm" />
              <span>Mark as Taken</span>
            </button>
            <button className="bg-muted hover:bg-accent text-foreground text-xs font-semibold py-2 px-4 rounded-lg flex items-center justify-center gap-1 transition-all cursor-pointer">
              <Icon icon="lucide:clock" className="text-sm" />
              <span>Snooze 15m</span>
            </button>
          </div>
        </div>

        {/* Evening Course (Upcoming) */}
        <div className="bg-card border border-border rounded-xl p-3.5 shadow-sm relative overflow-hidden flex items-start justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-muted-foreground/30"></div>
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-muted text-muted-foreground flex items-center justify-center shrink-0">
              <Icon icon="lucide:moon" className="text-lg" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-foreground">Prednisone 10mg</span>
                <span className="bg-muted text-muted-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Upcoming</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">1 Tablet • Take with dinner or milk</p>
              <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground font-medium">
                <span className="flex items-center gap-1">
                  <Icon icon="lucide:clock" className="text-xs" />
                  09:00 PM
                </span>
              </div>
            </div>
          </div>
          <button className="text-muted-foreground hover:text-foreground p-1 cursor-pointer" aria-label="Edit reminder">
            <Icon icon="lucide:pencil" className="text-sm" />
          </button>
        </div>
      </div>
    </div>

    {/* Quick Reminder Settings Toggle */}
    <div className="px-5 mt-6">
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <h3 className="text-xs font-bold text-foreground flex items-center gap-1.5 mb-3">
          <Icon icon="lucide:bell" className="text-primary text-sm" />
          Reminder Preferences
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-foreground">Push Notifications</p>
              <p className="text-[10px] text-muted-foreground">Receive instant screen alerts</p>
            </div>
            <div className="w-9 h-5 bg-primary rounded-full relative p-0.5 cursor-pointer transition-colors">
              <div className="w-4 h-4 bg-primary-foreground rounded-full absolute right-0.5 shadow-sm"></div>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border/50 pt-3">
            <div>
              <p className="text-xs font-semibold text-foreground">Refill Alerts</p>
              <p className="text-[10px] text-muted-foreground">Remind when course has &lt; 3 days left</p>
            </div>
            <div className="w-9 h-5 bg-primary rounded-full relative p-0.5 cursor-pointer transition-colors">
              <div className="w-4 h-4 bg-primary-foreground rounded-full absolute right-0.5 shadow-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Add New Course CTA */}
    <div className="px-5 mt-6">
      <button className="w-full bg-foreground hover:bg-foreground/90 text-background text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer">
        <Icon icon="lucide:plus" className="text-sm" />
        <span>Add New Medication Course</span>
      </button>
    </div>
  </div>

  </div>
    </div>
  );
}
