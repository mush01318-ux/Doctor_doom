// Floating help agent (website): circular avatar button bottom-right with
// "Can I help you?" bubble; click opens a query panel that submits into
// the same queryStore the Staff Inbox reads. Toggleable developer feature
// (config/features FEATURES.helpAgent + Admin System Configuration).
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { loadQueries, newGuidedQuery, saveQueries } from '../utils/queryStore';
import type { PatientQuery } from '../utils/queryStore';
import QueryChat from './QueryChat';
import { HELP_AGENT_EVENT, isHelpAgentEnabled } from '../config/features';

export default function HelpAgent({ toast, onNavigate }: { toast: (m: string) => void; onNavigate: (s: string) => void }) {
  void toast;
  const [enabled, setEnabled] = useState(isHelpAgentEnabled);
  const [open, setOpen] = useState(false);
  // Same shared thread as app My Queries + Staff Inbox: opening the agent
  // resumes the latest query (guided state preserved), or starts one.
  const [queries, setQueries] = useState<PatientQuery[]>(loadQueries);
  const active = queries[0] || null;
  const persist = (next: PatientQuery[]) => { setQueries(next); saveQueries(next); };
  const openPanel = () => {
    const fresh = loadQueries();
    if (!fresh.length || fresh[0].guided?.step === 'done' && fresh[0].status === 'Resolved') {
      const q = newGuidedQuery('website', fresh);
      persist([q, ...fresh]);
    } else setQueries(fresh);
    setOpen(true);
  };
  const startNew = () => { const q = newGuidedQuery('website', queries); persist([q, ...queries]); };

  useEffect(() => {
    const on = () => setEnabled(isHelpAgentEnabled());
    window.addEventListener(HELP_AGENT_EVENT, on);
    window.addEventListener('storage', on);
    return () => { window.removeEventListener(HELP_AGENT_EVENT, on); window.removeEventListener('storage', on); };
  }, []);

  // Decision pending: floating agent vs old-school staff-patient
  // interaction page. Toggle OFF reveals the old-school query page link
  // (Contact & Support form) instead of the agent.
  if (!enabled) return (
    <button type="button" onClick={() => onNavigate('web-contact')}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] px-5 py-3 rounded-full bg-card/95 border border-border shadow-lg font-sans font-bold text-sm text-foreground hover:bg-muted transition-all flex items-center gap-2 cursor-pointer">
      <Icon icon="lucide:message-square" className="text-base text-primary" />Ask Staff
    </button>
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Can I help you?" className="w-[min(360px,calc(100vw-1.5rem))] h-[min(560px,calc(100dvh-8rem))] bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col font-sans">
          <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-border shrink-0">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0"><Icon icon="lucide:headset" className="text-xl" /></span>
              <div>
                <p className="font-heading font-bold text-foreground">Can I help you?</p>
                <p className="text-xs text-muted-foreground">How can I assist you? Prescription Order and ticket chat inside.</p>
              </div>
            </div>
            <span className="flex items-center gap-2 shrink-0"><a href="tel:+919876543210" aria-label="Call Assist" className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90"><Icon icon="lucide:phone" className="text-base" /></a><button aria-label="Close" onClick={() => setOpen(false)} className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted cursor-pointer shrink-0"><Icon icon="lucide:x" className="text-base" /></button></span>
          </div>
          {active && <QueryChat query={active} onChange={q => persist(queries.map(x => x.id === q.id ? q : x))} />}
          <div className="px-5 py-3 border-t border-border bg-card shrink-0 text-center"><button onClick={startNew} className="text-xs font-bold text-primary hover:underline cursor-pointer">New Query</button></div>
        </div>
      )}
      <button aria-label="Can I help you?" aria-expanded={open} onClick={() => open ? setOpen(false) : openPanel()}
        className="relative flex items-center gap-2.5 rounded-full bg-primary/95 text-primary-foreground pl-2.5 pr-5 py-2.5 shadow-xl shadow-primary/25 cursor-pointer hover:scale-[1.03] transition-transform shrink-0">
        <span className="relative w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0">
          <Icon icon={open ? 'lucide:x' : 'lucide:headset'} className="text-xl" />
          {!open && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-tertiary rounded-full border-2 border-primary" />}
        </span>
        <span className="font-sans font-bold text-sm whitespace-nowrap">Can I help you?</span>
      </button>
    </div>
  );
}
