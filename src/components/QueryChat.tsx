// Messaging-app structure (CareFlow palette, not WhatsApp theme): patient chat with guided prompts. First messages are
// guided: staff bot asks category (quick-reply chips), then subject,
// details, phone (website only) step-by-step in chat; then free chat
// with staff. Thread + guided state live on the query in queryStore, so
// the same conversation continues in app, website and Staff Inbox.
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import { QUERY_CATEGORIES, msg, threadMessages } from '../utils/queryStore';
import type { ChatMessage, PatientQuery } from '../utils/queryStore';

export function ChatBubbles({ messages, mine }: { messages: ChatMessage[]; mine: 'patient' | 'staff' }) {
  return (
    <>
      <div className="flex justify-center my-1">
        <span className="bg-white/90 shadow-sm px-3 py-1 rounded-lg text-[10px] font-semibold text-muted-foreground">Today</span>
      </div>
      {messages.map(m => {
        const right = m.from === mine;
        const bot = m.from === 'bot';
        return (
          <div key={m.id} className={`flex ${right ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] px-3 py-2 shadow-sm text-[13px] leading-relaxed text-foreground ${
              right ? 'bg-[#e0f2fe] rounded-xl rounded-tr-none'
              : bot ? 'bg-white rounded-xl rounded-tl-none border-l-4 border-primary'
              : 'bg-white rounded-xl rounded-tl-none'}`}>
              {bot && <p className="text-[10px] font-bold text-primary mb-0.5">Clinic Assistant</p>}
              <p className="whitespace-pre-wrap break-words">{m.text}</p>
              <span className="flex items-center justify-end gap-1 text-[10px] text-muted-foreground mt-0.5">
                {m.at}
                {right && <Icon icon="lucide:check-check" className="text-[13px] text-sky-500" aria-label="Read" />}
              </span>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default function QueryChat({ query, onChange, compact }: {
  query: PatientQuery;
  onChange: (q: PatientQuery) => void;
  compact?: boolean;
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
        msg('bot', 'Thanks. Please describe your query in detail.'));
    } else if (step === 'details') {
      const next = source === 'website' ? 'phone' : 'done';
      push({ message: text, guided: { ...query.guided!, step: next } },
        msg('patient', text),
        msg('bot', next === 'phone'
          ? 'Almost done. What phone number can staff reach you on?'
          : 'Thank you! Your query has been sent to clinic staff. You can continue chatting here.'));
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
    : 'Type a message';

  return (
    <div className="flex flex-col min-h-0 flex-1">
      <div className="flex items-center gap-3 px-4 py-2.5 bg-[#0284c7] text-white shrink-0">
        <span className="relative w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <Icon icon="lucide:headset" className="text-xl" />
          <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#0d9488] rounded-full border-2 border-[#0284c7]" />
        </span>
        <div className="min-w-0">
          <p className="font-heading font-bold text-sm leading-tight">Clinic Staff</p>
          <p className="text-[11px] opacity-90">online</p>
        </div>
        <span className="ml-auto text-[10px] font-semibold bg-white/15 px-2 py-1 rounded-full shrink-0">{query.id}</span>
      </div>
      <div ref={scrollRef} className={`flex-1 min-h-0 overflow-y-auto bg-[#f1f5f9] px-3 py-3 space-y-1.5 ${compact ? 'max-h-[46dvh]' : ''}`}>
        <ChatBubbles messages={messages} mine="patient" />
        {step === 'category' && (
          <div className="flex flex-wrap gap-2 pt-2 pl-1">
            {QUERY_CATEGORIES.map(c => (
              <button key={c} onClick={() => pickCategory(c)}
                className="px-3.5 py-2 rounded-full bg-white border border-primary/40 text-primary text-xs font-bold shadow-sm hover:bg-accent transition-all cursor-pointer">
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 p-2.5 bg-[#f8fafc] border-t border-border shrink-0">
        <input value={draft} onChange={e => setDraft(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') send(); }}
          disabled={step === 'category'}
          placeholder={placeholder} aria-label="Type a message"
          className="flex-1 min-w-0 px-4 py-2.5 min-h-11 rounded-full bg-white border border-border text-sm text-foreground outline-none focus:border-primary disabled:opacity-60" />
        <button onClick={send} aria-label="Send" disabled={step === 'category'}
          className="w-11 h-11 rounded-full bg-[#0284c7] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer shrink-0 disabled:opacity-50">
          <Icon icon="lucide:send-horizontal" className="text-lg" />
        </button>
      </div>
    </div>
  );
}
