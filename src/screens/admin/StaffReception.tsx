// Converted faithfully from the supplied sample UI (3-b49cf4b7.html — Web Staff Reception Workspace).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function StaffReception({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ speciality: "All Specialities", patientName: "", dob: "", gender: "Select", phone: "", clinician: "Select Clinician" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ queueTab: "All Scheduled (18)", priority: "Urgent" });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
  // Search/select filtering over the sampled rows ("All …" options match everything).
  const matches = (text: string, ...terms: string[]) =>
    terms.every(t => !t || t.startsWith('All ') || text.toLowerCase().includes(t.toLowerCase()));
  const submitRegistration = () => {
    if (!fields.patientName.trim() || !fields.phone.trim()) { toast('Enter Patient Name and Mobile Phone Number'); return; }
    toast(fields.patientName + ' registered and added to the queue (' + selected.priority + ')');
    setFields(f => ({ ...f, patientName: '', dob: '', gender: 'Select', phone: '', clinician: 'Select Clinician' }));
  };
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
          <nav className="p-4 space-y-1"><button data-uxm-link="Web Staff Reception Workspace" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-secondary text-xs font-semibold transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-reception')}><Icon icon="lucide:list" className="text-base" /><span className="text-accent-foreground">Reception Queue</span></button><button data-uxm-link="Web Staff Order Fulfillment View" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-fulfillment')}><Icon icon="lucide:shopping-cart" className="text-base" /><span>Order Fulfillment View</span></button><button data-uxm-link="Web Staff Patient Query Inbox" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-inbox')}><Icon icon="lucide:message-circle" className="text-base" /><span>Patient Query Inbox</span></button><button data-uxm-link="Web Staff Reception Workspace" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => toast('Draft Content Submission — no supplied screen in this set')}><Icon icon="lucide:file" className="text-base" /><span>Draft Content Submission</span></button></nav>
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
      <main className="flex-1 bg-background flex flex-col overflow-y-auto">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Reception Desk Queue Workspace</h1>
            <p className="text-xs text-muted-foreground">Manage today's active consultations, walk-ins, and check-in workflows.</p>
          </div>
          {/* Live Stats Counters & Language */}
          <div className="flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all shrink-0" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Checked In</p>
              <p className="text-sm font-bold text-primary">12 Patients</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Waiting Room</p>
              <p className="text-sm font-bold text-amber-600">4 Patients</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Completed Today</p>
              <p className="text-sm font-bold text-tertiary">26 Patients</p>
            </div>
          </div>
        </header>
        {/* Workspace Split Layout */}
        <div className="p-6 grid grid-cols-3 gap-6">
          {/* Daily Appointment Queue & Tabbed Filter (2/3 width) */}
          <div className="col-span-2 space-y-4">
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              {/* Queue Header & Interactive Tabs */}
              <div className="px-5 py-4 border-b border-border space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-sm text-foreground">Active Patient Queue</h3>
                  <div className="flex items-center gap-2"><span className="text-xs text-muted-foreground">Filter Specialty:</span><select className="bg-muted text-xs px-2.5 py-1.5 rounded-lg border border-transparent focus:border-primary focus:outline-none transition-all" value={fields.speciality} onChange={setField('speciality')}><option>All Specialities</option><option>Cardiology</option><option>Pediatrics</option><option>General Medicine</option></select></div>
                </div>
                {/* Interactive Queue Filter Tabs */}
                <div className="flex gap-1.5 bg-muted p-1 rounded-lg"><button onClick={() => { setSelected(s => ({ ...s, queueTab: "All Scheduled (18)" })); toast("All Scheduled (18)"); }} className={selected.queueTab === "All Scheduled (18)" ? "flex-1 py-1.5 rounded-md text-xs font-semibold bg-card text-foreground shadow-sm hover:bg-card/90 transition-all cursor-pointer" : "flex-1 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all cursor-pointer"}>All Scheduled (18)</button><button onClick={() => { setSelected(s => ({ ...s, queueTab: "Waiting Room (4)" })); toast("Waiting Room (4)"); }} className={selected.queueTab === "Waiting Room (4)" ? "flex-1 py-1.5 rounded-md text-xs font-semibold bg-card text-foreground shadow-sm hover:bg-card/90 transition-all cursor-pointer" : "flex-1 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all cursor-pointer"}>Waiting Room (4)</button><button onClick={() => { setSelected(s => ({ ...s, queueTab: "Checked In (12)" })); toast("Checked In (12)"); }} className={selected.queueTab === "Checked In (12)" ? "flex-1 py-1.5 rounded-md text-xs font-semibold bg-card text-foreground shadow-sm hover:bg-card/90 transition-all cursor-pointer" : "flex-1 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all cursor-pointer"}>Checked In (12)</button><button onClick={() => { setSelected(s => ({ ...s, queueTab: "Completed (2)" })); toast("Completed (2)"); }} className={selected.queueTab === "Completed (2)" ? "flex-1 py-1.5 rounded-md text-xs font-semibold bg-card text-foreground shadow-sm hover:bg-card/90 transition-all cursor-pointer" : "flex-1 py-1.5 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-card/50 transition-all cursor-pointer"}>Completed (2)</button></div>
              </div>
              {/* Queue Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-4">Q-No</th><th className="py-3 px-4">Patient Details</th><th className="py-3 px-4">Clinician</th><th className="py-3 px-4">Time</th><th className="py-3 px-4">Attendance Status</th><th className="py-3 px-4 text-right">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs">
                    {/* Patient 1 */}
                    <tr className="hover:bg-muted/20" style={matches("#C-04 AM Alexander Mercer ID: PAT-9041 · Male, 34 Dr. Sarah Jenkins Cardiology 10:30 AM Scheduled Checked In Mark Absent Reschedule", fields.speciality) && (selected.queueTab === 'All Scheduled (18)' || (selected.queueTab === 'Checked In (12)' && true) || (selected.queueTab === 'Waiting Room (4)' && !true) || selected.queueTab === 'Completed (2)' && false) ? undefined : { display: 'none' }}><td className="py-4 px-4 font-mono font-bold text-primary">#C-04</td><td className="py-4 px-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-xs">AM</div>
  <div>
    <p className="font-semibold text-foreground">Alexander Mercer</p>
    <p className="text-[10px] text-muted-foreground">ID: PAT-9041 · Male, 34</p>
  </div>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">Dr. Sarah Jenkins</p>
  <p className="text-[10px] text-primary font-semibold">Cardiology</p>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">10:30 AM</p>
  <p className="text-[10px] text-muted-foreground">Scheduled</p>
</td><td className="py-4 px-4">
  <div className="flex items-center gap-1.5"><button className="px-2.5 py-1 rounded bg-tertiary text-tertiary-foreground text-[10px] font-bold transition-all cursor-pointer" onClick={() => toast('Already checked in — #C-04 AM Alexander Mercer')}>Checked In</button><button className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { toggleDone('absent0'); toast(done.absent0 ? 'Absence cleared' : 'Marked absent'); }}>{done.absent0 ? 'Absent' : 'Mark Absent'}</button></div>
</td><td className="py-4 px-4 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer" onClick={() => toast("Reschedule options opened — #C-04 AM Alexander Mercer ID: PAT-9041 · Male, 34 ")}>Reschedule</button><button className="p-1 rounded hover:bg-destructive/10 text-destructive cursor-pointer" aria-label="Cancel appointment" onClick={() => toast("Cancel appointment — #C-04 AM Alexander Mercer ID: PAT-9041 · Male, 34 ")}><Icon icon="lucide:circle-x" className="text-sm" /></button></div>
</td></tr>
                    {/* Patient 2 */}
                    <tr className="hover:bg-muted/20" style={matches("#C-05 EV Eleanor Vance ID: PAT-8821 · Female, 29 Dr. Marcus Vance Pediatrics 11:00 AM In 15 Mins Check In Mark Absent Reschedule", fields.speciality) && (selected.queueTab === 'All Scheduled (18)' || (selected.queueTab === 'Checked In (12)' && !!done.checkin1) || (selected.queueTab === 'Waiting Room (4)' && !!!done.checkin1) || selected.queueTab === 'Completed (2)' && false) ? undefined : { display: 'none' }}><td className="py-4 px-4 font-mono font-bold text-primary">#C-05</td><td className="py-4 px-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-xs">EV</div>
  <div>
    <p className="font-semibold text-foreground">Eleanor Vance</p>
    <p className="text-[10px] text-muted-foreground">ID: PAT-8821 · Female, 29</p>
  </div>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">Dr. Marcus Vance</p>
  <p className="text-[10px] text-secondary font-semibold">Pediatrics</p>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">11:00 AM</p>
  <p className="text-[10px] text-muted-foreground">In 15 Mins</p>
</td><td className="py-4 px-4">
  <div className="flex items-center gap-1.5"><button className={done.checkin1 ? "px-2.5 py-1 rounded bg-tertiary text-tertiary-foreground text-[10px] font-bold transition-all cursor-pointer" : "px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-tertiary hover:text-tertiary-foreground transition-all cursor-pointer"} onClick={() => { if (!done.checkin1) { toggleDone('checkin1'); toast('Checked in'); } else toast('Already checked in'); }}>{done.checkin1 ? 'Checked In' : 'Check In'}</button><button className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { toggleDone('absent1'); toast(done.absent1 ? 'Absence cleared' : 'Marked absent'); }}>{done.absent1 ? 'Absent' : 'Mark Absent'}</button></div>
</td><td className="py-4 px-4 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer" onClick={() => toast("Reschedule options opened — #C-05 EV Eleanor Vance ID: PAT-8821 · Female, 29 D")}>Reschedule</button><button className="p-1 rounded hover:bg-destructive/10 text-destructive cursor-pointer" aria-label="Cancel appointment" onClick={() => toast("Cancel appointment — #C-05 EV Eleanor Vance ID: PAT-8821 · Female, 29 D")}><Icon icon="lucide:circle-x" className="text-sm" /></button></div>
</td></tr>
                    {/* Patient 3 */}
                    <tr className="hover:bg-muted/20" style={matches("#C-06 MS Marcus Sterling ID: PAT-1204 · Male, 45 Dr. Sarah Jenkins Cardiology 11:30 AM In 45 Mins Check In Mark Absent Reschedule", fields.speciality) && (selected.queueTab === 'All Scheduled (18)' || (selected.queueTab === 'Checked In (12)' && !!done.checkin2) || (selected.queueTab === 'Waiting Room (4)' && !!!done.checkin2) || selected.queueTab === 'Completed (2)' && false) ? undefined : { display: 'none' }}><td className="py-4 px-4 font-mono font-bold text-primary">#C-06</td><td className="py-4 px-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-full bg-tertiary/10 text-tertiary-foreground font-bold flex items-center justify-center text-xs">MS</div>
  <div>
    <p className="font-semibold text-foreground">Marcus Sterling</p>
    <p className="text-[10px] text-muted-foreground">ID: PAT-1204 · Male, 45</p>
  </div>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">Dr. Sarah Jenkins</p>
  <p className="text-[10px] text-primary font-semibold">Cardiology</p>
</td><td className="py-4 px-4">
  <p className="font-medium text-foreground">11:30 AM</p>
  <p className="text-[10px] text-muted-foreground">In 45 Mins</p>
</td><td className="py-4 px-4">
  <div className="flex items-center gap-1.5"><button className={done.checkin2 ? "px-2.5 py-1 rounded bg-tertiary text-tertiary-foreground text-[10px] font-bold transition-all cursor-pointer" : "px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-tertiary hover:text-tertiary-foreground transition-all cursor-pointer"} onClick={() => { if (!done.checkin2) { toggleDone('checkin2'); toast('Checked in'); } else toast('Already checked in'); }}>{done.checkin2 ? 'Checked In' : 'Check In'}</button><button className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { toggleDone('absent2'); toast(done.absent2 ? 'Absence cleared' : 'Marked absent'); }}>{done.absent2 ? 'Absent' : 'Mark Absent'}</button></div>
</td><td className="py-4 px-4 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer" onClick={() => toast("Reschedule options opened — #C-06 MS Marcus Sterling ID: PAT-1204 · Male, 45 D")}>Reschedule</button><button className="p-1 rounded hover:bg-destructive/10 text-destructive cursor-pointer" aria-label="Cancel appointment" onClick={() => toast("Cancel appointment — #C-06 MS Marcus Sterling ID: PAT-1204 · Male, 45 D")}><Icon icon="lucide:circle-x" className="text-sm" /></button></div>
</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* Quick Patient Registration & Walk-In Intake Form (1/3 width) */}
          <div className="space-y-6">
            {/* Walk-In Intake Form */}
            <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground">Quick Walk-In Registration</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Quickly register and queue a walk-in patient immediately.</p>
              </div>
              <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); submitRegistration(); }}>
                <div><label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Patient Name</label><input type="text" placeholder="First &amp; Last Name" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground" value={fields.patientName} onChange={setField('patientName')} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Date of Birth</label><input type="date" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.dob} onChange={setField('dob')} /></div>
                  <div><label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Gender</label><select className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.gender} onChange={setField('gender')}><option>Select</option><option>Male</option><option>Female</option><option>Other</option></select></div>
                </div>
                <div><label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Mobile Phone Number</label><input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground" value={fields.phone} onChange={setField('phone')} /></div>
                <div><label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Assign Clinician &amp; Specialty</label><select className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.clinician} onChange={setField('clinician')}><option>Select Clinician</option><option>Dr. Sarah Jenkins (Cardiology)</option><option>Dr. Marcus Vance (Pediatrics)</option></select></div>
                <div>
                  <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Queue Priority</label>
                  <div className="grid grid-cols-3 gap-2"><button type="button" onClick={() => { setSelected(s => ({ ...s, priority: "Routine" })); toast('Priority: Routine'); }} className={"py-1.5 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent transition-all cursor-pointer" + (selected.priority === "Routine" ? ' ring-2 ring-primary' : '')}>Routine</button><button type="button" onClick={() => { setSelected(s => ({ ...s, priority: "Urgent" })); toast('Priority: Urgent'); }} className={"py-1.5 rounded-lg border border-transparent bg-amber-500/10 text-amber-600 font-semibold text-center text-xs transition-all cursor-pointer" + (selected.priority === "Urgent" ? ' ring-2 ring-primary' : '')}>Urgent</button><button type="button" onClick={() => { setSelected(s => ({ ...s, priority: "Stat / Emerg" })); toast('Priority: Stat / Emerg'); }} className={"py-1.5 rounded-lg border border-transparent bg-red-500/10 text-red-500 font-semibold text-center text-xs transition-all cursor-pointer" + (selected.priority === "Stat / Emerg" ? ' ring-2 ring-primary' : '')}>Stat / Emerg</button></div>
                </div>
                <div className="pt-2"><button type="button" className="w-full py-2.5 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg hover:bg-secondary/90 text-center transition-all shadow-sm cursor-pointer" onClick={() => submitRegistration()}>Register &amp; Add to Queue</button></div>
              </form>
            </div>
            {/* Quick Patient Query Chat Inbox */}
            <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground">Patient Query Inbox</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Clinical support questions requiring staff dispatch.</p>
                </div>
                <span className="bg-red-500/10 text-red-500 text-[10px] font-bold px-2 py-0.5 rounded-full">2 New</span>
              </div>
              {/* Messages list */}
              <div className="space-y-3">
                {/* Msg 1 */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/50 hover:bg-muted/60 transition-all">
                  <div className="flex justify-between items-center mb-1"><span className="font-bold text-xs text-foreground">Alexander Mercer</span><span className="text-[9px] text-muted-foreground">2m ago</span></div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">"Can I reschedule my cardiovascular checkup to 3 PM today?"</p>
                  <div className="mt-2 flex gap-1"><button className="bg-secondary text-secondary-foreground text-[9px] font-bold px-2 py-1 rounded hover:opacity-90 transition-all cursor-pointer" onClick={() => toast("Approved")}>Approve</button><button className="bg-muted hover:bg-accent text-foreground text-[9px] font-medium px-2 py-1 rounded transition-all cursor-pointer" onClick={() => toast("Reply box focused — type your reply")}>Reply</button></div>
                </div>
                {/* Msg 2 */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/50 hover:bg-muted/60 transition-all">
                  <div className="flex justify-between items-center mb-1"><span className="font-bold text-xs text-foreground">Clara Oswald</span><span className="text-[9px] text-muted-foreground">15m ago</span></div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">"Is my Lipitor prescription order ready for walk-in pickup yet?"</p>
                  <div className="mt-2 flex gap-1"><button className="bg-secondary text-secondary-foreground text-[9px] font-bold px-2 py-1 rounded hover:opacity-90 transition-all cursor-pointer" onClick={() => toast("Marked ready")}>Confirm Ready</button><button className="bg-muted hover:bg-accent text-foreground text-[9px] font-medium px-2 py-1 rounded transition-all cursor-pointer" onClick={() => toast("Reply box focused — type your reply")}>Reply</button></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
