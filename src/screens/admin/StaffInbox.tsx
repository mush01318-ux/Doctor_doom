// Converted faithfully from the supplied sample UI (7-ef4cba3b.html — Web Staff Patient Query Inbox).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { AdminNav, StaffNav } from './PortalNav';
import { loadQueries, peekPendingOpenQuery, queryCounts, setPendingOpenQuery, updateQuery } from '../../utils/queryStore';
import type { PatientQuery, QueryStatus } from '../../utils/queryStore';
import { QueryStatusBadge } from '../../components/PatientQueriesCard';

// Signed-in staff member for "Assign to me" (matches the sidebar profile).
const STAFF_NAME = 'Sarah Jenkins';
// The four sampled threads, mapped onto query statuses for the filter pills.
const SAMPLE_COUNTS: Record<QueryStatus, number> = { Open: 2, Replied: 1, Resolved: 1 };

export default function StaffInbox({ onNavigate, toast, portal = 'staff', readOnly }: {
  onNavigate: (s: string) => void; toast: (m: string) => void;
  portal?: 'staff' | 'admin'; readOnly?: boolean;
}) {
  const isAdmin = portal === 'admin';
  // Admin gets a read-only oversight view: no reply / assign / resolve.
  const isReadOnly = readOnly ?? isAdmin;
  const [fields, setFields] = useState<Record<string, string>>({ search: "", reply: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ threadTab: "All", thread: "Alexander Mercer" });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
  // Queries raised from the patient App surface (same-browser demo store).
  // Selecting one shows it in the chat pane; sending a reply writes back
  // to the store so it appears in the patient's My Queries thread.
  const [appQueries, setAppQueries] = useState<PatientQuery[]>(loadQueries);
  // Dashboard handoff: a clicked Patient Queries row opens its thread here.
  const [appSelectedId, setAppSelectedId] = useState<string | null>(
    () => peekPendingOpenQuery(loadQueries()));
  useEffect(() => { setPendingOpenQuery(null); }, []);
  const appSelected = appQueries.find(q => q.id === appSelectedId) || null;
  const counts = queryCounts(appQueries);
  const tabCount = (tab: string) => tab === 'All'
    ? counts.total + SAMPLE_COUNTS.Open + SAMPLE_COUNTS.Replied + SAMPLE_COUNTS.Resolved
    : counts[tab as QueryStatus] + SAMPLE_COUNTS[tab as QueryStatus];
  const sendAppReply = () => {
    if (!appSelected || isReadOnly) return;
    if (!fields.reply.trim()) { toast('Type a message first'); return; }
    // Replying marks the query Replied, unless it is already Resolved.
    setAppQueries(updateQuery(appQueries, appSelected.id, {
      reply: fields.reply.trim(),
      status: appSelected.status === 'Resolved' ? 'Resolved' : 'Replied',
    }));
    setFields(f => ({ ...f, reply: '' }));
    toast(`Reply sent — visible in the patient's app (${appSelected.id})`);
  };
  const assignToMe = () => {
    if (!appSelected || isReadOnly) return;
    setAppQueries(updateQuery(appQueries, appSelected.id, { assignedTo: STAFF_NAME }));
    toast(`Assigned to you (${appSelected.id})`);
  };
  const resolveQuery = () => {
    if (!appSelected || isReadOnly) return;
    setAppQueries(updateQuery(appQueries, appSelected.id, { status: 'Resolved' }));
    toast(`Resolved — status visible in the patient's app (${appSelected.id})`);
  };
  const reopenQuery = () => {
    if (!appSelected || isReadOnly) return;
    setAppQueries(updateQuery(appQueries, appSelected.id,
      { status: appSelected.reply ? 'Replied' : 'Open' }));
    toast(`Reopened (${appSelected.id})`);
  };
  // Search/select filtering over the sampled rows ("All …" options match everything).
  const matches = (text: string, ...terms: string[]) =>
    terms.every(t => !t || t.startsWith('All ') || text.toLowerCase().includes(t.toLowerCase()));
  return (
    <div className="min-h-screen md:h-screen w-full bg-background flex flex-col md:flex-row relative text-foreground font-sans md:overflow-hidden">
      {/* Left Sidebar Navigation (Staff Role) */}
      <aside className="w-full md:w-56 lg:w-64 bg-card border-b md:border-b-0 md:border-r border-border flex flex-col justify-between md:shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg ${isAdmin ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'} flex items-center justify-center`}><Icon icon="lucide:activity" className="text-xl" /></div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">{isAdmin ? 'CareFlow Pro' : 'CareFlow Staff'}</h2>
              <p className="text-[10px] text-muted-foreground">{isAdmin ? 'Clinic Admin Portal' : 'Staff Portal'}</p>
            </div>
          </div>
          {/* Navigation Links */}
          {isAdmin ? <AdminNav active="admin-inbox" onNavigate={onNavigate} toast={toast} /> : <StaffNav active="staff-inbox" onNavigate={onNavigate} toast={toast} />}
        </div>
        {/* Sidebar Footer / Staff Profile with Custom Avatar */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="hidden md:flex items-center gap-3 mb-3">
            {/* Custom Stylized Staff Avatar */}
            <div className="w-9 h-9 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary-foreground font-bold text-xs">{isAdmin ? 'DC' : 'SJ'}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">{isAdmin ? 'Dr. Carter' : STAFF_NAME}</h4>
              <p className="text-[10px] text-muted-foreground truncate">{isAdmin ? 'Super Administrator' : 'Lead Receptionist'}</p>
            </div>
          </div>
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 min-h-10 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate(isAdmin ? 'admin-logout' : 'staff-logout')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 min-w-0 w-full min-h-0 bg-background flex flex-col overflow-y-auto lg:overflow-hidden">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10 shadow-sm shrink-0">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">{isAdmin ? 'Patient Query Inbox' : 'Web Staff Patient Query Inbox'}</h1>
            <p className="text-xs text-muted-foreground">{isReadOnly ? 'Read-only oversight of patient queries — replies, assignment and resolution stay with staff.' : 'Resolve real-time clinical support tickets, appointment rescheduling, and prescription inquiries.'}</p>
          </div>
          {/* Actions & Language */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 bg-muted px-3 py-2 min-h-10 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all shrink-0" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            {!isReadOnly && <button className="px-3.5 py-2 min-h-10 bg-secondary text-secondary-foreground text-xs font-semibold rounded-lg hover:bg-secondary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("New support ticket form opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Create Support Ticket</span></button>}
          </div>
        </header>
        {/* Workspace Split-Pane Chat Layout */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row lg:overflow-hidden">
          {/* Left Pane: Thread List */}
          <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-border bg-card flex flex-col lg:shrink-0 max-h-[45vh] lg:max-h-none overflow-y-auto">
            {/* Inbox Sub-header search & filters */}
            <div className="p-4 border-b border-border space-y-3">
              <div className="relative"><span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:search" className="text-sm" /></span><input type="text" placeholder="Search chats..." className="w-full pl-9 pr-4 py-2 min-h-10 bg-muted text-xs rounded-lg border border-transparent focus:border-secondary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} /></div>
              {/* Filters pills */}
              <div className="flex gap-1 bg-muted p-0.5 rounded-lg text-[10px]">{['All', 'Open', 'Replied', 'Resolved'].map(tab => (
                <button key={tab} onClick={() => { setSelected(sel => ({ ...sel, threadTab: tab })); toast(`${tab} (${tabCount(tab)})`); }}
                  className={selected.threadTab === tab ? "flex-1 py-1 min-h-10 rounded bg-card text-foreground font-semibold shadow-sm cursor-pointer" : "flex-1 py-1 min-h-10 rounded text-muted-foreground hover:text-foreground transition-all cursor-pointer"}>
                  {tab} ({tabCount(tab)})
                </button>
              ))}</div>
            </div>
            {/* Thread Items List */}
            <div className="divide-y divide-border/60">
              {/* Queries raised from the patient app (demo store) */}
              {appQueries.map(q => (
                <div key={q.id} onClick={() => { setAppSelectedId(q.id); toast(`Conversation: Alex Carter (${q.id})`); }}
                  className={appSelectedId === q.id ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"}
                  style={matches(`Alex Carter ${q.subject} ${q.message} ${q.status} ${q.assignedTo || ''}`, fields.search) && (selected.threadTab === 'All' || selected.threadTab === q.status) ? undefined : { display: 'none' }}>
                  <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Alex Carter</span><span className="text-[9px] text-muted-foreground">{q.when}</span></div>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-semibold text-foreground truncate max-w-[55vw] lg:max-w-[180px]">{q.subject}</p>
                    <QueryStatusBadge status={q.status} />
                  </div>
                  <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"{q.message}"</p>
                  {q.assignedTo && <p className="text-[9px] text-muted-foreground flex items-center gap-1"><Icon icon="lucide:user-check" className="text-[10px]" />Assigned to {q.assignedTo}</p>}
                </div>
              ))}
              {/* Thread 1: Active Selection */}
              <div onClick={() => { setAppSelectedId(null); setSelected(s => ({ ...s, thread: "Alexander Mercer" })); toast("Conversation: Alexander Mercer"); }} className={selected.thread === "Alexander Mercer" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Alexander Mercer 2m ago Cardiovascular Reschedule Query New \"Can I reschedule my cardiovascular checkup to 3 PM today?\"", fields.search) && (selected.threadTab === 'All' || selected.threadTab === 'Open') ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Alexander Mercer</span><span className="text-[9px] text-muted-foreground">2m ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[55vw] lg:max-w-[180px]">Cardiovascular Reschedule Query</p>
                  <span className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">New</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Can I reschedule my cardiovascular checkup to 3 PM today?"</p>
              </div>
              {/* Thread 2 */}
              <div onClick={() => { setAppSelectedId(null); setSelected(s => ({ ...s, thread: "Clara Oswald" })); toast("Conversation: Clara Oswald"); }} className={selected.thread === "Clara Oswald" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Clara Oswald 15m ago Prescription Pickup Status In Progress \"Is my Lipitor prescription order ready for walk-in pickup yet?\"", fields.search) && (selected.threadTab === 'All' || selected.threadTab === 'Open') ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Clara Oswald</span><span className="text-[9px] text-muted-foreground">15m ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[55vw] lg:max-w-[180px]">Prescription Pickup Status</p>
                  <span className="bg-amber-500/10 text-amber-600 text-[9px] font-semibold px-1.5 py-0.5 rounded-full">In Progress</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Is my Lipitor prescription order ready for walk-in pickup yet?"</p>
              </div>
              {/* Thread 3 */}
              <div onClick={() => { setAppSelectedId(null); setSelected(s => ({ ...s, thread: "Alex Carter" })); toast("Conversation: Alex Carter"); }} className={selected.thread === "Alex Carter" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Alex Carter 2h ago Vitals Tracking Issue Replied \"Thank you for confirming. I can see my updated health vitals now.\"", fields.search) && (selected.threadTab === 'All' || selected.threadTab === 'Replied') ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Alex Carter</span><span className="text-[9px] text-muted-foreground">2h ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[55vw] lg:max-w-[180px]">Vitals Tracking Issue</p>
                  <span className="bg-tertiary/10 text-tertiary-foreground text-[9px] font-semibold px-1.5 py-0.5 rounded-full">Replied</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Thank you for confirming. I can see my updated health vitals now."</p>
              </div>
              {/* Thread 4 */}
              <div onClick={() => { setAppSelectedId(null); setSelected(s => ({ ...s, thread: "Marcus Sterling" })); toast("Conversation: Marcus Sterling"); }} className={selected.thread === "Marcus Sterling" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Marcus Sterling Yesterday Billing Discrepancy Closed \"Payment of ₹800 reconciled successfully with Blue Shield.\"", fields.search) && (selected.threadTab === 'All' || selected.threadTab === 'Resolved') ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Marcus Sterling</span><span className="text-[9px] text-muted-foreground">Yesterday</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[55vw] lg:max-w-[180px]">Billing Discrepancy</p>
                  <span className="bg-muted text-muted-foreground text-[9px] font-semibold px-1.5 py-0.5 rounded-full">Closed</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Payment of ₹800 reconciled successfully with Blue Shield."</p>
              </div>
            </div>
          </div>
          {/* Right Pane: Chat Conversation Workspace */}
          <div className="flex-1 min-w-0 bg-background flex flex-col lg:overflow-hidden">
            {/* Active Chat Header */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 bg-card border-b border-border flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-xs">{appSelected ? 'AC' : 'AM'}</div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">{appSelected ? 'Alex Carter' : 'Alexander Mercer'}</h3>
                  <p className="text-[10px] text-muted-foreground">{appSelected ? `${appSelected.id} · ${appSelected.category} · Raised from patient app${appSelected.assignedTo ? ` · Assigned to ${appSelected.assignedTo}` : ' · Unassigned'}` : 'Patient ID: PAT-9041 · Blue Shield Standard · +1 (555) 019-3281'}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {appSelected && <QueryStatusBadge status={appSelected.status} />}
                <button className="px-3 py-2 min-h-10 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={() => toast(`Health profile opened — ${appSelected ? 'Alex Carter' : 'Alexander Mercer'}`)}><Icon icon="lucide:user" className="text-xs" /><span>View Health Profile</span></button>
                {appSelected ? (!isReadOnly && (<>
                  {appSelected.assignedTo === STAFF_NAME
                    ? <span className="px-3 py-2 min-h-10 bg-secondary/10 text-secondary-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5"><Icon icon="lucide:user-check" className="text-xs" /><span>Assigned to me</span></span>
                    : <button className="px-3 py-2 min-h-10 bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={assignToMe}><Icon icon="lucide:user-plus" className="text-xs" /><span>Assign to me</span></button>}
                  {appSelected.status === 'Resolved'
                    ? <button className="px-3 py-2 min-h-10 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={reopenQuery}><Icon icon="lucide:rotate-ccw" className="text-xs" /><span>Reopen</span></button>
                    : <button className="px-3 py-2 min-h-10 bg-tertiary/10 hover:bg-tertiary/20 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={resolveQuery}><Icon icon="lucide:circle-check" className="text-xs" /><span className="text-tertiary-foreground">Resolve</span></button>}
                </>)) : (!isReadOnly &&
                  <button className="px-3 py-2 min-h-10 bg-tertiary/10 text-tertiary-text hover:bg-tertiary/20 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={() => { toggleDone('resolved'); toast(done.resolved ? 'Conversation reopened' : 'Conversation marked resolved'); }}><Icon icon="lucide:circle-check" className="text-xs" /><span className="text-tertiary-foreground">{done.resolved ? 'Resolved' : 'Mark Resolved'}</span></button>)}
              </div>
            </div>
            {/* Chat History Scroll Area */}
            {appSelected ? (
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              <div className="flex items-center justify-center my-2"><span className="bg-muted px-3 py-1 rounded-full text-[9px] font-bold text-muted-foreground uppercase tracking-wider">{appSelected.when}</span></div>
              {appSelected.status === 'Resolved' && (
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-tertiary-foreground bg-tertiary/10 border border-tertiary/20 rounded-lg px-3 py-2">
                <Icon icon="lucide:circle-check" className="text-sm" />
                <span>This query is resolved{appSelected.assignedTo ? ` · handled by ${appSelected.assignedTo}` : ''}</span>
              </div>
              )}
              <div className="flex items-start gap-3 max-w-[88%] sm:max-w-[70%]">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">AC</div>
                <div className="bg-card p-3.5 rounded-xl rounded-tl-none border border-border shadow-sm">
                  <p className="text-xs font-bold text-foreground">{appSelected.subject}</p>
                  <p className="text-xs text-foreground leading-relaxed mt-1">{appSelected.message}</p>
                </div>
              </div>
              {appSelected.reply && (
              <div className="flex items-start gap-3 max-w-[88%] sm:max-w-[70%] ml-auto flex-row-reverse">
                <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">SJ</div>
                <div className="bg-secondary text-secondary-foreground p-3.5 rounded-xl rounded-tr-none shadow-sm">
                  <p className="text-xs leading-relaxed">{appSelected.reply}</p>
                </div>
              </div>
              )}
            </div>
            ) : (
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              {/* Divider: Today */}
              <div className="flex items-center justify-center my-2"><span className="bg-muted px-3 py-1 rounded-full text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Today, Oct 12</span></div>
              {/* Message Left (Patient) */}
              <div className="flex items-start gap-3 max-w-[88%] sm:max-w-[70%]">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">AM</div>
                <div className="bg-card p-3.5 rounded-xl rounded-tl-none border border-border shadow-sm">
                  <p className="text-xs text-foreground leading-relaxed">Hello support team, I have a cardiology checkup scheduled with Dr. Sarah Jenkins at 10:30 AM tomorrow. However, I have an urgent business meeting that came up. Can I reschedule my cardiology checkup to 3:00 PM tomorrow instead?</p>
                  <span className="text-[9px] text-muted-foreground mt-1.5 block text-right">10:14 AM</span>
                </div>
              </div>
              {/* Message Right (Staff Response) */}
              <div className="flex items-start gap-3 max-w-[88%] sm:max-w-[70%] ml-auto flex-row-reverse">
                <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">SJ</div>
                <div className="bg-secondary text-secondary-foreground p-3.5 rounded-xl rounded-tr-none shadow-sm">
                  <p className="text-xs leading-relaxed">Hello Alexander! Let me check Dr. Jenkins' schedule for tomorrow afternoon. Yes, we do have a 3:00 PM consultation slot open. I've put a temporary hold on it for you. Would you like me to confirm this change?</p>
                  <span className="text-[9px] opacity-80 mt-1.5 block text-right">10:16 AM</span>
                </div>
              </div>
              {/* Message Left (Patient) */}
              <div className="flex items-start gap-3 max-w-[88%] sm:max-w-[70%]">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">AM</div>
                <div className="bg-card p-3.5 rounded-xl rounded-tl-none border border-border shadow-sm">
                  <p className="text-xs text-foreground leading-relaxed">Yes please! Please confirm the 3:00 PM slot. Thank you so much for the quick help!</p>
                  <span className="text-[9px] text-muted-foreground mt-1.5 block text-right">10:17 AM</span>
                </div>
              </div>
            </div>
            )}
            {/* Chat Reply Input Area (read-only notice in the admin view) */}
            {isReadOnly ? (
            <div className="p-4 bg-card border-t border-border shrink-0">
              <p className="text-xs text-muted-foreground flex items-center gap-2"><Icon icon="lucide:eye" className="text-sm shrink-0" /><span>Read-only admin view — staff reply, assign and resolve from the Staff Portal inbox.</span></p>
            </div>
            ) : (
            <div className="p-4 bg-card border-t border-border shrink-0 space-y-3">
              {/* Quick Reply Templates */}
              <div className="flex gap-2 overflow-x-auto pb-1"><span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider shrink-0 flex items-center">Quick Templates:</span><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Appointment Confirmed" })); toast('Canned reply inserted'); }}>"Appointment Confirmed"</button><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Prescription Ready" })); toast('Canned reply inserted'); }}>"Prescription Ready"</button><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Insurance Approved" })); toast('Canned reply inserted'); }}>"Insurance Approved"</button></div>
              {/* Chat Input Form */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input type="text" placeholder={appSelected ? "Type your message here to reply to Alex..." : "Type your message here to reply to Alexander..."} className="w-full bg-muted text-xs px-4 py-3 rounded-lg border border-transparent focus:border-secondary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground" value={fields.reply} onChange={setField('reply')} />
                  <div className="absolute right-3 inset-y-0 flex items-center gap-2 text-muted-foreground"><button className="hover:text-foreground cursor-pointer" aria-label="Attach link" onClick={() => toast("Attach link")}><Icon icon="lucide:link" className="text-sm" /></button><button className="hover:text-foreground cursor-pointer" aria-label="Attach image" onClick={() => toast("Attach image")}><Icon icon="lucide:image" className="text-sm" /></button></div>
                </div>
                <button className="px-5 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg hover:bg-secondary/90 flex items-center gap-2 shadow-sm cursor-pointer" onClick={() => { if (appSelected) { sendAppReply(); return; } if (!fields.reply.trim()) { toast('Type a message first'); return; } toast('Reply sent to Alexander Mercer'); setFields(f => ({ ...f, reply: '' })); }}><span>Send</span><Icon icon="lucide:send" className="text-xs" /></button>
              </div>
            </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
