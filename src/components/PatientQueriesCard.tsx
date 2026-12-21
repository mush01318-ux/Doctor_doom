// Patient Queries summary card shared by the Staff reception home and the
// Admin dashboard. Reads the same demo store as the patient app / Staff
// Inbox (queryStore), so counts and the latest list are live for this
// browser. Clicking a row hands the query id to the inbox via
// OPEN_QUERY_KEY and navigates there; "View inbox" opens it unselected.
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { loadQueries, queryCounts, setPendingOpenQuery } from '../utils/queryStore';
import type { PatientQuery, QueryStatus } from '../utils/queryStore';

export function QueryStatusBadge({ status }: { status: QueryStatus }) {
  const cls = status === 'Open'
    ? 'bg-red-500 text-white'
    : status === 'Replied'
      ? 'bg-tertiary/10 text-tertiary-foreground'
      : 'bg-muted text-muted-foreground';
  return (
    <span className={`${cls} text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0 inline-flex items-center gap-0.5`}>
      {status === 'Resolved' && <Icon icon="lucide:circle-check" className="text-[9px]" />}
      {status}
    </span>
  );
}

export default function PatientQueriesCard({ onNavigate, inboxKey }: {
  onNavigate: (s: string) => void;
  inboxKey: 'staff-inbox' | 'admin-inbox';
}) {
  const [queries] = useState<PatientQuery[]>(loadQueries);
  const counts = queryCounts(queries);
  const latest = queries.slice(0, 3);
  const openInbox = (id: string | null) => {
    setPendingOpenQuery(id);
    onNavigate(inboxKey);
  };
  return (
    <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-heading font-bold text-sm text-foreground">Patient Queries</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Clinical support questions from the patient app.</p>
        </div>
        <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0">
          {counts.Open} New
        </span>
      </div>
      {/* Counts by status */}
      <div className="grid grid-cols-3 gap-2 text-center">
        {(['Open', 'Replied', 'Resolved'] as QueryStatus[]).map(s => (
          <button key={s} onClick={() => openInbox(null)}
            className="bg-muted/50 border border-border rounded-lg px-2 py-2 min-h-10 cursor-pointer hover:bg-accent transition-all">
            <p className={`text-sm font-bold ${s === 'Open' ? 'text-red-500' : s === 'Replied' ? 'text-tertiary' : 'text-muted-foreground'}`}>{counts[s]}</p>
            <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">{s}</p>
          </button>
        ))}
      </div>
      {/* Latest queries */}
      <div className="space-y-3">
        {latest.map(q => (
          <button key={q.id} onClick={() => openInbox(q.id)}
            className="w-full text-left p-3 bg-muted/40 rounded-lg border border-border/50 hover:bg-muted/60 transition-all cursor-pointer">
            <div className="flex justify-between items-center gap-2 mb-1">
              <span className="font-bold text-xs text-foreground truncate">{q.subject}</span>
              <QueryStatusBadge status={q.status} />
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed truncate">"{q.message}"</p>
            <p className="text-[9px] text-muted-foreground mt-1">
              {q.id} · {q.category} · {q.when}
              {q.assignedTo ? ` · Assigned to ${q.assignedTo}` : ''}
            </p>
          </button>
        ))}
        {latest.length === 0 && <p className="text-xs text-muted-foreground">No patient queries yet.</p>}
      </div>
      <button onClick={() => openInbox(null)}
        className="w-full py-2 min-h-10 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer">
        <Icon icon="lucide:message-circle" className="text-sm" />
        <span>View Patient Query Inbox</span>
      </button>
    </div>
  );
}
