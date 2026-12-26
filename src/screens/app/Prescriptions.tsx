import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';
import { activeOrderTicket, loadQueries, newRefillQuery, saveQueries, setPendingOpenQuery } from '../../utils/queryStore';

// Converted faithfully from the supplied sample UI (10.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Prescriptions({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
    'Patient Mobile Profile': 'profile',
    'Patient Mobile Settings': 'settings',
    'Patient Mobile Prescription History': 'prescriptions',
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
    if (/Order Refill|रिफ़िल ऑर्डर करें/.test(text)) {
      const d = btn.dataset;
      const rx = { id: d.rxId || 'RX-UNKNOWN', name: d.rxName || 'Prescription', dose: d.rxDose || '', doctor: d.rxDoctor || '', issued: d.rxIssued || '', refills: d.rxRefills || '' };
      const queries = loadQueries();
      const active = activeOrderTicket(queries);
      if (active) { setPendingOpenQuery(active.id); toast(`Active order ticket ${active.id} already exists — view it instead of duplicating`); onNavigate('medicine'); return; }
      const ticket = newRefillQuery(rx, queries);
      saveQueries([ticket, ...queries]);
      setPendingOpenQuery(ticket.id);
      toast(`Refill request sent in chat · ${rx.id}`);
      onNavigate('medicine');
      return;
    }
    if (/Sign in with WhatsApp OTP|WhatsApp OTP से साइन इन करें/.test(text)) { onNavigate('otp'); return; }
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
<div className="min-h-screen w-full bg-background flex flex-col relative">
  {/* Top Navigation Header */}
  <div className="bg-background/95 backdrop-blur border-b border-border px-4 py-3 flex items-center justify-between">
    <button data-uxm-link="Patient Mobile Home Dashboard" className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center text-foreground transition-colors" aria-label="Back">
      <Icon icon="lucide:arrow-left" className="text-lg" />
    </button>
    <h1 className="text-sm font-bold text-foreground tracking-tight">Prescription History</h1>
    <div className="w-8"></div> {/* Spacer to center title */}
  </div>

  {/* Search & Filter Area */}
  <div className="px-4 mt-4 space-y-3">
    {/* Search Bar */}
    <div className="relative">
      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
        <Icon icon="lucide:search" className="text-base" />
      </span>
      <input type="text" placeholder="Search prescriptions, doctors..." className="w-full bg-card border border-border rounded-lg py-2 pl-9 pr-4 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary shadow-sm" />
    </div>

    {/* Tab Filter */}
    <div className="bg-muted p-1 rounded-lg flex">
      <button className="flex-1 text-center py-1.5 text-xs font-bold rounded-md bg-card text-foreground shadow-sm">Active</button>
      <button className="flex-1 text-center py-1.5 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground">Past &amp; Expired</button>
    </div>
  </div>

  {/* Prescription List */}
  <div className="px-4 mt-4 space-y-3 flex-1 overflow-y-auto pb-24">
    {/* Active Prescription 1 */}
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-bold text-foreground">Methotrexate 15mg</h3>
          <p className="text-[10px] font-bold text-primary mt-0.5">Prescription ID: RX-2024-1042</p>
          <p className="text-xs text-muted-foreground mt-0.5">DMARD • Oral Tablet</p>
        </div>
        <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">Active</span>
      </div>
      
      <div className="mt-3 space-y-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:clock" className="text-xs text-secondary" />
          <span>1 tablet once weekly, with folic acid as advised</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:user" className="text-xs text-muted-foreground" />
          <span>Prescribed by <strong className="text-foreground font-medium">Dr. Sarah Jenkins</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:calendar" className="text-xs text-muted-foreground" />
          <span>Issued Oct 12, 2024 • <strong>2 refills left</strong></span>
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
        <button data-rx-id="RX-2024-1042" data-rx-name="Methotrexate 15mg" data-rx-dose="1 tablet once weekly, with folic acid as advised" data-rx-doctor="Dr. Sarah Jenkins" data-rx-issued="Issued Oct 12, 2024" data-rx-refills="2 refills left" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5">
          <Icon icon="lucide:shopping-cart" className="text-sm" />
          Order Refill
        </button>
        <button className="flex-1 border border-border hover:bg-muted/50 text-foreground text-xs font-bold py-2 rounded-lg transition-colors">
          Instructions
        </button>
      </div>
    </div>

    {/* Active Prescription 2 */}
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-bold text-foreground">Calcium + Vitamin D3</h3>
          <p className="text-[10px] font-bold text-primary mt-0.5">Prescription ID: RX-2024-0977</p>
          <p className="text-xs text-muted-foreground mt-0.5">Bone Health • Oral Tablet</p>
        </div>
        <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">Active</span>
      </div>
      
      <div className="mt-3 space-y-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:clock" className="text-xs text-secondary" />
          <span>1 tablet daily after breakfast</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:user" className="text-xs text-muted-foreground" />
          <span>Prescribed by <strong className="text-foreground font-medium">Dr. Alexander Mercer</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:calendar" className="text-xs text-muted-foreground" />
          <span>Issued Sep 05, 2024 • <strong>1 refill left</strong></span>
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
        <button data-rx-id="RX-2024-0977" data-rx-name="Calcium + Vitamin D3" data-rx-dose="1 tablet daily after breakfast" data-rx-doctor="Dr. Alexander Mercer" data-rx-issued="Issued Sep 05, 2024" data-rx-refills="1 refill left" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5">
          <Icon icon="lucide:shopping-cart" className="text-sm" />
          Order Refill
        </button>
        <button className="flex-1 border border-border hover:bg-muted/50 text-foreground text-xs font-bold py-2 rounded-lg transition-colors">
          Instructions
        </button>
      </div>
    </div>

    {/* Past Prescription */}
    <div className="bg-card border border-border rounded-xl p-4 shadow-sm opacity-75">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-bold text-foreground">Prednisone 10mg</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Corticosteroid • Oral Tablet</p>
        </div>
        <span className="bg-muted text-muted-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">Expired</span>
      </div>
      
      <div className="mt-3 space-y-1.5 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:clock" className="text-xs text-muted-foreground" />
          <span>2 tablets daily with food for 5 days, then taper as advised</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:user" className="text-xs text-muted-foreground" />
          <span>Prescribed by <strong className="text-foreground font-medium">Dr. Sarah Jenkins</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:calendar" className="text-xs text-muted-foreground" />
          <span>Issued Jun 15, 2024 • <strong>0 refills left</strong></span>
        </div>
      </div>
      
      <div className="mt-4">
        <button className="w-full border border-border bg-muted/30 text-muted-foreground text-xs font-bold py-2 rounded-lg cursor-not-allowed flex items-center justify-center gap-1.5" disabled>
          <Icon icon="lucide:lock" className="text-sm" />
          Refill Expired
        </button>
      </div>
    </div>
  </div>

  </div>
    </div>
  );
}
