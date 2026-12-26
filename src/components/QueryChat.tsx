// Native integrated messaging UI in the CareFlow design system (not a
// messaging clone): patient chat with guided prompts. First messages are
// guided: staff bot asks category (quick-reply chips), then subject,
// details, phone (website only) step-by-step in chat; then free chat
// with staff. Thread + guided state live on the query in queryStore, so
// the same conversation continues in app, website and Staff Inbox.
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { QUERY_CATEGORIES, msg, threadMessages, ticketExpiryLabel } from '../utils/queryStore';
import { addChatOrder, newOrderId } from '../utils/orderStore';
import type { ChatMessage, PatientQuery } from '../utils/queryStore';
import { LANG_KEY, type Lang } from '../i18n';

export function ChatBubbles({ messages, mine }: { messages: ChatMessage[]; mine: 'patient' | 'staff' }) {
  return (
    <>
      <div className="flex items-center gap-3 my-2" aria-hidden="true">
        <span className="flex-1 h-px bg-border" />
        <span className="text-[11px] font-semibold text-muted-foreground">Today</span>
        <span className="flex-1 h-px bg-border" />
      </div>
      {messages.map(m => {
        const right = m.from === mine;
        const bot = m.from === 'bot';
        return (
          <div key={m.id} className={`flex items-end gap-2 ${right ? 'justify-end' : 'justify-start'}`}>
            {!right && (
              <span className="w-7 h-7 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 mb-0.5">
                <Icon icon={bot ? 'lucide:sparkles' : 'lucide:headset'} className="text-sm" />
              </span>
            )}
            <div className={`max-w-[80%] px-4 py-2.5 font-sans text-sm leading-relaxed ${
              right ? 'bg-[#0284c7] text-white rounded-2xl rounded-br-md'
              : bot ? 'bg-accent text-foreground rounded-2xl rounded-bl-md'
              : 'bg-card border border-border text-foreground rounded-2xl rounded-bl-md'}`}>
              {bot && <p className="text-[11px] font-bold text-primary mb-0.5">Clinic Assistant</p>}
              <p className="whitespace-pre-wrap break-words">{m.text}</p>
              <span className={`flex items-center justify-end gap-1 text-[10px] mt-1 ${right ? 'text-white/75' : 'text-muted-foreground'}`}>
                {m.at}
                {right && <Icon icon="lucide:check-check" className="text-[13px]" aria-label="Read" />}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default function QueryChat({ query, onChange, activeOrder, onViewExisting }: {
  query: PatientQuery;
  onChange: (q: PatientQuery) => void;
  activeOrder?: PatientQuery;
  onViewExisting?: (id: string) => void;
}) {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const messages = threadMessages(query);
  const step = query.guided?.step ?? 'done';
  const source = query.guided?.source ?? query.source ?? 'app';

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, step]);

  const push = (patch: Partial<PatientQuery>, ...ms: ChatMessage[]) =>
    onChange({ ...query, ...patch, messages: [...messages, ...ms] });

  const pickPrescriptionOrder = () => push(
    { category: 'Prescription Order', kind: 'prescription-order', subject: 'Prescription Order', guided: { ...query.guided!, step: 'rx-upload' } },
    msg('patient', 'Prescription Order'),
    msg('bot', 'Sure. Upload your prescription, or type the medicine names and quantities. Staff will verify it before packing.'),
  );
  const confirmOrder = () => {
    if (activeOrder && !query.orderId) return; // duplicate guard, banner below
    const orderId = query.orderId || newOrderId();
    addChatOrder({ id: orderId, date: 'Today', status: 'Placed', total: 0, ticketId: query.id,
      prescription: query.prescription || 'Prescription shared in chat',
      items: [{ name: query.prescription || 'Prescription medicines (staff to confirm)', qty: 1, price: 0, stamp: 'Rx' }] });
    push({ orderId, status: 'Open', guided: { ...query.guided!, step: 'done' } },
      msg('patient', 'Confirm order'),
      msg('bot', `Ticket ${query.id} created. Order #${orderId} is placed and visible in My Orders. Staff will verify your prescription and confirm the amount here. Order confirmation will be sent on WhatsApp. All other updates come as app push notifications. This ticket disappears 7 days after it is resolved.`));
  };
  const pickCategory = (c: string) => push(
    { category: c, guided: { ...query.guided!, step: 'subject' } },
    msg('patient', c),
    msg('bot', 'Got it. Please give your query a short subject.'),
  );

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    if (step === 'subject') {
      push({ subject: text, guided: { ...query.guided!, step: 'details' } },
        msg('patient', text),
        msg('bot', 'Thanks. Please describe your query in detail — for joint or bone concerns, mention where it hurts and since when.'));
    } else if (step === 'details') {
      const next = source === 'website' ? 'phone' : 'done';
      push({ message: text, guided: { ...query.guided!, step: next } },
        msg('patient', text),
        msg('bot', next === 'phone'
          ? 'Almost done. What phone number can staff reach you on?'
          : 'Thank you! Your query has been sent to clinic staff. You can continue chatting here.'));
    } else if (step === 'rx-upload') {
      push({ prescription: text, message: text, guided: { ...query.guided!, step: 'rx-confirm' } },
        msg('patient', text),
        msg('bot', `Prescription received: ${text}. Confirm to place the order? Staff verify before packing; Cash on Delivery only — no online payment.`));
    } else if (step === 'phone') {
      push({ phone: text, guided: { ...query.guided!, step: 'done', phone: text } },
        msg('patient', text),
        msg('bot', 'Thank you! Your query has been sent to clinic staff. You can continue chatting here.'));
    } else {
      push({ status: query.status === 'Resolved' ? 'Resolved' : 'Open' }, msg('patient', text));
    }
  };

  const placeholder = step === 'category' ? 'Select a category above'
    : step === 'subject' ? 'Type a short subject'
    : step === 'details' ? 'Describe your query'
    : step === 'phone' ? 'Your phone number'
    : step === 'rx-upload' ? 'Medicine names & quantities, or attach prescription'
    : step === 'rx-confirm' ? 'Tap Confirm order above'
    : 'Type a message';

  return (
    <div className="flex flex-col min-h-0 flex-1 bg-background font-sans">
      <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-4 space-y-3">
        <ChatBubbles messages={messages} mine="patient" />
        <p className="text-[10px] text-muted-foreground pl-9">{ticketExpiryLabel(query)}{query.orderId ? ` · Order #${query.orderId}` : ''}</p>
        
        {query.assignedTo && !query.preferredLanguage && (
          <div className="ml-9 bg-accent rounded-2xl p-4 space-y-2">
            <p className="text-xs font-bold">Staff assigned · Select your preferred language</p>
            <div className="flex gap-2">{(['EN','HI'] as Lang[]).map(l=>(
              <button key={l} onClick={()=>{localStorage.setItem(LANG_KEY,l);window.dispatchEvent(new Event('careflow-lang'));push({preferredLanguage:l},msg('patient',l==='HI'?'हिन्दी':'English'),msg('bot',l==='HI'?'ठीक है, आगे के संदेश हिन्दी में होंगे।':'Okay, further messages will be in English.'));}}
                className="px-4 py-2 min-h-10 rounded-full bg-primary text-primary-foreground text-xs font-bold cursor-pointer">{l==='HI'?'हिन्दी (HI)':'English (EN)'}</button>))}
            </div>
          </div>
        )}
        {step === 'category' && (
          <div className="flex flex-wrap gap-2 pt-1 pl-9">
            <button onClick={pickPrescriptionOrder} className="px-3.5 py-2 min-h-10 rounded-full bg-primary text-primary-foreground text-xs font-bold cursor-pointer">Prescription Order</button>
            {QUERY_CATEGORIES.map(c => (
              <button key={c} onClick={() => pickCategory(c)}
                className="px-3.5 py-2 min-h-10 rounded-full bg-card border border-primary/40 text-primary text-xs font-bold hover:bg-accent transition-all cursor-pointer">
                {c}
              </button>
            ))}
          </div>
        )}
        {step === 'rx-confirm' && activeOrder && !query.orderId && (
          <div role="alert" className="ml-9 bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-2">
            <p className="text-xs font-bold text-amber-900">Active order ticket already exists</p>
            <p className="text-[11px] text-amber-800">Ticket {activeOrder.id} · {activeOrder.status} · Order #{activeOrder.orderId}. Confirming here would duplicate that order, so it is blocked.</p>
            <button onClick={() => onViewExisting?.(activeOrder.id)} className="bg-amber-600 text-white text-xs font-bold px-4 py-2 rounded-full cursor-pointer">View existing ticket</button>
          </div>
        )}
        {step === 'rx-confirm' && !(activeOrder && !query.orderId) && (
          <div className="flex flex-wrap gap-2 pt-1 pl-9">
            <button onClick={confirmOrder} className="px-3.5 py-2 min-h-10 rounded-full bg-primary text-primary-foreground text-xs font-bold cursor-pointer">Confirm order</button>
            <button onClick={() => push({ guided: { ...query.guided!, step: 'rx-upload' } }, msg('patient', 'Change prescription'), msg('bot', 'No problem — upload or type the corrected prescription.'))} className="px-3.5 py-2 min-h-10 rounded-full bg-card border border-primary/40 text-primary text-xs font-bold cursor-pointer">Change</button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 px-3 sm:px-4 py-3 bg-card border-t border-border shrink-0">
        {step === 'rx-upload' && (
          <label className="w-11 h-11 rounded-2xl bg-muted text-primary flex items-center justify-center cursor-pointer shrink-0" aria-label="Upload prescription">
            <Icon icon="lucide:paperclip" className="text-lg" />
            <input type="file" accept="image/*,.pdf" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) { push({ prescription: f.name, message: f.name, guided: { ...query.guided!, step: 'rx-confirm' } }, msg('patient', `📎 ${f.name}`), msg('bot', `Prescription received: ${f.name}. Confirm to place the order? Staff verify before packing.`)); } }} />
          </label>
        )}
        <input value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') send(); }}
          disabled={step === 'category'}
          placeholder={placeholder} aria-label="Type a message"
          className="flex-1 min-w-0 px-4 py-2.5 min-h-11 rounded-2xl bg-muted/60 border border-border font-sans text-sm text-foreground outline-none focus:border-primary focus:bg-card disabled:opacity-60" />
        <button onClick={send} aria-label="Send" disabled={step === 'category'}
          className="w-11 h-11 rounded-2xl bg-[#0284c7] text-white flex items-center justify-center shadow-sm hover:bg-[#0369a1] transition-colors cursor-pointer shrink-0 disabled:opacity-50">
          <Icon icon="lucide:send-horizontal" className="text-lg" />
        </button>
      </div>
    </div>
  );
}
