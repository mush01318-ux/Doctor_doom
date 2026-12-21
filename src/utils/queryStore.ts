// Shared demo store for patient queries (web only).
// The App surface and the Staff Inbox run in the same browser for the
// demonstration, so a query raised in the app must be visible to staff
// and a staff reply must be visible back in the app. localStorage is the
// demo transport; the real flow connects to the backend support module
// later (alp engagement/support) — no PHI beyond what the demo user types.
export type QueryStatus = 'Open' | 'Replied' | 'Resolved';

export type PatientQuery = {
  id: string;
  category: string;
  subject: string;
  message: string;
  status: QueryStatus;
  when: string;
  reply?: string;
  assignedTo?: string;
};

const KEY = 'careflow_patient_queries';

// Handoff key: dashboards (staff reception / admin) set this before
// navigating to the inbox, and StaffInbox reads it on mount (then clears) so
// the clicked query's thread opens directly.
export const OPEN_QUERY_KEY = 'careflow_open_query_id';

export const SEED_QUERIES: PatientQuery[] = [
  {
    id: 'Q-1042', category: 'Medicine Order',
    subject: 'Delivery time for order #CF-8924',
    message: 'Please confirm the expected delivery time today.',
    status: 'Replied', when: 'Yesterday',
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
    return Array.isArray(parsed) && parsed.length ? parsed.map(normalize) : SEED_QUERIES;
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
  const next = queries.map(q => (q.id === id ? { ...q, ...patch } : q));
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
