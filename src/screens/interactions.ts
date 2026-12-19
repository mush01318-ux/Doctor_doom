import { useCallback, useRef, useState } from 'react';

export type ScreenKey =
  | 'splash' | 'login' | 'home' | 'appointments'
  | 'orders' | 'medicine-store' | 'digest' | 'profile' | 'settings';

const LINK_MAP: Record<string, ScreenKey> = {
  'Patient Mobile Splash Screen': 'splash',
  'Patient Mobile Login Options': 'login',
  'Patient Mobile Login': 'login',
  'Patient Mobile Home Dashboard': 'home',
  'Patient Mobile Appointment Booking': 'appointments',
  'Patient Mobile My Orders': 'orders',
  'Patient Mobile Medicine Store': 'medicine-store',
  'Patient Mobile Feed Digest': 'digest',
  'Patient Mobile Profile': 'profile',
  'Patient Mobile Settings': 'settings',
  // Web portals are not part of the updated UI set; route to login with a note.
};

/** Local interactivity for the converted sample screens — navigation,
 *  tabs, toggles, selection groups, search and feedback toasts,
 *  without altering the converted markup. Backend connects later. */
export function useScreenInteractions(onNavigate: (s: ScreenKey) => void) {
  const [toast, setToast] = useState('');
  const timer = useRef<number | undefined>(undefined);
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(''), 3200);
  }, []);

  const selectInGroup = (btn: HTMLButtonElement) => {
    const parent = btn.parentElement;
    if (!parent) return;
    const siblings = Array.from(parent.querySelectorAll(':scope > button')) as HTMLButtonElement[];
    if (siblings.length < 2) return;
    siblings.forEach((b) => { if (!b.dataset.origClass) b.dataset.origClass = b.className; });
    const active = siblings.find((b) => /bg-primary|bg-accent|bg-card text-foreground shadow-sm|border-primary/.test(b.dataset.origClass || '') && b !== btn)
      || siblings.find((b) => b.className !== b.dataset.origClass);
    if (!active) return;
    const activeClass = active.dataset.origClass || active.className;
    const inactiveClass = btn.dataset.origClass || btn.className;
    siblings.forEach((b) => { b.className = b === btn ? activeClass : (b.dataset.origClass === activeClass ? inactiveClass : (b.dataset.origClass || b.className)); });
  };

  const handleClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const root = e.currentTarget;
    const btn = target.closest('button') as HTMLButtonElement | null;
    const linkEl = target.closest('[data-uxm-link]') as HTMLElement | null;
    const text = (btn?.innerText || '').replace(/\s+/g, ' ').trim();

    if (linkEl) {
      const name = linkEl.dataset.uxmLink || '';
      const dest = LINK_MAP[name];
      if (dest) { onNavigate(dest); return; }
      if (/Web (Admin|Staff)/.test(name)) { showToast(`${name} is not part of the updated patient UI set`); return; }
    }
    if (!btn) {
      const toggle = target.closest('.cursor-pointer.rounded-full') as HTMLElement | null;
      if (toggle && /w-9/.test(toggle.className)) {
        const on = toggle.className.includes('bg-primary');
        toggle.className = toggle.className
          .replace(on ? 'bg-primary' : 'bg-muted', on ? 'bg-muted' : 'bg-primary')
          .replace(on ? 'justify-end' : 'justify-start', on ? 'justify-start' : 'justify-end');
        const row = toggle.closest('div[class*="justify-between"]');
        const label = ((row as HTMLElement)?.innerText || 'Setting').replace(/\s+/g, ' ').trim().split(' ').slice(0, 3).join(' ');
        showToast(`${label} ${on ? 'off' : 'on'}`);
        return;
      }
      const clickable = target.closest('.cursor-pointer, label') as HTMLElement | null;
      if (clickable && clickable.tagName !== 'LABEL') {
        showToast((clickable.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Selected');
      }
      return;
    }
    if (btn.disabled) return;
    if (/^(EN|HI)$/.test(text)) {
      const span = btn.querySelector('span');
      const next = text === 'EN' ? 'HI' : 'EN';
      if (span) span.textContent = next;
      showToast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)');
      return;
    }

    // Auth / entry
    if (/Get Started/.test(text)) { onNavigate('login'); return; }
    if (/Sign in with Email/.test(text)) { showToast('Signed in with email (demo)'); onNavigate('home'); return; }
    if (/Face ID|Biometric/.test(text)) { showToast('Biometric sign-in (demo)'); onNavigate('home'); return; }
    if (/Continue as Guest/.test(text)) { showToast('Continuing as guest'); onNavigate('home'); return; }
    if (/^Back$/.test(text)) { onNavigate('splash'); return; }
    if (/Sign Out/.test(text)) { showToast('Signed out'); onNavigate('login'); return; }

    // Bottom-nav / quick-service labels without data-uxm-link
    const NAV_TEXT: Record<string, ScreenKey> = {
      Home: 'home', Appointment: 'appointments', Appointments: 'appointments',
      'My Appointments': 'appointments', 'Book Appointment': 'appointments',
      Medicine: 'medicine-store', 'My Orders': 'orders', 'Order Medicine': 'medicine-store',
      Feed: 'digest', Profile: 'profile',
    };
    if (NAV_TEXT[text]) { onNavigate(NAV_TEXT[text]); return; }

    // Appointment actions
    if (/Cancel Visit/.test(text)) { btn.textContent = 'Cancelled'; showToast('Visit cancelled'); return; }
    if (/Reschedule/.test(text)) { showToast('Reschedule options opened'); return; }
    if (/View Summary|View Details/.test(text)) { showToast('Summary opened'); return; }
    if (/Book Again|Rebook/.test(text)) { showToast('Rebooking opened — pick a slot below'); return; }
    if (/New Appointment/.test(text)) { showToast('New appointment — complete the booking form'); return; }
    if (/Confirm Appointment|Book Now|Confirm Booking/.test(text)) {
      const inputs = Array.from(root.querySelectorAll('input[type="text"], input[type="tel"]')) as HTMLInputElement[];
      const empty = inputs.find((i) => !i.value.trim());
      if (empty) { showToast('Please complete patient information'); empty.focus(); return; }
      showToast('Appointment confirmed');
      return;
    }
    // Orders
    if (/Track Live|Live Map Track/.test(text)) { showToast('Live tracking opened'); return; }
    if (/Call Courier/.test(text)) { showToast('Calling courier…'); return; }
    if (/^Reorder$/.test(text)) { btn.textContent = 'Added ✓'; showToast('Items added to a new order'); return; }
    if (/View All/.test(text)) { showToast('Showing all orders'); return; }
    // Digest
    if (/Claim Voucher/.test(text)) { btn.textContent = 'Claimed ✓'; showToast('Voucher claimed'); return; }
    if (/Read Full/.test(text)) { showToast('Article opened'); return; }
    // Profile / settings rows
    if (/Settings & Preferences/.test(text)) { onNavigate('settings'); return; }
    if (/Lab Test Results|Vaccine Passport|Clinical Records/.test(text)) { showToast(`${text.split(' ').slice(0, 3).join(' ')} opened`); return; }
    if (/Change Password/.test(text)) { showToast('Password change flow opened'); return; }
    if (/Contact Support/.test(text)) { showToast('Support chat opened'); return; }
    if (/Terms & Privacy/.test(text)) { showToast('Terms & Privacy Policy opened'); return; }
    if (/Data Sharing|App Language/.test(text)) { showToast(`${text.split(' ').slice(0, 3).join(' ')} settings opened`); return; }
    if (/Live Lecture|Prescriptions|Daily Activity|Safety Guide|Useful Tools/.test(text)) {
      if (/Daily Activity/.test(text)) { onNavigate('digest'); return; }
      showToast(`${text} opened`); return;
    }
    if (!text) { showToast('Done'); return; }
    // Tabs / dates / slots / toggles rendered as buttons: selection groups
    selectInGroup(btn);
    showToast(text.slice(0, 60));
  }, [onNavigate, showToast]);

  const handleInput = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const input = e.target as HTMLInputElement;
    const root = e.currentTarget;
    if (input.type === 'checkbox') {
      const row = input.closest('div');
      const label = ((row as HTMLElement)?.innerText || '').replace(/\s+/g, ' ').trim().split(' ').slice(0, 3).join(' ');
      showToast(`${label || 'Setting'} ${input.checked ? 'on' : 'off'}`);
      return;
    }
    if (/search/i.test(input.placeholder || '')) {
      const q = input.value.toLowerCase();
      const cards = Array.from(root.querySelectorAll('[class*="rounded"]')) as HTMLElement[];
      cards.forEach((c) => {
        if (c.children.length && c.innerText.length > 20) {
          c.style.display = !q || c.innerText.toLowerCase().includes(q) ? '' : 'none';
        }
      });
    }
  }, [showToast]);

  const handleChange = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const el = e.target as HTMLSelectElement | HTMLInputElement;
    if (el.tagName === 'SELECT') showToast(`Selected: ${(el as HTMLSelectElement).value}`);
    if ((el as HTMLInputElement).type === 'radio') {
      const label = document.querySelector(`label[for="${el.id}"]`);
      if (label) showToast((label as HTMLElement).innerText.replace(/\s+/g, ' ').trim().slice(0, 60));
    }
  }, [showToast]);

  return { toast, handleClick, handleInput, handleChange };
}
