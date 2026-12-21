import { useState } from 'react';
import { Icon } from '@iconify/react';
import { loadQueries, saveQueries, SEED_QUERIES } from '../../utils/queryStore';
import type { PatientQuery } from '../../utils/queryStore';

// Raise Query with Staff: demo mock shared with the Staff Inbox via
// queryStore (same browser), so staff see the query and their reply
// shows here. Real flow connects to the backend support module later
// (alp engagement/support).
const CATEGORIES = ['Appointment', 'Medicine Order', 'Prescription', 'Billing', 'Other'];

export default function RaiseQuery({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [queries, setQueries] = useState<PatientQuery[]>(loadQueries);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const submit = () => {
    if (!subject.trim() || !message.trim()) { toast('Please add a subject and message'); return; }
    const q: PatientQuery = {
      id: `Q-${1043 + queries.length - SEED_QUERIES.length}`, category,
      subject: subject.trim(), message: message.trim(), status: 'Open', when: 'Just now',
    };
    const next = [q, ...queries];
    setQueries(next);
    saveQueries(next);
    setSubject(''); setMessage('');
    toast('Query submitted — clinic staff will reply here');
  };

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
            <p className="text-[10px] text-muted-foreground">Message the clinic support team</p>
          </div>
        </div>

        <div className="px-5 mt-6 space-y-6">
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">New Query</h3>
            <div data-guide="query-form" className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-3">
              <div>
                <label className="text-[11px] font-bold text-foreground" htmlFor="query-category">Category</label>
                <select id="query-category" value={category} onChange={e => setCategory(e.target.value)}
                  className="mt-1 w-full bg-muted border border-border rounded-xl px-3 py-2.5 text-xs font-semibold text-foreground outline-none cursor-pointer focus:border-primary">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-bold text-foreground" htmlFor="query-subject">Subject</label>
                <input id="query-subject" value={subject} onChange={e => setSubject(e.target.value)}
                  placeholder="Brief subject" aria-label="Subject"
                  className="mt-1 w-full bg-muted border border-border rounded-xl px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary" />
              </div>
              <div>
                <label className="text-[11px] font-bold text-foreground" htmlFor="query-message">Message</label>
                <textarea id="query-message" value={message} onChange={e => setMessage(e.target.value)} rows={4}
                  placeholder="Describe your query" aria-label="Message"
                  className="mt-1 w-full bg-muted border border-border rounded-xl px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary resize-none" />
              </div>
              <button onClick={submit}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer">
                <Icon icon="lucide:send" className="text-sm" /><span>Submit Query</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">My Queries</h3>
            <div className="space-y-3">
              {queries.map(q => (
                <div key={q.id} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                  <button onClick={() => setOpenId(openId === q.id ? null : q.id)} aria-label="View query thread"
                    className="w-full text-left cursor-pointer">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-muted-foreground">{q.id} • {q.category}</span>
                      <span className={`${q.status === 'Open' ? 'bg-accent text-accent-foreground' : q.status === 'Replied' ? 'bg-secondary/10 text-secondary-foreground' : 'bg-tertiary/10 text-tertiary-foreground'} text-[9px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-0.5`}>{q.status === 'Resolved' && <Icon icon="lucide:circle-check" className="text-[9px]" />}{q.status}</span>
                    </div>
                    <p className="text-xs font-bold text-foreground mt-1">{q.subject}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{q.when}</p>
                  </button>
                  {openId === q.id && (
                    <div className="mt-3 space-y-2 border-t border-border pt-3">
                      <div className="bg-muted/60 rounded-xl rounded-bl-sm p-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground">You</p>
                        <p className="text-xs text-foreground mt-0.5">{q.message}</p>
                      </div>
                      {q.assignedTo && (
                        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                          <Icon icon="lucide:user-check" className="text-[11px]" />
                          <span>Assigned to</span><span className="font-semibold text-foreground">{q.assignedTo}</span>
                        </p>
                      )}
                      <div className="bg-primary/10 rounded-xl rounded-br-sm p-3 ml-6">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-primary">Clinic Staff</p>
                        <p className="text-xs text-foreground mt-0.5">
                          {q.reply || 'Thanks for your query. Our staff will reply here shortly.'}
                        </p>
                      </div>
                      {q.status === 'Resolved' && (
                        <p className="text-[10px] font-semibold text-tertiary-foreground flex items-center gap-1">
                          <Icon icon="lucide:circle-check" className="text-[11px]" /><span>This query is resolved</span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {queries.length === 0 && <p className="text-xs text-muted-foreground">No queries yet</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
