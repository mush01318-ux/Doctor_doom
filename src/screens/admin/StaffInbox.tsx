// Converted faithfully from the supplied sample UI (7-ef4cba3b.html — Web Staff Patient Query Inbox).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function StaffInbox({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "", reply: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ threadTab: "All (14)", thread: "Alexander Mercer" });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
  // Search/select filtering over the sampled rows ("All …" options match everything).
  const matches = (text: string, ...terms: string[]) =>
    terms.every(t => !t || t.startsWith('All ') || text.toLowerCase().includes(t.toLowerCase()));
  return (
    <div className="min-h-screen w-full bg-background flex flex-row relative text-foreground font-sans overflow-hidden">
      {/* Left Sidebar Navigation (Staff Role) */}
      <aside className="w-64 bg-card border-r border-border flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground"><Icon icon="lucide:activity" className="text-xl" /></div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">CareFlow Staff</h2>
              <p className="text-[10px] text-muted-foreground">Reception &amp; Support Portal</p>
            </div>
          </div>
          {/* Navigation Links */}
          <nav className="p-4 space-y-1"><button data-uxm-link="Web Staff Reception Workspace" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-reception')}><Icon icon="lucide:list" className="text-base" /><span>Reception Queue</span></button><button data-uxm-link="Web Staff Order Fulfillment View" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-fulfillment')}><Icon icon="lucide:shopping-cart" className="text-base" /><span>Order Fulfillment View</span></button><button data-uxm-link="Web Staff Patient Query Inbox" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-secondary text-xs font-semibold transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-inbox')}><Icon icon="lucide:message-circle" className="text-base" /><span className="text-accent-foreground">Patient Query Inbox</span></button><button data-uxm-link="Web Staff Reception Workspace" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => toast('Draft Content Submission — no supplied screen in this set')}><Icon icon="lucide:file" className="text-base" /><span>Draft Content Submission</span></button></nav>
        </div>
        {/* Sidebar Footer / Staff Profile with Custom Avatar */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center gap-3 mb-3">
            {/* Custom Stylized Staff Avatar */}
            <div className="w-9 h-9 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary-foreground font-bold text-xs">SJ</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Sarah Jenkins</h4>
              <p className="text-[10px] text-muted-foreground truncate">Lead Receptionist</p>
            </div>
          </div>
          {/* Quick Role Toggle Button to Admin View */}
          <button data-uxm-link="Web Admin KPI Dashboard" className="w-full mb-2 py-2 bg-primary/10 hover:bg-primary/25 text-primary text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('admin-dashboard')}><Icon icon="lucide:refresh-cw" className="text-sm" /><span className="text-primary-foreground">Switch to Admin View</span></button>
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('selector')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 bg-background flex flex-col overflow-hidden">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm shrink-0">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Web Staff Patient Query Inbox</h1>
            <p className="text-xs text-muted-foreground">Resolve real-time clinical support tickets, appointment rescheduling, and prescription inquiries.</p>
          </div>
          {/* Actions & Language */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all shrink-0" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <button className="px-3.5 py-1.5 bg-secondary text-secondary-foreground text-xs font-semibold rounded-lg hover:bg-secondary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("New support ticket form opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Create Support Ticket</span></button>
          </div>
        </header>
        {/* Workspace Split-Pane Chat Layout */}
        <div className="flex-1 flex flex-row overflow-hidden">
          {/* Left Pane: Thread List */}
          <div className="w-80 border-r border-border bg-card flex flex-col shrink-0 overflow-y-auto">
            {/* Inbox Sub-header search & filters */}
            <div className="p-4 border-b border-border space-y-3">
              <div className="relative"><span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:search" className="text-sm" /></span><input type="text" placeholder="Search chats..." className="w-full pl-9 pr-4 py-1.5 bg-muted text-xs rounded-lg border border-transparent focus:border-secondary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} /></div>
              {/* Filters pills */}
              <div className="flex gap-1 bg-muted p-0.5 rounded-lg text-[10px]"><button onClick={() => { setSelected(s => ({ ...s, threadTab: "All (14)" })); toast("All (14)"); }} className={selected.threadTab === "All (14)" ? "flex-1 py-1 rounded bg-card text-foreground font-semibold shadow-sm cursor-pointer" : "flex-1 py-1 rounded text-muted-foreground hover:text-foreground transition-all cursor-pointer"}>All (14)</button><button onClick={() => { setSelected(s => ({ ...s, threadTab: "Unread (2)" })); toast("Unread (2)"); }} className={selected.threadTab === "Unread (2)" ? "flex-1 py-1 rounded bg-card text-foreground font-semibold shadow-sm cursor-pointer" : "flex-1 py-1 rounded text-muted-foreground hover:text-foreground transition-all cursor-pointer"}>Unread (2)</button><button onClick={() => { setSelected(s => ({ ...s, threadTab: "Resolved" })); toast("Resolved"); }} className={selected.threadTab === "Resolved" ? "flex-1 py-1 rounded bg-card text-foreground font-semibold shadow-sm cursor-pointer" : "flex-1 py-1 rounded text-muted-foreground hover:text-foreground transition-all cursor-pointer"}>Resolved</button></div>
            </div>
            {/* Thread Items List */}
            <div className="divide-y divide-border/60">
              {/* Thread 1: Active Selection */}
              <div onClick={() => { setSelected(s => ({ ...s, thread: "Alexander Mercer" })); toast("Conversation: Alexander Mercer"); }} className={selected.thread === "Alexander Mercer" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Alexander Mercer 2m ago Cardiovascular Reschedule Query New \"Can I reschedule my cardiovascular checkup to 3 PM today?\"", fields.search) && (selected.threadTab === 'All (14)' || (selected.threadTab === 'Unread (2)' && "Alexander Mercer 2m ago Cardiovascular Reschedule Query New \"Can I reschedule my cardiovascular checkup to 3 PM today?\"".includes(' New ')) || (selected.threadTab === 'Resolved' && ("Alexander Mercer 2m ago Cardiovascular Reschedule Query New \"Can I reschedule my cardiovascular checkup to 3 PM today?\"".includes(' Closed ') || done.resolved))) ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Alexander Mercer</span><span className="text-[9px] text-muted-foreground">2m ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[180px]">Cardiovascular Reschedule Query</p>
                  <span className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">New</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Can I reschedule my cardiovascular checkup to 3 PM today?"</p>
              </div>
              {/* Thread 2 */}
              <div onClick={() => { setSelected(s => ({ ...s, thread: "Clara Oswald" })); toast("Conversation: Clara Oswald"); }} className={selected.thread === "Clara Oswald" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Clara Oswald 15m ago Prescription Pickup Status In Progress \"Is my Lipitor prescription order ready for walk-in pickup yet?\"", fields.search) && (selected.threadTab === 'All (14)' || (selected.threadTab === 'Unread (2)' && "Clara Oswald 15m ago Prescription Pickup Status In Progress \"Is my Lipitor prescription order ready for walk-in pickup yet?\"".includes(' New ')) || (selected.threadTab === 'Resolved' && ("Clara Oswald 15m ago Prescription Pickup Status In Progress \"Is my Lipitor prescription order ready for walk-in pickup yet?\"".includes(' Closed ') || done.resolved))) ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Clara Oswald</span><span className="text-[9px] text-muted-foreground">15m ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[180px]">Prescription Pickup Status</p>
                  <span className="bg-amber-500/10 text-amber-600 text-[9px] font-semibold px-1.5 py-0.5 rounded-full">In Progress</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Is my Lipitor prescription order ready for walk-in pickup yet?"</p>
              </div>
              {/* Thread 3 */}
              <div onClick={() => { setSelected(s => ({ ...s, thread: "Alex Carter" })); toast("Conversation: Alex Carter"); }} className={selected.thread === "Alex Carter" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Alex Carter 2h ago Vitals Tracking Issue Replied \"Thank you for confirming. I can see my updated health vitals now.\"", fields.search) && (selected.threadTab === 'All (14)' || (selected.threadTab === 'Unread (2)' && "Alex Carter 2h ago Vitals Tracking Issue Replied \"Thank you for confirming. I can see my updated health vitals now.\"".includes(' New ')) || (selected.threadTab === 'Resolved' && ("Alex Carter 2h ago Vitals Tracking Issue Replied \"Thank you for confirming. I can see my updated health vitals now.\"".includes(' Closed ') || done.resolved))) ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Alex Carter</span><span className="text-[9px] text-muted-foreground">2h ago</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[180px]">Vitals Tracking Issue</p>
                  <span className="bg-tertiary/10 text-tertiary-foreground text-[9px] font-semibold px-1.5 py-0.5 rounded-full">Replied</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Thank you for confirming. I can see my updated health vitals now."</p>
              </div>
              {/* Thread 4 */}
              <div onClick={() => { setSelected(s => ({ ...s, thread: "Marcus Sterling" })); toast("Conversation: Marcus Sterling"); }} className={selected.thread === "Marcus Sterling" ? "p-4 bg-accent/30 border-l-4 border-secondary flex flex-col gap-2 cursor-pointer hover:bg-accent/40 transition-all" : "p-4 flex flex-col gap-2 cursor-pointer hover:bg-muted/30 transition-all"} style={matches("Marcus Sterling Yesterday Billing Discrepancy Closed \"Payment of $150 reconciled successfully with Blue Shield.\"", fields.search) && (selected.threadTab === 'All (14)' || (selected.threadTab === 'Unread (2)' && "Marcus Sterling Yesterday Billing Discrepancy Closed \"Payment of $150 reconciled successfully with Blue Shield.\"".includes(' New ')) || (selected.threadTab === 'Resolved' && ("Marcus Sterling Yesterday Billing Discrepancy Closed \"Payment of $150 reconciled successfully with Blue Shield.\"".includes(' Closed ') || done.resolved))) ? undefined : { display: 'none' }}>
                <div className="flex justify-between items-center"><span className="font-bold text-xs text-foreground">Marcus Sterling</span><span className="text-[9px] text-muted-foreground">Yesterday</span></div>
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-foreground truncate max-w-[180px]">Billing Discrepancy</p>
                  <span className="bg-muted text-muted-foreground text-[9px] font-semibold px-1.5 py-0.5 rounded-full">Closed</span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate leading-relaxed">"Payment of $150 reconciled successfully with Blue Shield."</p>
              </div>
            </div>
          </div>
          {/* Right Pane: Chat Conversation Workspace */}
          <div className="flex-1 bg-background flex flex-col overflow-hidden">
            {/* Active Chat Header */}
            <div className="px-6 py-4 bg-card border-b border-border flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-xs">AM</div>
                <div>
                  <h3 className="font-bold text-sm text-foreground">Alexander Mercer</h3>
                  <p className="text-[10px] text-muted-foreground">Patient ID: PAT-9041 · Blue Shield Standard · +1 (555) 019-3281</p>
                </div>
              </div>
              <div className="flex items-center gap-2"><button className="px-3 py-1.5 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={() => toast("Health profile opened — Alexander Mercer")}><Icon icon="lucide:user" className="text-xs" /><span>View Health Profile</span></button><button className="px-3 py-1.5 bg-tertiary/10 text-tertiary-text hover:bg-tertiary/20 text-xs font-semibold rounded-lg flex items-center gap-1.5 cursor-pointer" onClick={() => { toggleDone('resolved'); toast(done.resolved ? 'Conversation reopened' : 'Conversation marked resolved'); }}><Icon icon="lucide:circle-check" className="text-xs" /><span className="text-tertiary-foreground">{done.resolved ? 'Resolved' : 'Mark Resolved'}</span></button></div>
            </div>
            {/* Chat History Scroll Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {/* Divider: Today */}
              <div className="flex items-center justify-center my-2"><span className="bg-muted px-3 py-1 rounded-full text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Today, Oct 12</span></div>
              {/* Message Left (Patient) */}
              <div className="flex items-start gap-3 max-w-[70%]">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">AM</div>
                <div className="bg-card p-3.5 rounded-xl rounded-tl-none border border-border shadow-sm">
                  <p className="text-xs text-foreground leading-relaxed">Hello support team, I have a cardiology checkup scheduled with Dr. Sarah Jenkins at 10:30 AM tomorrow. However, I have an urgent business meeting that came up. Can I reschedule my cardiology checkup to 3:00 PM tomorrow instead?</p>
                  <span className="text-[9px] text-muted-foreground mt-1.5 block text-right">10:14 AM</span>
                </div>
              </div>
              {/* Message Right (Staff Response) */}
              <div className="flex items-start gap-3 max-w-[70%] ml-auto flex-row-reverse">
                <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">SJ</div>
                <div className="bg-secondary text-secondary-foreground p-3.5 rounded-xl rounded-tr-none shadow-sm">
                  <p className="text-xs leading-relaxed">Hello Alexander! Let me check Dr. Jenkins' schedule for tomorrow afternoon. Yes, we do have a 3:00 PM consultation slot open. I've put a temporary hold on it for you. Would you like me to confirm this change?</p>
                  <span className="text-[9px] opacity-80 mt-1.5 block text-right">10:16 AM</span>
                </div>
              </div>
              {/* Message Left (Patient) */}
              <div className="flex items-start gap-3 max-w-[70%]">
                <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px] shrink-0">AM</div>
                <div className="bg-card p-3.5 rounded-xl rounded-tl-none border border-border shadow-sm">
                  <p className="text-xs text-foreground leading-relaxed">Yes please! Please confirm the 3:00 PM slot. Thank you so much for the quick help!</p>
                  <span className="text-[9px] text-muted-foreground mt-1.5 block text-right">10:17 AM</span>
                </div>
              </div>
            </div>
            {/* Chat Reply Input Area */}
            <div className="p-4 bg-card border-t border-border shrink-0 space-y-3">
              {/* Quick Reply Templates */}
              <div className="flex gap-2 overflow-x-auto pb-1"><span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider shrink-0 flex items-center">Quick Templates:</span><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Appointment Confirmed" })); toast('Canned reply inserted'); }}>"Appointment Confirmed"</button><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Prescription Ready" })); toast('Canned reply inserted'); }}>"Prescription Ready"</button><button className="bg-muted hover:bg-accent text-foreground text-[10px] font-medium px-2.5 py-1 rounded-md shrink-0 transition-all cursor-pointer" onClick={() => { setFields(f => ({ ...f, reply: "Insurance Approved" })); toast('Canned reply inserted'); }}>"Insurance Approved"</button></div>
              {/* Chat Input Form */}
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <input type="text" placeholder="Type your message here to reply to Alexander..." className="w-full bg-muted text-xs px-4 py-3 rounded-lg border border-transparent focus:border-secondary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground" value={fields.reply} onChange={setField('reply')} />
                  <div className="absolute right-3 inset-y-0 flex items-center gap-2 text-muted-foreground"><button className="hover:text-foreground cursor-pointer" aria-label="Attach link" onClick={() => toast("Attach link")}><Icon icon="lucide:link" className="text-sm" /></button><button className="hover:text-foreground cursor-pointer" aria-label="Attach image" onClick={() => toast("Attach image")}><Icon icon="lucide:image" className="text-sm" /></button></div>
                </div>
                <button className="px-5 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg hover:bg-secondary/90 flex items-center gap-2 shadow-sm cursor-pointer" onClick={() => { if (!fields.reply.trim()) { toast('Type a message first'); return; } toast('Reply sent to Alexander Mercer'); setFields(f => ({ ...f, reply: '' })); }}><span>Send</span><Icon icon="lucide:send" className="text-xs" /></button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
