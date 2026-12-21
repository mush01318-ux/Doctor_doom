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
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all cursor-pointer">
      <Icon icon="lucide:globe" className="text-base text-primary" />{lang}
    </button>
  );
}

export function GetAppButtons({ dark = false }: { dark?: boolean }) {
  const cls = dark
    ? 'px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 font-sans font-semibold text-sm text-white hover:bg-white/20 transition-all flex items-center gap-2'
    : 'px-4 py-2.5 rounded-xl border border-border bg-card font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all flex items-center gap-2';
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className={`text-sm font-sans font-semibold ${dark ? 'text-white' : 'text-foreground'}`}>Get the app</span>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        <Icon icon="lucide:play" className="text-base text-primary" /> Google Play
      </a>
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        <Icon icon="lucide:apple" className="text-base text-primary" /> App Store
      </a>
    </div>
  );
}
