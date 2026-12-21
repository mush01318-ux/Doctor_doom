// Floating help agent (website): circular avatar button bottom-right with
// "Can I help you?" bubble; click opens a query panel that submits into
// the same queryStore the Staff Inbox reads. Toggleable developer feature
// (config/features FEATURES.helpAgent + Admin System Configuration).
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { loadQueries, saveQueries } from '../utils/queryStore';
import { HELP_AGENT_EVENT, isHelpAgentEnabled } from '../config/features';

export default function HelpAgent({ toast, onNavigate }: { toast: (m: string) => void; onNavigate: (s: string) => void }) {
  const [enabled, setEnabled] = useState(isHelpAgentEnabled);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', category: 'General Query', message: '' });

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
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] px-5 py-3 rounded-full bg-card border border-border shadow-xl font-sans font-bold text-sm text-foreground hover:bg-muted transition-all flex items-center gap-2 cursor-pointer">
      <Icon icon="lucide:message-square" className="text-base text-primary" />Ask Staff
    </button>
  );

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = () => {
    if (!form.name.trim() || !form.message.trim()) { toast('Please add your name and message'); return; }
    const q = {
      id: 'Q-' + Math.floor(1000 + Math.random() * 9000),
      category: form.category,
      subject: `Website query — ${form.name.trim()}`,
      message: form.message.trim() + (form.phone.trim() ? `\nPhone: ${form.phone.trim()}` : ''),
      status: 'Open' as const,
      when: 'Just now',
    };
    saveQueries([q, ...loadQueries()]);
    setSent(true);
  };

  const inputCls = 'w-full px-3.5 py-2.5 min-h-10 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary';

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Can I help you?" className="w-[min(360px,calc(100vw-2rem))] max-h-[calc(100dvh-8rem)] overflow-y-auto bg-card border border-border rounded-3xl shadow-2xl p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0"><Icon icon="lucide:headset" className="text-xl" /></span>
              <div>
                <p className="font-heading font-bold text-foreground">Can I help you?</p>
                <p className="text-xs text-muted-foreground">Message clinic staff — we reply soon.</p>
              </div>
            </div>
            <button aria-label="Close" onClick={() => setOpen(false)} className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-muted cursor-pointer shrink-0"><Icon icon="lucide:x" className="text-base" /></button>
          </div>
          {sent ? (
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <span className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center"><Icon icon="lucide:check" className="text-2xl" /></span>
              <p className="font-heading font-bold text-foreground">Query sent</p>
              <p className="text-sm text-muted-foreground">Clinic staff will reply shortly. Thank you!</p>
              <button onClick={() => { setOpen(false); setSent(false); setForm({ name: '', phone: '', category: 'General Query', message: '' }); }}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm cursor-pointer">Done</button>
            </div>
          ) : (<>
            <input aria-label="Your name" placeholder="Your name" className={inputCls} value={form.name} onChange={set('name')} />
            <input aria-label="Phone number" placeholder="Phone number (optional)" type="tel" className={inputCls} value={form.phone} onChange={set('phone')} />
            <select aria-label="Category" className={inputCls} value={form.category} onChange={set('category')}>
              <option>General Query</option>
              <option>Appointment</option>
              <option>Medicine Order</option>
              <option>Billing</option>
            </select>
            <textarea aria-label="Message" placeholder="How can we help?" rows={4} className={`${inputCls} resize-none`} value={form.message} onChange={set('message')} />
            <button onClick={submit} className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/15 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer">
              <Icon icon="lucide:send" className="text-base" />Send to Staff
            </button>
          </>)}
        </div>
      )}
      <div className="flex items-center gap-2.5">
        {!open && <span className="hidden min-[420px]:block bg-card border border-border shadow-lg rounded-full px-4 py-2 font-sans font-semibold text-sm text-foreground">Can I help you?</span>}
        <button aria-label="Can I help you?" aria-expanded={open} onClick={() => setOpen(o => !o)}
          className="relative w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/30 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shrink-0">
          <Icon icon={open ? 'lucide:x' : 'lucide:headset'} className="text-2xl" />
          {!open && <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-tertiary rounded-full border-2 border-background" />}
        </button>
      </div>
    </div>
  );
}
