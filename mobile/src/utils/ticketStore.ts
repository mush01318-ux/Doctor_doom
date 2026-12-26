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
  orderId?: string;
};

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

/** Drop resolved tickets older than 7 days and tickets inactive 30+ days. */
export function pruneTickets(list: Ticket[], now: number = Date.now()): Ticket[] {
  return list.filter(t => !isTicketExpired(t, now));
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

export function updateTicket(next: Ticket): Ticket {
  const stamped: Ticket = { ...next, lastActivityAt: Date.now() };
  if (!loaded) dirtyBeforeLoad = true;
  tickets = tickets.map(t => (t.id === stamped.id ? stamped : t));
  persist();
  emit();
  return stamped;
}
