// Shared Web Public header (Home / Services / Medical Team / Pricing /
// Contact). Ribbon: hamburger + logo + page nav (where it fits) + EN/HI
// pill + Get the App CTA. NO portal links in the ribbon. Left drawer:
// page nav, Book Appointment / Raise a Query, Get the App, and Admin /
// Staff portal logins pinned at the BOTTOM. There is no patient web
// portal — patients use the app only ('app' -> phones go to their app
// store via App.tsx/utils/appStore, desktop opens the app demo).
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { LanguageToggle, GetAppButtons } from './WebExtras';

export type WebPage = 'web-home' | 'web-services' | 'web-team' | 'web-pricing' | 'web-contact';

const NAV: { key: WebPage; label: string; icon: string; link: string }[] = [
  { key: 'web-home', label: 'Home', icon: 'lucide:house', link: 'Web Public Home' },
  { key: 'web-services', label: 'Services', icon: 'lucide:stethoscope', link: 'Web Public Services' },
  { key: 'web-team', label: 'Medical Team', icon: 'lucide:users', link: 'Web Public Medical Team' },
  { key: 'web-pricing', label: 'Pricing & Insurance', icon: 'lucide:credit-card', link: 'Web Public Pricing & Insurance' },
  { key: 'web-contact', label: 'Contact & Support', icon: 'lucide:phone', link: 'Web Public Contact & Support' },
];

const PORTALS: { key: string; label: string; icon: string; link: string }[] = [
  { key: 'admin', label: 'Admin Portal', icon: 'lucide:layout-dashboard', link: 'Web Admin KPI Dashboard' },
  { key: 'staff', label: 'Staff Portal', icon: 'lucide:clipboard-list', link: 'Web Staff Reception Workspace' },
];

export default function WebHeader({ active, onNavigate, toast }: {
  active: WebPage;
  onNavigate: (s: string) => void;
  toast: (m: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Dynamic viewport sizing: measure the actual ribbon height and the
  // visual viewport, publish as CSS vars so the hero fits the first
  // screen on any device/orientation/resize (no hardcoded heights).
  useEffect(() => {
    const apply = () => {
      const page = headerRef.current?.closest('.web-page') as HTMLElement | null;
      if (!page || !headerRef.current) return;
      page.style.setProperty('--web-ribbon-h', `${headerRef.current.offsetHeight}px`);
      const vh = window.visualViewport?.height ?? window.innerHeight;
      page.style.setProperty('--web-vh', `${vh}px`);
    };
    apply();
    window.addEventListener('resize', apply);
    window.addEventListener('orientationchange', apply);
    window.visualViewport?.addEventListener('resize', apply);
    return () => {
      window.removeEventListener('resize', apply);
      window.removeEventListener('orientationchange', apply);
      window.visualViewport?.removeEventListener('resize', apply);
    };
  }, []);

  // Close on Escape and lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (key: string) => { setOpen(false); onNavigate(key); };
  // Homogeneous drawer rows: same typography, height, icon, divider rhythm
  const rowCls = (activeRow = false) =>
    `flex items-center gap-3 px-3 h-11 rounded-xl font-sans text-sm transition-colors cursor-pointer text-left w-full ${activeRow ? 'bg-accent text-primary font-bold' : 'font-semibold text-foreground hover:bg-muted hover:text-primary'}`;
  const rowIcon = 'text-lg text-primary shrink-0 w-5 text-center';
  const sectionLabel = 'text-[11px] font-sans font-bold uppercase tracking-wider text-muted-foreground px-3 mb-1.5';

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Hamburger (left drawer) + Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <button aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-border flex items-center justify-center text-foreground hover:bg-muted transition-all cursor-pointer shrink-0">
              <Icon icon="lucide:menu" className="text-xl" />
            </button>
            <div className="flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0" data-uxm-link="Web Public Home" onClick={() => go('web-home')}>
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 shrink-0"><Icon icon="lucide:activity" className="text-primary-foreground text-xl sm:text-2xl" /></div>
              <span className="font-heading font-extrabold text-lg sm:text-2xl tracking-tight text-foreground">CareFlow</span>
            </div>
          </div>

          {/* Page nav retained in ribbon where it fits (no portal links) */}
          <nav aria-label="Menu" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV.map(n => (
              <button key={n.key} data-uxm-link={n.link} aria-current={active === n.key ? 'page' : undefined} onClick={() => go(n.key)}
                className={`font-sans text-sm transition-colors cursor-pointer whitespace-nowrap ${active === n.key ? 'text-primary font-bold' : 'font-semibold text-muted-foreground hover:text-primary'}`}>
                {n.label}
              </button>
            ))}
          </nav>

          {/* Language pill + Get the App CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <LanguageToggle toast={toast} />
            <button className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-xs sm:text-sm shadow-lg shadow-primary/10 hover:opacity-95 hover:shadow-xl transition-all flex items-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer" data-uxm-link="Patient Mobile Login Options" onClick={() => go('app')}>
              <Icon icon="lucide:smartphone" className="text-base sm:text-lg hidden min-[400px]:block" />Get the App
            </button>
          </div>
        </div>
      </header>

      {/* Left drawer: page nav + booking/query + app, portals at bottom */}
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="web-drawer-overlay absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="web-drawer-panel absolute left-0 top-0 h-full w-[min(320px,88vw)] bg-background shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between gap-3 px-5 h-16 sm:h-20 border-b border-border shrink-0">
              <div className="flex items-center gap-2.5 cursor-pointer" data-uxm-link="Web Public Home" onClick={() => go('web-home')}>
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 shrink-0"><Icon icon="lucide:activity" className="text-primary-foreground text-xl" /></div>
                <span className="font-heading font-extrabold text-xl tracking-tight text-foreground">CareFlow</span>
              </div>
              <button aria-label="Close menu" autoFocus onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-xl border border-border flex items-center justify-center text-foreground hover:bg-muted transition-all cursor-pointer shrink-0">
                <Icon icon="lucide:x" className="text-xl" />
              </button>
            </div>

            <div className="px-5 py-5 flex flex-col gap-5 flex-1">
              {/* Page nav */}
              <nav aria-label="Menu" className="flex flex-col gap-1">
                {NAV.map(n => (
                  <button key={n.key} data-uxm-link={n.link} aria-current={active === n.key ? 'page' : undefined} onClick={() => go(n.key)}
                    className={rowCls(active === n.key)}>
                    <Icon icon={n.icon} className={rowIcon} />{n.label}
                  </button>
                ))}
              </nav>

              <div className="border-t border-border pt-4">
                <p className={sectionLabel}>Language</p>
                <div className="px-3 h-11 flex items-center justify-between">
                  <span className="flex items-center gap-3 font-sans text-sm font-semibold text-foreground">
                    <Icon icon="lucide:globe" className={rowIcon} />English / हिन्दी
                  </span>
                  <LanguageToggle toast={toast} />
                </div>
              </div>

              {/* Booking + queries stay available on the website */}
              <div className="border-t border-border pt-4 flex flex-col gap-3">
                <button className="w-full px-5 h-11 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/10 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer" data-uxm-link="Web Public Contact & Support" onClick={() => go('web-contact')}>
                  <Icon icon="lucide:calendar" className="text-lg" />Book Appointment
                </button>
                <button className="w-full px-5 h-11 rounded-xl border border-border font-sans font-bold text-sm text-foreground hover:bg-muted transition-all flex items-center justify-center gap-2 cursor-pointer" data-uxm-link="Web Public Contact & Support" onClick={() => go('web-contact')}>
                  <Icon icon="lucide:message-square" className="text-lg" />Raise a Query
                </button>
                <GetAppButtons />
              </div>

              {/* Admin / Staff portals pinned at drawer bottom */}
              <nav aria-label="Portals" className="mt-auto border-t border-border pt-4 flex flex-col gap-1">
                <p className={sectionLabel}>Portals</p>
                {PORTALS.map(p => (
                  <button key={p.key} data-uxm-link={p.link} onClick={() => go(p.key)}
                    className={rowCls()}>
                    <Icon icon={p.icon} className={rowIcon} />{p.label}
                    <Icon icon="lucide:arrow-up-right" className="text-sm text-muted-foreground ml-auto shrink-0" />
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
