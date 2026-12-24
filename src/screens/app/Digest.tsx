import type { FormEvent, MouseEvent } from 'react';
import { Icon } from '@iconify/react';
import { physiotherapyImage, healthyBowlImage } from '../../assets/userImages';
import LikeButton from '../../components/LikeButton';

// Converted faithfully from the supplied sample UI (6-e0de9488.html); persistent header/bottom-nav/status-bar chrome stripped for the parent shell, screen title/controls kept.
export default function Digest({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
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
  <div className="flex-1 overflow-y-auto pb-24 scroll-smooth">
    {/* Feed Header */}
    <div className="bg-card px-5 h-[68px] box-border border-b border-border shadow-sm flex items-center">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-bold text-foreground">Daily Activity</h1>
          <p className="text-xs text-muted-foreground">Your personalized wellness &amp; clinical feed</p>
        </div>
        
      </div>
    </div>

    {/* Daily Activity Section */}
    <div className="px-5 mt-5">
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-heading font-bold text-foreground">Daily Activity</h2>
            <p className="text-[11px] text-muted-foreground">Vitals synced 5 mins ago</p>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Icon icon="lucide:circle-check" className="text-xs" />
            On Track
          </span>
        </div>

        {/* Metric Rings Layout */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
          {/* Left: Big Step Radial SVG */}
          <div className="col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-24 min-[400px]:w-28 h-24 min-[400px]:h-28 flex items-center justify-center">
              {/* SVG Radial Progress */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* Background circle */}
                <path className="text-muted/60" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                {/* Foreground circle */}
                <path className="text-primary transition-all duration-500" strokeWidth="3" strokeDasharray="84, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
              </svg>
              {/* Center Text */}
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-lg font-heading font-extrabold text-foreground">8,420</span>
                <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">Steps</span>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground mt-2 font-medium">Goal: 10,000 steps</span>
          </div>

          {/* Right: Detailed Metrics List */}
          <div className="col-span-7 space-y-3">
            {/* Calories */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Icon icon="lucide:zap" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Calories</p>
                  <p className="text-xs font-bold text-foreground">450 <span className="text-[9px] font-normal text-muted-foreground">kcal</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-orange-600">75%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 600</p>
              </div>
            </div>

            {/* Distance */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
                  <Icon icon="lucide:map-pin" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Distance</p>
                  <p className="text-xs font-bold text-foreground">5.8 <span className="text-[9px] font-normal text-muted-foreground">km</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-teal-600">72%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 8.0</p>
              </div>
            </div>

            {/* Active Time */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Icon icon="lucide:clock" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Active Time</p>
                  <p className="text-xs font-bold text-foreground">45 <span className="text-[9px] font-normal text-muted-foreground">mins</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-sky-600">90%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 50</p>
              </div>
            </div>
          </div>
        </div>

        </div>
    </div>

    {/* Platform Promotions */}
    <div className="px-5 mt-6">
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Special Promotions</h3>
      <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-card/10 rounded-full -mr-8 -mt-8"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-block bg-teal-500/30 text-teal-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Exclusive Offer</div>
          <h4 className="text-sm font-heading font-bold text-white leading-tight">Free Virtual Nutrition Consultation</h4>
          <p className="text-[11px] text-teal-100 leading-relaxed">
            Claim your complimentary 1-on-1 nutrition assessment with our clinical experts this week.
          </p>
          <div className="pt-1 flex items-center justify-between">
            <span className="text-xs font-bold bg-card text-teal-800 px-3 py-1.5 rounded-lg shadow-sm">Claim Voucher</span>
            <span className="text-[10px] text-teal-200">Expires in 3 days</span>
          </div>
        </div>
      </div>
    </div>

    {/* Platform Feeds & Posts */}
    <div className="px-5 mt-6 space-y-4">
      <div className="flex items-center justify-between"><h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Latest Updates &amp; Articles</h3><button data-nav="articles" className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer"><span>View All</span><Icon icon="lucide:arrow-right" className="text-xs" /></button></div>

      {/* Post 1 */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 transition-all">
        <div className="aspect-video w-full relative bg-muted">
          <img src={physiotherapyImage} alt="Wellness physical therapy session" className="w-full h-full object-contain" width="1536" height="1024" />
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">Clinical Insights</span>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="font-semibold text-foreground">Dr. Sarah Jenkins</span>
            <span>•</span>
            <span>Today</span>
          </div>
          <h4 className="text-sm font-heading font-bold text-foreground leading-tight">Managing Cardiovascular Health Through Daily Activity</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Regular physical exercise is clinical therapy. Taking at least 8,000 steps a day helps reduce arterial stiffness and stabilizes healthy blood pressure levels.
          </p>
          <div className="pt-2 flex items-center justify-between border-t border-muted">
            <button data-nav="article" onClick={() => localStorage.setItem('careflow-article', 'article-1')} className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
              <span>Read Full Article</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
            <div className="flex items-center gap-3 text-muted-foreground text-xs">
              <LikeButton id="digest-42" count={42} toast={toast} />
              <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" aria-label="Share">
                <Icon icon="lucide:share-2" className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Post 2 */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 transition-all">
        <div className="aspect-video w-full relative bg-muted">
          <img src={healthyBowlImage} alt="Healthy salad bowl on kitchen counter" className="w-full h-full object-contain" width="1536" height="1024" />
          <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">Nutrition Tips</span>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="font-semibold text-foreground">Nutritionist Team</span>
            <span>•</span>
            <span>Yesterday</span>
          </div>
          <h4 className="text-sm font-heading font-bold text-foreground leading-tight">The Power of Whole Foods: Building Balanced Meals</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A balanced meal is essential for sustainable metabolic recovery. Learn how to incorporate essential fatty acids, clean proteins, and complex carbohydrates into your daily diet easily.
          </p>
          <div className="pt-2 flex items-center justify-between border-t border-muted">
            <button data-nav="article" onClick={() => localStorage.setItem('careflow-article', 'article-2')} className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
              <span>Read Full Article</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
            <div className="flex items-center gap-3 text-muted-foreground text-xs">
              <LikeButton id="digest-108" count={108} toast={toast} />
              <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" aria-label="Share">
                <Icon icon="lucide:share-2" className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  </div>
    </div>
  );
}
