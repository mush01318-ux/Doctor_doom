import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';

// Converted faithfully from the supplied sample UI (3-1011b6e8.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Home({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Search (persistent AC header/bell/EN provided by parent shell) */}
    <div className="bg-card px-5 pt-4 pb-5 border-b border-border">
      

      {/* Search Bar */}
      <div className="relative">
        <span className="absolute inset-y-0 left-3.5 flex items-center text-muted-foreground">
          <Icon icon="lucide:search" className="text-lg" />
        </span>
        <input type="text" placeholder="Search doctors, medicines, guides..." className="w-full bg-muted border border-transparent focus:border-primary focus:bg-card rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-foreground placeholder-muted-foreground focus:outline-none transition-all" />
      </div>
    </div>

    {/* Active Banners (Dynamic Feed) */}
    <div className="px-5 mt-5 space-y-4">
      {/* Active Appointment Status Banner */}
      <div className="bg-accent text-accent-foreground p-4 rounded-xl border border-primary/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-full -mr-4 -mt-4"></div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-accent-foreground flex items-center gap-1">
            <Icon icon="lucide:calendar" className="text-xs" />
            Upcoming Appointment
          </span>
          <span className="bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Confirmed</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Stylized Doctor Avatar */}
          <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-xs text-primary shadow-sm">
            SJ
          </div>
          <div>
            <h3 className="text-sm font-heading font-bold text-foreground">Dr. Sarah Jenkins</h3>
            <p className="text-xs text-accent-foreground mt-0.5">Cardiology Clinic • Today, 2:30 PM</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all cursor-pointer">
            <span>View Details</span>
            <Icon icon="lucide:chevron-right" className="text-xs" />
          </button>
          <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card/85 hover:bg-card text-foreground border border-border text-xs font-medium py-1.5 px-3 rounded-lg transition-all cursor-pointer">
            Reschedule
          </button>
        </div>
      </div>

      {/* Active Order Status Banner */}
      <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
            <Icon icon="lucide:truck" className="text-xs" />
            Medicine Order Status
          </span>
          <span className="text-secondary font-semibold text-xs">Out for Delivery</span>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-foreground">Order #CF-8924</h4>
            <p className="text-[11px] text-muted-foreground mt-0.5">3 Prescribed Items • Total $42.50</p>
          </div>
          <button data-uxm-link="Patient Mobile My Orders" className="flex items-center gap-1 bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:bg-secondary/20 transition-all cursor-pointer">
            <Icon icon="lucide:circle-check" className="text-xs" />
            <span>Track Live</span>
          </button>
        </div>
        {/* Simple progress stepper */}
        <div className="mt-3.5 flex items-center justify-between gap-1">
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-muted rounded-full"></div>
        </div>
        <div className="flex justify-between text-[9px] text-muted-foreground mt-1.5 font-medium">
          <span>Placed</span>
          <span>Packed</span>
          <span>Dispatched</span>
          <span className="text-secondary font-bold">On the Way</span>
          <span>Delivered</span>
        </div>
      </div>
    </div>

    {/* Quick Action Tiles Grid */}
    <div className="px-5 mt-6">
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Quick Services</h3>
      <div className="grid grid-cols-3 gap-2.5">
        {/* Book Appointment */}
        <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card hover:bg-accent/30 border border-primary/25 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:calendar-plus" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Book Appointment</span>
        </button>

        {/* My Appointments */}
        <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:calendar" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">My Appointments</span>
        </button>

        {/* Order Medicine */}
        <button data-uxm-link="Patient Mobile Feed Digest" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer" data-uxm-link-frame="6b23ea22f1617fd132f2c4aa">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:pill" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Order Medicine</span>
        </button>

        {/* My Orders */}
        <button data-uxm-link="Patient Mobile My Orders" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:shopping-bag" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">My Orders</span>
        </button>

        {/* Live Lecture */}
        <button data-nav="lecture" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:video" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Live Lecture</span>
        </button>

        {/* My Prescription */}
        <button data-uxm-link="Patient Mobile Prescription History" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:file-text" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Prescriptions</span>
        </button>

        {/* Daily Activity */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:activity" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Daily Activity</span>
        </button>

        {/* Course Curator */}
        <button data-uxm-link="Patient Mobile Course Curator" className="bg-card hover:bg-accent/30 border border-primary/20 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:clock" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Course Curator</span>
        </button>

        {/* Useful Tools */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:wrench" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Useful Tools</span>
        </button>
      </div>
    </div>

    {/* Today's Health Tip Card */}
    <div className="px-5 mt-6">
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1">
            <Icon icon="lucide:zap" className="text-xs" />
            Today's Health Tip
          </span>
          <span className="text-[10px] text-muted-foreground">Updated Daily</span>
        </div>
        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <h4 className="text-xs font-bold text-foreground leading-tight">Stay Hydrated!</h4>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
              Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.
            </p>
            <button className="text-primary text-[10px] font-bold mt-2 flex items-center gap-0.5 hover:underline cursor-pointer">
              <span>Read Full Guide</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
          </div>
          <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-border">
            <img src="https://uxmagic.blob.core.windows.net/public/agent-images/wellness-tip-1797293780814-ph4xsyf8bxo.png" alt="Hydration wellness tip" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>

    {/* Clinical Disclaimer */}
    <div className="px-5 mt-6 mb-4 text-center">
      <div className="bg-muted/50 rounded-lg p-3 border border-border/50">
        <p className="text-[9px] text-muted-foreground leading-relaxed">
          CareFlow Pro is a secure clinical companion. This dashboard is designed for patient engagement. In case of emergency, please dial emergency services immediately.
        </p>
      </div>
    </div>
  </div>

  </div>
    </div>
  );
}
