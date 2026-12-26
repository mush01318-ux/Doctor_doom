// Shared demo store for patient queries (web only).
// The App surface and the Staff Inbox run in the same browser for the
// demonstration, so a query raised in the app must be visible to staff
// and a staff reply must be visible back in the app. localStorage is the
// demo transport; the real flow connects to the backend support module
// later (alp engagement/support) — no PHI beyond what the demo user types.
export type QueryStatus = 'Open' | 'Replied' | 'Resolved';

export type ChatMessage = {
  id: string;
  from: 'patient' | 'staff' | 'bot';
  text: string;
  at: string; // display time, e.g. 2:30 PM
};

export type GuidedStep = 'category' | 'subject' | 'details' | 'phone' | 'rx-upload' | 'rx-confirm' | 'done';
// Ticket lifecycle: every chat is a ticket. Resolved tickets disappear
// 7 days after resolution; any ticket inactive 30 days disappears.
export const RESOLVED_TTL_MS = 7 * 24 * 3600 * 1000;
export const INACTIVE_TTL_MS = 30 * 24 * 3600 * 1000;
export const ticketExpiry = (q: PatientQuery) => q.status === 'Resolved' && q.resolvedAt ? q.resolvedAt + RESOLVED_TTL_MS : (q.updatedAt || q.createdAt || Date.now()) + INACTIVE_TTL_MS;
export const ticketExpiryLabel = (q: PatientQuery) => 'Ticket ' + q.id + ' · ' + q.status + ' · disappears ' + new Date(ticketExpiry(q)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export type PatientQuery = {
  id: string;
  category: string;
  subject: string;
  message: string;
  status: QueryStatus;
  when: string;
  reply?: string;
  assignedTo?: string; preferredLanguage?: 'EN'|'HI';
  // Shared thread: same messages in app My Queries, website help agent
  // and Staff Inbox (same-browser demo; backend support module later).
  messages?: ChatMessage[];
  guided?: { step: GuidedStep; source: 'app' | 'website'; phone?: string; name?: string };
  source?: 'app' | 'website';
  patientName?: string;
  phone?: string;
  kind?: 'query' | 'prescription-order';
  createdAt?: number; updatedAt?: number; resolvedAt?: number;
  orderId?: string; prescription?: string; prescriptionId?: string;
};

export const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

export const msg = (from: ChatMessage['from'], text: string): ChatMessage =>
  ({ id: Math.random().toString(36).slice(2, 10), from, text, at: nowTime() });

// Thread messages, migrating legacy message/reply rows on the fly.
export function threadMessages(q: PatientQuery): ChatMessage[] {
  if (q.messages && q.messages.length) return q.messages;
  const out: ChatMessage[] = [];
  if (q.message) out.push({ id: q.id + '-p', from: 'patient', text: q.message, at: q.when });
  if (q.reply) out.push({ id: q.id + '-s', from: 'staff', text: q.reply, at: q.when });
  return out;
}

export function appendMessage(queries: PatientQuery[], id: string, m: ChatMessage,
  patch: Partial<PatientQuery> = {}): PatientQuery[] {
  const q = queries.find(x => x.id === id);
  if (!q) return queries;
  return updateQuery(queries, id, { ...patch, messages: [...threadMessages(q), m] });
}

// Active order ticket: prescription/medicine order placed, not resolved.
// Used to warn + reuse instead of accidental duplicate orders.
export const isActiveOrderTicket = (q: PatientQuery) =>
  q.status !== 'Resolved' && !!q.orderId &&
  (q.kind === 'prescription-order' || /prescription order|medicine order/i.test(q.category));
export const activeOrderTicket = (qs: PatientQuery[], excludeId?: string) =>
  qs.find(q => q.id !== excludeId && isActiveOrderTicket(q));

// Untouched new ticket: only bot greeting, nothing sent/picked yet.
// Discarded on leaving Raise Query and pruned on load — never displayed.
export const isUntouchedTicket = (q: PatientQuery) =>
  !q.category && !q.subject && !q.orderId && (q.guided?.step ?? 'category') === 'category' &&
  !threadMessages(q).some(m => m.from !== 'bot');

export const QUERY_CATEGORIES = ['Appointment', 'Joint Pain & Rehab', 'Medicine Order', 'Prescription', 'Billing', 'Other'];

// New guided chat: staff bot greets and asks for a category first.
// Guided state lives on the query, so it resumes across app/website.
export function newGuidedQuery(source: 'app' | 'website', existing: PatientQuery[]): PatientQuery {
  return {
    id: `Q-${1043 + existing.length}`,
    category: '', subject: '', message: '', status: 'Open', when: 'Just now',
    source, guided: { step: 'category', source },
    createdAt: Date.now(), updatedAt: Date.now(), kind: 'query',
    messages: [msg('bot', 'How can I assist you?')],
  };
}

export type RefillRx = { id: string; name: string; dose: string; doctor: string; issued: string; refills: string };
// Order Refill: autofilled chat template carrying the prescription ID,
// sent as the patient's first message in a new prescription-order ticket.
export const refillTemplate = (rx: RefillRx) =>
  `Order refill request\nPrescription ID: ${rx.id}\nMedicine: ${rx.name}\nDosage: ${rx.dose}\nPrescribed by: ${rx.doctor}\n${rx.issued} · ${rx.refills}\nPlease refill this prescription. Cash on Delivery.`;
export function newRefillQuery(rx: RefillRx, existing: PatientQuery[]): PatientQuery {
  const template = refillTemplate(rx);
  return {
    id: `Q-${1043 + existing.length}`,
    category: 'Prescription Order', subject: `Refill · ${rx.id} · ${rx.name}`,
    message: template, status: 'Open', when: 'Just now', source: 'app',
    guided: { step: 'rx-confirm', source: 'app' },
    createdAt: Date.now(), updatedAt: Date.now(), kind: 'prescription-order',
    prescription: `${rx.id} · ${rx.name}`, prescriptionId: rx.id,
    messages: [msg('bot', 'How can I assist you?'), msg('patient', template),
      msg('bot', `Prescription ${rx.id} received. Confirm to place the refill order? Staff will verify it before packing; Cash on Delivery only.`)],
  };
}

const KEY = 'careflow_patient_queries';

// Handoff key: dashboards (staff reception / admin) set this before
// navigating to the inbox, and StaffInbox reads it on mount (then clears) so
// the clicked query's thread opens directly.
export const OPEN_QUERY_KEY = 'careflow_open_query_id';

export const SEED_QUERIES: PatientQuery[] = [
  {
    id: 'Q-1042', category: 'Medicine Order',
    subject: 'Delivery time for order #CF-8924',
    message: 'Please confirm the delivery time for my calcium and vitamin D order today.',
    status: 'Replied', when: 'Yesterday', kind: 'query', createdAt: Date.now() - 86400000, updatedAt: Date.now() - 86400000,
    reply: 'Your order is out for delivery and should reach you by 4:00 PM today. Thank you for checking.',
  },
];

const STATUSES: QueryStatus[] = ['Open', 'Replied', 'Resolved'];

// Tolerate older stored rows (status was a free string before Resolved /
// assignedTo existed): unknown statuses fall back to 'Open'.
function normalize(q: PatientQuery): PatientQuery {
  return {
    ...q,
    status: STATUSES.includes(q.status) ? q.status : 'Open',
    assignedTo: typeof q.assignedTo === 'string' && q.assignedTo ? q.assignedTo : undefined,
  };
}

export function loadQueries(): PatientQuery[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return SEED_QUERIES;
    const parsed = JSON.parse(raw) as PatientQuery[];
    if (!Array.isArray(parsed)) return SEED_QUERIES;
    const alive = parsed.map(normalize).filter(q => ticketExpiry(q) > Date.now() && !isUntouchedTicket(q));
    if (alive.length !== parsed.length) saveQueries(alive);
    return alive;
  } catch {
    return SEED_QUERIES;
  }
}

export function saveQueries(queries: PatientQuery[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(queries));
  } catch {
    // Demo only: storage unavailable (private mode) — keep in-memory state.
  }
}

export type QueryCounts = Record<QueryStatus, number> & { total: number; unassigned: number };

export function queryCounts(queries: PatientQuery[]): QueryCounts {
  const counts: QueryCounts = { Open: 0, Replied: 0, Resolved: 0, total: queries.length, unassigned: 0 };
  for (const q of queries) {
    counts[q.status] += 1;
    if (!q.assignedTo && q.status !== 'Resolved') counts.unassigned += 1;
  }
  return counts;
}

// Patch one query and persist; returns the next list for setState.
export function updateQuery(queries: PatientQuery[], id: string, patch: Partial<PatientQuery>): PatientQuery[] {
  const next = queries.map(q => (q.id === id ? { ...q, ...patch, updatedAt: Date.now(), resolvedAt: patch.status === 'Resolved' ? (q.resolvedAt || Date.now()) : patch.status ? undefined : q.resolvedAt } : q)).filter(q => ticketExpiry(q) > Date.now());
  saveQueries(next);
  return next;
}

export function setPendingOpenQuery(id: string | null): void {
  try {
    if (id) localStorage.setItem(OPEN_QUERY_KEY, id);
    else localStorage.removeItem(OPEN_QUERY_KEY);
  } catch {
    // Demo only: storage unavailable — inbox just opens unselected.
  }
}

// Peek the dashboard handoff (no clear: state initializers may run twice
// under StrictMode, so the inbox clears it in an effect after mount).
// Returns the id only if it still matches a stored query.
export function peekPendingOpenQuery(queries: PatientQuery[]): string | null {
  try {
    const id = localStorage.getItem(OPEN_QUERY_KEY);
    return id && queries.some(q => q.id === id) ? id : null;
  } catch {
    return null;
  }
}
