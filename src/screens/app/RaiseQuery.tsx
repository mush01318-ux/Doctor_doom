import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { loadQueries, newGuidedQuery, peekPendingOpenQuery, saveQueries, setPendingOpenQuery, threadMessages, ticketExpiryLabel } from '../../utils/queryStore';
import type { PatientQuery } from '../../utils/queryStore';
import QueryChat from '../../components/QueryChat';

// Raise Query with Staff: Messaging-app structure (CareFlow palette, not WhatsApp theme): guided chat. Same thread as
// website help agent + Staff Inbox via queryStore (same browser demo;
// backend support module later).
export default function RaiseQuery({ onNavigate, toast, medicine }: { onNavigate: (s: string) => void; toast: (m: string) => void; medicine?: boolean }) {
  void toast;
  const [queries, setQueries] = useState<PatientQuery[]>(loadQueries);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = queries.find(q => q.id === openId) || null;

  const persist = (next: PatientQuery[]) => { setQueries(next); saveQueries(next); };
  // Medicine tab: open straight into chat-based prescription ordering
  // (no medicine list / add-to-cart). Reuse an open ticket, else start one.
  const started = useRef(false);
  useEffect(() => {
    if (!medicine || started.current) return;
    started.current = true;
    const pending = peekPendingOpenQuery(queries);
    if (pending) { setOpenId(pending); setPendingOpenQuery(null); return; }
    const existing = queries.find(q => q.status !== 'Resolved');
    if (existing) setOpenId(existing.id);
    else { const q = newGuidedQuery('app', queries); persist([q, ...queries]); setOpenId(q.id); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [medicine]);
  const update = (q: PatientQuery) => persist(queries.map(x => x.id === q.id ? q : x));
  const startNew = () => {
    const q = newGuidedQuery('app', queries);
    persist([q, ...queries]);
    setOpenId(q.id);
  };

  if (open) return (
    <div className="h-[100dvh] w-full bg-background flex flex-col relative font-sans text-foreground pb-[72px]">
      <div className="bg-card px-4 py-3 border-b border-border shadow-sm flex items-center gap-3 shrink-0">
        <button onClick={() => setOpenId(null)} aria-label="Back"
          className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-primary transition-colors cursor-pointer shrink-0">
          <Icon icon="lucide:arrow-left" className="text-lg" />
        </button>
        <span className="w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 relative"><Icon icon="lucide:headset" className="text-lg" /><span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary rounded-full border-2 border-card" /></span>
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-heading font-bold text-foreground truncate">{medicine ? 'Medicine' : (open.subject || 'New Query')}</h1>
          <p className="text-[10px] text-muted-foreground truncate">{medicine ? 'Order by chat · Cash on Delivery' : ticketExpiryLabel(open)}{open.orderId ? ` • Order #${open.orderId}` : ''}</p>
        </div>
        <button onClick={() => onNavigate('orders')} aria-label="My Orders" className="w-10 h-10 rounded-full bg-muted text-primary flex items-center justify-center hover:bg-accent transition-colors cursor-pointer shrink-0"><Icon icon="lucide:shopping-bag" className="text-lg" /></button>
        <a href="tel:+919876543210" aria-label="Call Assist" className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 transition-opacity shrink-0"><Icon icon="lucide:phone" className="text-lg" /></a>
      </div>
      <QueryChat query={open} onChange={update} />
    </div>
  );

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="bg-card px-5 py-4 border-b border-border shadow-sm flex items-center gap-3">
          <button onClick={() => onNavigate('profile')} aria-label="Back"
            className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-primary transition-colors cursor-pointer shrink-0">
            <Icon icon="lucide:arrow-left" className="text-lg" />
          </button>
          <div>
            <h1 className="text-base font-heading font-bold text-foreground">Raise Query with Staff</h1>
            <p className="text-[10px] text-muted-foreground">Ticket chat — resolved tickets disappear after 7 days</p>
          </div>
        </div>
        <div className="px-5 mt-6 space-y-6">
          <button data-guide="query-form" onClick={startNew}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/15 transition-all cursor-pointer">
            <Icon icon="lucide:message-circle" className="text-lg" /><span>New Ticket</span>
          </button>
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">My Queries</h3>
            <div className="space-y-3">
              {queries.map(q => {
                const last = threadMessages(q).slice(-1)[0];
                return (
                <button key={q.id} onClick={() => setOpenId(q.id)} aria-label="View query thread"
                  className="w-full text-left bg-card border border-border rounded-2xl p-4 shadow-sm cursor-pointer hover:border-primary/40 transition-all">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground">{q.id}{q.category ? ` • ${q.category}` : ''}</span>
                    <span className={`${q.status === 'Open' ? 'bg-accent text-accent-foreground' : q.status === 'Replied' ? 'bg-secondary/10 text-secondary-foreground' : 'bg-tertiary/10 text-tertiary-foreground'} text-[9px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-0.5`}>{q.status === 'Resolved' && <Icon icon="lucide:circle-check" className="text-[9px]" />}{q.status}</span>
                  </div>
                  <p className="text-xs font-bold text-foreground mt-1">{q.subject || 'New Query'}</p>
                  {last && <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{last.text}</p>}
                  <p className="text-[10px] text-muted-foreground mt-0.5">{q.when} • {ticketExpiryLabel(q)}{q.assignedTo ? ` • Assigned to ${q.assignedTo}` : ''}</p>
                </button>
                );
              })}
              {queries.length === 0 && <p className="text-xs text-muted-foreground">No queries yet</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
