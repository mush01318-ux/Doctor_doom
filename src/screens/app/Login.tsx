import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';

// Converted faithfully from the supplied sample UI (2-71fe8947.html), own chrome kept.
export default function Login({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
<div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden justify-between p-6">
  {/* Decorative background blobs */}
  <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] rounded-full bg-accent/20 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-[-10%] right-[-10%] w-[250px] h-[250px] rounded-full bg-secondary/10 blur-3xl pointer-events-none"></div>

  {/* Top Status Bar & Back Navigation */}
  <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-2 pt-2 z-10">
    <button data-uxm-link="Patient Mobile Splash Screen" className="flex items-center gap-1 text-foreground hover:text-primary transition-colors py-1">
      <Icon icon="lucide:arrow-left" className="text-base" />
      <span className="font-semibold">Back</span>
    </button>
    <div className="flex items-center gap-1.5">
      <Icon icon="lucide:signal" className="text-sm" />
      <Icon icon="lucide:wifi" className="text-sm" />
      <Icon icon="lucide:battery" className="text-base" />
    </div>
  </div>

  {/* Center Login Options Area */}
  <div className="flex-1 flex flex-col justify-center items-center text-center my-auto px-4 z-10 py-6">
    {/* Brand Logo */}
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md">
        <Icon icon="lucide:activity" className="text-lg text-white" />
      </div>
      <span className="font-heading font-extrabold text-xl tracking-tight text-foreground">CareFlow <span className="text-primary">Pro</span></span>
    </div>

    {/* Security Vector Illustration */}
    <div className="w-48 h-48 mb-6 relative flex items-center justify-center">
      <div className="absolute inset-0 bg-primary/5 rounded-full"></div>
      <img src="https://uxmagic.blob.core.windows.net/public/agent-images/secure-login-vector-1797662639522-ukhx1w1rtrq.png" alt="Secure lock with clinical cross icon" className="w-40 h-40 object-contain z-10" width="1024" height="1024" />
    </div>

    {/* Option Header */}
    <h2 className="text-xl font-heading font-bold text-foreground mb-2 tracking-tight">
      Patient App Access
    </h2>
    <p className="text-xs text-muted-foreground font-sans leading-relaxed max-w-[260px] text-pretty mb-8">
      Sign in securely to view your joint and bone records, schedule specialist appointments, and request prescriptions.
    </p>

    {/* Interactive Login Action Buttons */}
    <div className="w-full flex flex-col gap-3">
      {/* 1. Primary Sign In */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold py-3 px-5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-between text-sm active:scale-[0.98]">
        <div className="flex items-center gap-2.5">
          <Icon icon="lucide:mail" className="text-lg" />
          <span>Sign in with Email</span>
        </div>
        <Icon icon="lucide:arrow-right" className="text-base opacity-80" />
      </button>

      {/* 2. Biometric Sign In Option */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-card hover:bg-muted border border-border text-foreground font-sans font-semibold py-3 px-5 rounded-xl shadow-sm transition-all duration-200 flex items-center justify-between text-sm active:scale-[0.98]">
        <div className="flex items-center gap-2.5">
          <Icon icon="lucide:smartphone" className="text-lg text-primary" />
          <span>Use Face ID / Biometrics</span>
        </div>
        <Icon icon="lucide:zap" className="text-base text-secondary" />
      </button>

      {/* 3. Walk-in Register/Check-in Option */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-muted/50 hover:bg-muted text-muted-foreground font-sans font-medium py-3 px-5 rounded-xl transition-all duration-200 flex items-center justify-between text-xs active:scale-[0.98]">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:user" className="text-base" />
          <span>Continue as Guest / Walk-in</span>
        </div>
        <span className="text-[10px] bg-background text-foreground px-2 py-0.5 rounded-full border border-border font-semibold">Quick Access</span>
      </button>
    </div>
  </div>

  {/* Bottom Staff/Admin Portal Shortcuts */}
  <div className="w-full flex flex-col gap-3 items-center z-10 pb-2">
    <div className="w-full h-[1px] bg-border/60"></div>
    
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Clinical Workspaces</span>
      <div className="flex gap-4">
        <button data-uxm-link="Web Staff Reception Workspace" className="text-xs text-primary hover:underline font-sans font-semibold">
          Web Staff Portal
        </button>
        <span className="text-card-foreground/40 text-xs">|</span>
        <button data-uxm-link="Web Admin KPI Dashboard" className="text-xs text-secondary hover:underline font-sans font-semibold">
          Web Admin Portal
        </button>
      </div>
    </div>
  </div>
</div>
    </div>
  );
}
