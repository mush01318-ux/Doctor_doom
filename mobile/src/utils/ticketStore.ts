import { tr } from '../i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Ticket store for staff chat (RaiseQuery). Every chat is a ticket with an
// id, status and expiry. Retention: a resolved ticket disappears 7 days
// after it was resolved; any ticket inactive for 30 days disappears.
// Pruning runs on load (and the pruned list is persisted back).
// In-memory cache + AsyncStorage persistence; backend sync later.
export type TicketStatus = 'Open' | 'Replied' | 'Resolved';
export type TicketStep =
  | 'category' | 'subject' | 'details'
  | 'rx-upload' | 'rx-confirm' | 'done';

export type TicketMsg = { id: string; from: 'patient' | 'staff' | 'bot'; text: string; at: string };

export type Ticket = {
  id: string;
  category: string;
  subject: string;
  status: TicketStatus;
  step: TicketStep;
  messages: TicketMsg[];
  createdAt: number;
  lastActivityAt: number;
  resolvedAt?: number;
  prescriptionName?: string;
  prescriptionId?: string;
  orderId?: string; assignedTo?: string; preferredLanguage?: 'EN'|'HI';
};

export const isActiveOrderTicket = (t: Ticket) =>
  t.status !== 'Resolved' && !!t.orderId && /prescription order|medicine order/i.test(t.category);
export const activeOrderTicket = (ts: Ticket[], excludeId?: string) =>
  ts.find(t => t.id !== excludeId && isActiveOrderTicket(t));

export const DAY_MS = 24 * 60 * 60 * 1000;
export const RESOLVED_RETENTION_MS = 7 * DAY_MS;
export const INACTIVE_RETENTION_MS = 30 * DAY_MS;

/** When this ticket will disappear if nothing changes. */
export function ticketExpiry(t: Ticket): number {
  const inactiveExpiry = t.lastActivityAt + INACTIVE_RETENTION_MS;
  if (t.status === 'Resolved' && t.resolvedAt) {
    return Math.min(t.resolvedAt + RESOLVED_RETENTION_MS, inactiveExpiry);
  }
  return inactiveExpiry;
}

export function isTicketExpired(t: Ticket, now: number = Date.now()): boolean {
  return ticketExpiry(t) <= now;
}

export const isUntouchedTicket = (t: Ticket) =>
  !t.category && !t.subject && !t.orderId && t.step === 'category' &&
  !t.messages.some(m => m.from !== 'bot');
export function deleteTicket(id: string): void {
  tickets = tickets.filter(t => t.id !== id); persist(); emit();
}

/** Drop resolved tickets older than 7 days and tickets inactive 30+ days. */
export function pruneTickets(list: Ticket[], now: number = Date.now()): Ticket[] {
  return list.filter(t => !isTicketExpired(t, now) && !isUntouchedTicket(t));
}

const KEY = 'careflow_tickets_v1';
const seed = (): Ticket[] => {
  const yesterday = Date.now() - DAY_MS;
  return [{
    id: 'Q-1042', category: 'Prescription Order',
    subject: 'Delivery time for methotrexate order #CF-8924',
    status: 'Replied', step: 'done',
    createdAt: yesterday, lastActivityAt: yesterday,
    messages: [
      { id: 'a', from: 'patient', text: 'Please confirm the expected delivery time today.', at: 'Yesterday' },
      { id: 'b', from: 'staff', text: 'Your order is out for delivery and should reach you by 4:00 PM today. Thank you for checking.', at: 'Yesterday' },
    ],
  }];
};

let tickets: Ticket[] = seed();
let loaded = false;
let dirtyBeforeLoad = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(f => f());

export const readTickets = (): Ticket[] => tickets;
export function subscribeTickets(f: () => void): () => void {
  listeners.add(f);
  return () => { listeners.delete(f); };
}

function persist(): void {
  AsyncStorage.setItem(KEY, JSON.stringify(tickets)).catch(() => undefined);
}

/** Load persisted tickets, pruning expired ones on load. */
export async function loadTickets(): Promise<Ticket[]> {
  if (loaded) {
    const pruned = pruneTickets(tickets);
    if (pruned.length !== tickets.length) { tickets = pruned; persist(); emit(); }
    return tickets;
  }
  loaded = true;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        if (dirtyBeforeLoad) {
          // Keep anything created/updated in-memory before the load finished;
          // in-memory copies win over their persisted versions.
          const known = new Set(tickets.map(t => t.id));
          tickets = [...tickets, ...parsed.filter((t: Ticket) => t && t.id && !known.has(t.id))];
        } else {
          tickets = parsed.filter((t: Ticket) => t && t.id);
        }
      }
    }
  } catch { /* storage unavailable: keep in-memory tickets */ }
  tickets = pruneTickets(tickets);
  persist();
  emit();
  return tickets;
}

function nextTicketId(): string {
  const nums = tickets
    .map(t => parseInt(t.id.replace(/\D/g, ''), 10))
    .filter(n => Number.isFinite(n));
  return `Q-${(nums.length ? Math.max(...nums) : 1042) + 1}`;
}

export function createTicket(firstMessage: TicketMsg): Ticket {
  const now = Date.now();
  const ticket: Ticket = {
    id: nextTicketId(), category: '', subject: '', status: 'Open',
    step: 'category', messages: [firstMessage],
    createdAt: now, lastActivityAt: now,
  };
  if (!loaded) dirtyBeforeLoad = true;
  tickets = [ticket, ...tickets];
  persist();
  emit();
  return ticket;
}

export type RefillRx = { id: string; name: string; dose: string; doctor: string; issued: string; refills: string };
// Order Refill: autofilled chat template carrying the prescription ID,
// sent as the patient's first message in a new prescription-order ticket.
export const refillTemplate = (rx: RefillRx) =>
  `${tr('Order refill request')}\n${tr('Prescription ID')}: ${rx.id}\n${tr('Medicine')}: ${rx.name}\n${tr('Dosage')}: ${tr(rx.dose)}\n${tr('Prescribed by')}: ${rx.doctor}\n${tr(rx.issued)} · ${tr(rx.refills)}\n${tr('Please refill this prescription. Cash on Delivery.')}`;
let pendingOpenTicketId: string | null = null;
export const takePendingOpenTicket = () => { const id = pendingOpenTicketId; pendingOpenTicketId = null; return id; };
export function createRefillTicket(rx: RefillRx, greeting: TicketMsg, patientMsg: TicketMsg, botMsg: TicketMsg): Ticket {
  const now = Date.now();
  const ticket: Ticket = {
    id: nextTicketId(), category: 'Prescription Order',
    subject: `Refill · ${rx.id} · ${rx.name}`, status: 'Open', step: 'rx-confirm',
    messages: [greeting, patientMsg, botMsg],
    createdAt: now, lastActivityAt: now,
    prescriptionName: `${rx.id} · ${rx.name}`, prescriptionId: rx.id,
  };
  if (!loaded) dirtyBeforeLoad = true;
  tickets = [ticket, ...tickets];
  pendingOpenTicketId = ticket.id;
  persist(); emit();
  return ticket;
}

export function updateTicket(next: Ticket): Ticket {
  const stamped: Ticket = { ...next, lastActivityAt: Date.now() };
  if (!loaded) dirtyBeforeLoad = true;
  tickets = tickets.map(t => (t.id === stamped.id ? stamped : t));
  persist();
  emit();
  return stamped;
}
