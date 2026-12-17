import { useCallback, useRef, useState } from 'react';

export type ScreenKey = 'splash' | 'login' | 'home' | 'booking' | 'web-admin' | 'web-staff';

const LINK_MAP: Record<string, ScreenKey> = {
  'Patient Mobile Splash Screen': 'splash',
  'Patient Mobile Login': 'login',
  'Patient Mobile Home Dashboard': 'home',
  'Patient Mobile Appointment Booking': 'booking',
};

/** Local interactivity for the converted sample screens: navigation links,
 *  tab/slot/date/priority selection, queue actions, form validation,
 *  search filtering and OTP auto-advance — without altering the markup. */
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
    // Remember each button's original classes the first time, then swap the
    // "active-looking" sibling's classes onto the clicked button.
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

    // Login verify: require complete OTP before navigating home.
    if (linkEl && /Verify/.test(text)) {
      const otp = Array.from(root.querySelectorAll('input[maxLength="1"]')) as HTMLInputElement[];
      if (otp.length && otp.some((i) => !i.value.trim())) { showToast('Enter the complete verification code'); otp.find((i) => !i.value.trim())?.focus(); return; }
      showToast('Verified — welcome back');
    }
    if (/Confirm Appointment/.test(text)) showToast('Appointment confirmed');
    if (linkEl) {
      const dest = LINK_MAP[linkEl.dataset.uxmLink || ''];
      if (dest) { onNavigate(dest); return; }
    }
    if (!btn) {
      const clickable = target.closest('.cursor-pointer') as HTMLElement | null;
      if (clickable) showToast((clickable.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Selected');
      return;
    }
    if (btn.disabled) return;

    // Queue / workflow actions
    if (/^Check In$/.test(text)) { btn.textContent = 'Checked In'; showToast('Patient checked in'); return; }
    if (/^Mark Absent$/.test(text)) { btn.textContent = 'Absent'; showToast('Marked absent'); return; }
    if (/^Checked In$|^Absent$/.test(text)) { showToast(`Status: ${text}`); return; }
    if (/Reschedule/.test(text)) { showToast('Reschedule options sent to patient'); return; }
    if (/^Approve$/.test(text)) { btn.textContent = 'Approved'; showToast('Request approved'); return; }
    if (/Confirm Ready/.test(text)) { btn.textContent = 'Ready'; showToast('Order confirmed ready for pickup'); return; }
    if (/^Reply$/.test(text)) { showToast('Reply box opened'); return; }
    if (/Register & Add to Queue/.test(text)) {
      const inputs = Array.from(root.querySelectorAll('input')) as HTMLInputElement[];
      const name = inputs.find((i) => /First & Last/.test(i.placeholder));
      const phone = inputs.find((i) => /555/.test(i.placeholder));
      if (name && !name.value.trim()) { showToast('Enter patient name'); name.focus(); return; }
      if (phone && phone.value.replace(/\D/g, '').length < 7) { showToast('Enter a valid mobile number'); phone.focus(); return; }
      showToast(`${name?.value.trim() || 'Patient'} added to queue`);
      if (name) name.value = ''; if (phone) phone.value = '';
      return;
    }
    if (/Schedule Emergency Slot/.test(text)) { showToast('Emergency slot scheduling opened'); return; }
    if (/View All Alert/.test(text)) { showToast('Showing all alert logs'); return; }
    if (/Manage Staff Roster/.test(text)) { showToast('Staff roster opened'); return; }
    if (/Face ID|Biometric/.test(text)) { showToast('Biometric prompt (demo) — use OTP to continue'); return; }
    if (/Read Full Guide/.test(text)) { showToast('Health guide opened'); return; }
    if (!text) { // icon-only button (remove/filter/bell etc.)
      const row = btn.closest('tr');
      if (row && btn.querySelector('svg')) { row.remove(); showToast('Removed from queue'); return; }
      showToast('Done'); return;
    }
    // Selection groups: sidebar nav, tabs, dates, slots, priorities, bottom nav
    selectInGroup(btn);
    if (/^(All Scheduled|Waiting Room|Checked In \(|Completed \()/.test(text)) {
      const rows = Array.from(root.querySelectorAll('tbody tr')) as HTMLTableRowElement[];
      rows.forEach((r) => {
        const t = r.innerText;
        r.style.display = text.startsWith('All') ? '' :
          text.startsWith('Waiting') ? (t.includes('Checked In') && !t.includes('Check In') ? 'none' : '') :
          text.startsWith('Checked') ? (t.includes('Checked In') ? '' : 'none') : '';
      });
    }
  }, [onNavigate, showToast]);

  const handleInput = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const input = e.target as HTMLInputElement;
    const root = e.currentTarget;
    if (input.maxLength === 1) { // OTP boxes
      input.value = input.value.replace(/\D/g, '').slice(0, 1);
      const boxes = Array.from(root.querySelectorAll('input[maxLength="1"]')) as HTMLInputElement[];
      const idx = boxes.indexOf(input);
      if (input.value && idx < boxes.length - 1) boxes[idx + 1].focus();
      return;
    }
    if (/search/i.test(input.placeholder || '')) {
      const q = input.value.toLowerCase();
      const rows = Array.from(root.querySelectorAll('tbody tr')) as HTMLTableRowElement[];
      rows.forEach((r) => { r.style.display = r.innerText.toLowerCase().includes(q) ? '' : 'none'; });
    }
  }, []);

  const handleChange = useCallback((e: React.FormEvent<HTMLDivElement>) => {
    const sel = e.target as HTMLSelectElement;
    if (sel.tagName !== 'SELECT') return;
    const root = e.currentTarget;
    const val = sel.value;
    if (/Specialit|Cardiology|Pediatrics|General/.test(val)) {
      const rows = Array.from(root.querySelectorAll('tbody tr')) as HTMLTableRowElement[];
      rows.forEach((r) => { r.style.display = val.startsWith('All') || r.innerText.includes(val) ? '' : 'none'; });
    }
    showToast(`Selected: ${val}`);
  }, [showToast]);

  return { toast, handleClick, handleInput, handleChange };
}
