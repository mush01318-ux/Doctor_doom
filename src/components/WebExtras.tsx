// Web Public extras: EN/HI language pill (like the app) and Get-the-app
// store buttons. Language persists in localStorage; full i18n is a later
// scheduled instruction (CLAUDE.md) — key labels translate now.
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { PLAY_STORE_URL, APP_STORE_URL } from '../utils/appStore';

const KEY = 'careflow_web_lang';
export type WebLang = 'EN' | 'HI';

export function useWebLang(): [WebLang, () => void] {
  const [lang, setLang] = useState<WebLang>(() =>
    (typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === 'HI') ? 'HI' : 'EN');
  useEffect(() => {
    const on = () => setLang(localStorage.getItem(KEY) === 'HI' ? 'HI' : 'EN');
    window.addEventListener('careflow-lang', on);
    return () => window.removeEventListener('careflow-lang', on);
  }, []);
  const toggle = () => {
    const next: WebLang = lang === 'EN' ? 'HI' : 'EN';
    localStorage.setItem(KEY, next);
    setLang(next);
    window.dispatchEvent(new Event('careflow-lang'));
  };
  return [lang, toggle];
}

export function LanguageToggle({ toast }: { toast?: (m: string) => void }) {
  const [lang, toggle] = useWebLang();
  return (
    <button aria-label="Change language"
      onClick={() => { toggle(); toast?.(lang === 'EN' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}
      className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all cursor-pointer shrink-0">
      <Icon icon="lucide:globe" className="text-base text-primary" />{lang}
    </button>
  );
}

export function GetAppButtons({ dark = false }: { dark?: boolean }) {
  const cls = (dark
    ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
    : 'border-border bg-card text-foreground hover:bg-muted')
    + ' flex-1 min-w-[132px] px-3 py-2.5 rounded-xl border font-sans font-semibold text-[13px] sm:text-sm whitespace-nowrap transition-all flex items-center justify-center gap-2';
  return (
    <div className="flex flex-col gap-2 w-full max-w-sm">
      <span className={`text-sm font-sans font-semibold ${dark ? 'text-white' : 'text-foreground'}`}>Get the app for appointments &amp; rehab</span>
      {/* Google Play + App Store side by side; wraps only on very narrow widths */}
      <div className="flex flex-row flex-wrap items-stretch gap-3">
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls}>
          <Icon icon="lucide:play" className="text-base text-primary shrink-0" /> Google Play
        </a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls}>
          <Icon icon="lucide:apple" className="text-base text-primary shrink-0" /> App Store
        </a>
      </div>
    </div>
  );
}

// Floating "V" scroll indicator at the bottom of a hero section:
// gentle bounce, click smooth-scrolls to the next section.
export function ScrollHint() {
  return (
    <button type="button" aria-label="Scroll down"
      onClick={(e) => e.currentTarget.closest('section')?.nextElementSibling?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-card/90 backdrop-blur border border-border shadow-lg flex items-center justify-center text-primary cursor-pointer animate-bounce hover:bg-accent hover:scale-110 transition-all">
      <Icon icon="lucide:chevron-down" className="text-2xl" />
    </button>
  );
}
