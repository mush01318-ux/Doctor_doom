// Converted faithfully from the supplied sample UI (1-48336d77.html — Web Admin KPI Dashboard).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
// Deviation: the sample's Chart.js <canvas> is replaced with an inline SVG line chart
// preserving its labels (Mon–Sat), series and values (Online Booking / Walk-ins).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function AdminDashboard({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
  // Search/select filtering over the sampled rows ("All …" options match everything).
  const matches = (text: string, ...terms: string[]) =>
    terms.every(t => !t || t.startsWith('All ') || text.toLowerCase().includes(t.toLowerCase()));
  return (
    <div className="min-h-screen w-full bg-background flex flex-row relative text-foreground font-sans overflow-hidden">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-card border-r border-border flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground"><Icon icon="lucide:activity" className="text-xl" /></div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">CareFlow Pro</h2>
              <p className="text-[10px] text-muted-foreground">Clinic Admin Portal</p>
            </div>
          </div>
          {/* Navigation Links */}
          <nav className="p-4 space-y-1"><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-primary text-xs font-semibold transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-dashboard')}><Icon icon="lucide:layout-dashboard" className="text-base" /><span className="text-accent-foreground">Dashboard &amp; Analytics</span></button><button data-uxm-link="Web Admin Patient Directory" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-patients')}><Icon icon="lucide:user" className="text-base" /><span>Patient Directory</span></button><button data-uxm-link="Web Admin Staff Accounts &amp; RBAC" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-staff')}><Icon icon="lucide:shield" className="text-base" /><span>Staff Accounts &amp; RBAC</span></button><button data-uxm-link="Web Admin Medicine Catalogue CMS" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-catalogue')}><Icon icon="lucide:shopping-cart" className="text-base" /><span>Medicine Catalogue CMS</span></button><button data-uxm-link="Web Staff Order Fulfillment View" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-fulfillment')}><Icon icon="lucide:file" className="text-base" /><span>Order Fulfillment Board</span></button><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => toast('System Configuration — no supplied screen in this set')}><Icon icon="lucide:settings" className="text-base" /><span>System Configuration</span></button></nav>
        </div>
        {/* Sidebar Footer / Admin Profile with Custom Avatar */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center gap-3 mb-3">
            {/* Custom Stylized Initials-Based Admin Avatar */}
            <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-foreground font-bold text-xs">DC</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Dr. Carter</h4>
              <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
            </div>
          </div>
          {/* Quick Role Toggle Button to Staff View */}
          <button data-uxm-link="Web Staff Reception Workspace" className="w-full mb-2 py-2 bg-secondary/10 hover:bg-secondary/25 text-secondary text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('staff-reception')}><Icon icon="lucide:refresh-cw" className="text-sm" /><span className="text-secondary-foreground">Switch to Staff View</span></button>
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('selector')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 bg-background flex flex-col overflow-y-auto">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Operational Analytics &amp; KPI Dashboard</h1>
            <p className="text-xs text-muted-foreground">Real-time clinic metrics, staff performance, and system alerts.</p>
          </div>
          {/* Actions & Date Filter */}
          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border"><Icon icon="lucide:calendar" className="text-muted-foreground text-sm" /><span className="text-xs font-medium text-foreground">Today, Oct 12, 2024</span></div>
            <button className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("Emergency slot scheduling opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Schedule Emergency Slot</span></button>
          </div>
        </header>
        {/* Main Content Area */}
        <div className="p-6 space-y-6">
          {/* Summary KPI Cards Grid (High Density) */}
          <div className="grid grid-cols-6 gap-4">
            {/* Card 1: Today's Appointments */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Today's Appts</span><span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Icon icon="lucide:calendar" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">42</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5"><Icon icon="lucide:arrow-up-right" className="text-xs" /> +12% vs yesterday</span>
              </div>
            </div>
            {/* Card 2: Upcoming Appointments */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Upcoming</span><span className="w-7 h-7 rounded-lg bg-accent text-foreground flex items-center justify-center"><Icon icon="lucide:clock" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">184</h3>
                <span className="text-[10px] text-muted-foreground mt-0.5 block">Next 7 days scheduled</span>
              </div>
            </div>
            {/* Card 3: Total Patients */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Total Patients</span><span className="w-7 h-7 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center"><Icon icon="lucide:user" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">3,850</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5"><Icon icon="lucide:arrow-up-right" className="text-xs" /> +4.2% active</span>
              </div>
            </div>
            {/* Card 4: New Registrations */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">New Signups</span><span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center"><Icon icon="lucide:activity" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">18</h3>
                <span className="text-[10px] text-muted-foreground mt-0.5 block">Registered this week</span>
              </div>
            </div>
            {/* Card 5: Pending Medicine Orders */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Pending Orders</span><span className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center"><Icon icon="lucide:shopping-cart" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">24</h3>
                <span className="text-[10px] text-destructive font-semibold mt-0.5 block">8 SLA critical</span>
              </div>
            </div>
            {/* Card 6: Dispatched Orders */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Dispatched</span><span className="w-7 h-7 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center"><Icon icon="lucide:file" className="text-sm" /></span></div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">112</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5"><Icon icon="lucide:arrow-up-right" className="text-xs" /> 98.4% fulfilled</span>
              </div>
            </div>
          </div>
          {/* Dashboard Visual Analytics Section */}
          <div className="grid grid-cols-3 gap-6">
            {/* Core Operations Chart (2/3 width) */}
            <div className="col-span-2 bg-card p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground">Clinic Patient Volume &amp; Appointments</h3>
                  <p className="text-xs text-muted-foreground">Comparative daily summary of walk-ins vs online bookings.</p>
                </div>
                <div className="flex gap-2"><span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground"><span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span> Online Booking</span><span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground"><span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span> Walk-ins</span></div>
              </div>
              {/* Chart Canvas Section */}
              <div className="h-64 overflow-hidden relative"><svg viewBox="0 0 640 256" className="w-full h-full" role="img" aria-label="Clinic patient volume, Monday to Saturday: online bookings 32, 45, 42, 50, 48, 28; walk-ins 15, 20, 18, 25, 22, 12">
              <title>Online Booking vs Walk-ins, Mon–Sat</title>
              {[0, 15, 30, 45, 60].map(v => (
                <g key={v}>
                  <line x1="36" x2="624" y1={216 - v * 3.2} y2={216 - v * 3.2} stroke="#f1f5f9" strokeWidth="1" />
                  <text x="28" y={220 - v * 3.2} textAnchor="end" fontSize="10" fill="#627188">{v}</text>
                </g>
              ))}
              <polyline fill="rgba(2, 132, 199, 0.05)" stroke="none" points="56,216 56,113.6 166,72 276,81.6 386,56 496,62.4 606,126.4 606,216" />
              <polyline fill="rgba(13, 148, 136, 0.05)" stroke="none" points="56,216 56,168 166,152 276,158.4 386,136 496,145.6 606,177.6 606,216" />
              <polyline fill="none" stroke="#0284c7" strokeWidth="2" points="56,113.6 166,72 276,81.6 386,56 496,62.4 606,126.4" />
              <polyline fill="none" stroke="#0d9488" strokeWidth="2" points="56,168 166,152 276,158.4 386,136 496,145.6 606,177.6" />
              {[['Mon', 32, 15], ['Tue', 45, 20], ['Wed', 42, 18], ['Thu', 50, 25], ['Fri', 48, 22], ['Sat', 28, 12]].map(([d, online, walk], i) => (
                <g key={d as string}>
                  <circle cx={56 + i * 110} cy={216 - (online as number) * 3.2} r="3.5" fill="#0284c7"><title>{`Online Booking ${d}: ${online}`}</title></circle>
                  <circle cx={56 + i * 110} cy={216 - (walk as number) * 3.2} r="3.5" fill="#0d9488"><title>{`Walk-ins ${d}: ${walk}`}</title></circle>
                  <text x={56 + i * 110} y="240" textAnchor="middle" fontSize="10" fill="#627188">{d}</text>
                </g>
              ))}
            </svg></div>
            </div>
            {/* Operational Alerts Feed */}
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-sm text-foreground">Operational Alerts</h3>
                  <span className="bg-destructive/10 text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">3 Critical</span>
                </div>
                <div className="space-y-3">
                  {/* Alert 1 */}
                  <div className="flex gap-3 p-2.5 rounded-lg bg-red-500/5 border border-red-500/10">
                    <Icon icon="lucide:circle-alert" className="text-destructive text-lg shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Critical Stock Level: Lipitor 10mg</h5>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Only 15 units remaining in the central pharmacy vault.</p>
                      <span className="text-[9px] text-destructive font-semibold mt-1 inline-block">Action Required</span>
                    </div>
                  </div>
                  {/* Alert 2 */}
                  <div className="flex gap-3 p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/10">
                    <Icon icon="lucide:clock" className="text-amber-600 text-lg shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Dr. Jenkins Appointment Delay</h5>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Cardiac consultations running 15 mins behind schedule today.</p>
                      <span className="text-[9px] text-amber-600 font-semibold mt-1 inline-block">Staff Notified</span>
                    </div>
                  </div>
                  {/* Alert 3 */}
                  <div className="flex gap-3 p-2.5 rounded-lg bg-primary/5 border border-primary/10">
                    <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Server Backup Successful</h5>
                      <p className="text-[10px] text-muted-foreground mt-0.5">All patient clinical records securely archived to HIPAA cloud vault.</p>
                    </div>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all cursor-pointer" onClick={() => toast("Alert logs opened")}>View All Alert Logs</button>
            </div>
          </div>
          {/* Interactive Spaces: Clinic Capacity Meter & Staff Duty Toggles (Fills Empty spaces with high UX density) */}
          <div className="grid grid-cols-3 gap-6">
            {/* Capacity Meter (2/3 width) */}
            <div className="col-span-2 bg-card p-5 rounded-xl border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground">Clinical Department Occupancy &amp; Capacity</h3>
                  <p className="text-xs text-muted-foreground">Real-time room allocation, bed occupancy, and clinical service throughput.</p>
                </div>
                <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> Live System Status</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* Dept 1: Cardiology */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
                  <div className="flex justify-between items-center text-xs mb-1.5"><span className="font-semibold text-foreground">Cardiology Consultations</span><span className="font-bold text-primary">85% Occupied</span></div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">12 active patients · 2 triage beds on standby</p>
                </div>
                {/* Dept 2: Pediatrics */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
                  <div className="flex justify-between items-center text-xs mb-1.5"><span className="font-semibold text-foreground">Pediatrics Wing</span><span className="font-bold text-secondary">40% Occupied</span></div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-secondary h-2 rounded-full" style={{ width: "40%" }}></div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">6 active patients · 9 open rooms</p>
                </div>
                {/* Dept 3: General Medicine */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
                  <div className="flex justify-between items-center text-xs mb-1.5"><span className="font-semibold text-foreground">General Outpatient Desk</span><span className="font-bold text-tertiary">95% Occupied</span></div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-tertiary h-2 rounded-full" style={{ width: "95%" }}></div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">18 waiting in lobby · Urgent walk-ins incoming</p>
                </div>
                {/* Dept 4: Pharmacy Vault */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
                  <div className="flex justify-between items-center text-xs mb-1.5"><span className="font-semibold text-foreground">Pharmacy Dispensation Line</span><span className="font-bold text-amber-600">60% Occupied</span></div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: "60%" }}></div>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">14 prescription orders currently packaging</p>
                </div>
              </div>
            </div>
            {/* Staff Shift Log Toggles (Interactive Segment) */}
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground mb-1">Staff Duty &amp; Shift Logs</h3>
                <p className="text-xs text-muted-foreground mb-4">Toggle staff shift status and track real-time clinical attendance.</p>
                <div className="space-y-3">
                  {/* Staff 1 */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 border border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold text-[10px] flex items-center justify-center">SJ</div>
                      <div>
                        <h5 className="text-xs font-bold text-foreground">Dr. Sarah Jenkins</h5>
                        <p className="text-[9px] text-muted-foreground">Cardiology Lead</p>
                      </div>
                    </div>
                    {/* Interactive Toggle Pill */}
                    <button className={done.duty0 ? "bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer" : "bg-tertiary text-tertiary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer"} onClick={() => { toggleDone('duty0'); toast(done.duty0 ? "Status: On Duty" : "Status: On Break"); }}>{done.duty0 ? "On Break" : "On Duty"}</button>
                  </div>
                  {/* Staff 2 */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 border border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground font-bold text-[10px] flex items-center justify-center">MV</div>
                      <div>
                        <h5 className="text-xs font-bold text-foreground">Dr. Marcus Vance</h5>
                        <p className="text-[9px] text-muted-foreground">Pediatric Specialist</p>
                      </div>
                    </div>
                    {/* Interactive Toggle Pill */}
                    <button className={done.duty1 ? "bg-tertiary text-tertiary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer" : "bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer"} onClick={() => { toggleDone('duty1'); toast(done.duty1 ? "Status: On Break" : "Status: On Duty"); }}>{done.duty1 ? "On Duty" : "On Break"}</button>
                  </div>
                  {/* Staff 3 */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50 border border-border/50">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-indigo-500/10 text-indigo-600 font-bold text-[10px] flex items-center justify-center">RC</div>
                      <div>
                        <h5 className="text-xs font-bold text-foreground">RN Rebecca Cole</h5>
                        <p className="text-[9px] text-muted-foreground">Triage Nurse</p>
                      </div>
                    </div>
                    <button className={done.duty2 ? "bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer" : "bg-tertiary text-tertiary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all cursor-pointer"} onClick={() => { toggleDone('duty2'); toast(done.duty2 ? "Status: On Duty" : "Status: On Break"); }}>{done.duty2 ? "On Break" : "On Duty"}</button>
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all cursor-pointer" onClick={() => onNavigate('admin-staff')}>Manage Staff Roster</button>
            </div>
          </div>
          {/* Recent Appointments & Activity Table */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground">Live Clinical Queue &amp; Payout Reconciliation</h3>
                <p className="text-xs text-muted-foreground">Real-time status of patients currently checking in or completing checkout.</p>
              </div>
              <div className="flex gap-2"><input type="text" placeholder="Search queue..." className="bg-muted text-xs px-3 py-1.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} /><button className="px-3 py-1.5 bg-muted text-foreground text-xs font-semibold rounded-lg hover:bg-accent flex items-center gap-1 cursor-pointer" onClick={() => toast(fields.search ? 'Queue filtered by "' + fields.search + '"' : 'Type in Search queue to filter')}><Icon icon="lucide:funnel" className="text-xs" /> Filter</button></div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-5">Patient Name</th><th className="py-3 px-5">Scheduled Doctor</th><th className="py-3 px-5">Specialty</th><th className="py-3 px-5">Time Slot</th><th className="py-3 px-5">Payment / Billing</th><th className="py-3 px-5">Clinical Status</th><th className="py-3 px-5 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {/* Row 1 */}
                  <tr className="hover:bg-muted/20" style={matches("AC Alex Carter Dr. Sarah Jenkins Cardiology Tomorrow, 10:30 AM Paid ($150.00) Confirmed", fields.search) ? undefined : { display: 'none' }}><td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground flex items-center justify-center font-bold text-[10px]">AC</div>
  <span>Alex Carter</span>
</td><td className="py-3 px-5">Dr. Sarah Jenkins</td><td className="py-3 px-5 text-muted-foreground">Cardiology</td><td className="py-3 px-5">Tomorrow, 10:30 AM</td><td className="py-3 px-5"><span className="inline-flex items-center gap-1 text-tertiary font-medium"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Paid ($150.00)</span></td><td className="py-3 px-5"><span className="bg-primary/10 text-primary-foreground px-2 py-0.5 rounded-full text-[10px] font-semibold">Confirmed</span></td><td className="py-3 px-5 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — AC Alex Carter Dr. Sarah Jenkins Cardiology Tomorr")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                  {/* Row 2 */}
                  <tr className="hover:bg-muted/20" style={matches("EV Eleanor Vance Dr. Marcus Vance Pediatrics Today, 02:15 PM Pending Checkout Checked In", fields.search) ? undefined : { display: 'none' }}><td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
  <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground flex items-center justify-center font-bold text-[10px]">EV</div>
  <span>Eleanor Vance</span>
</td><td className="py-3 px-5">Dr. Marcus Vance</td><td className="py-3 px-5 text-muted-foreground">Pediatrics</td><td className="py-3 px-5">Today, 02:15 PM</td><td className="py-3 px-5"><span className="inline-flex items-center gap-1 text-amber-600 font-medium"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Pending Checkout</span></td><td className="py-3 px-5"><span className="bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-full text-[10px] font-semibold">Checked In</span></td><td className="py-3 px-5 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — EV Eleanor Vance Dr. Marcus Vance Pediatrics Today")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                  {/* Row 3 */}
                  <tr className="hover:bg-muted/20" style={matches("MS Marcus Sterling Dr. Sarah Jenkins Cardiology Today, 09:00 AM Paid ($150.00) Completed", fields.search) ? undefined : { display: 'none' }}><td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
  <div className="w-7 h-7 rounded-full bg-tertiary/10 text-tertiary-foreground flex items-center justify-center font-bold text-[10px]">MS</div>
  <span>Marcus Sterling</span>
</td><td className="py-3 px-5">Dr. Sarah Jenkins</td><td className="py-3 px-5 text-muted-foreground">Cardiology</td><td className="py-3 px-5">Today, 09:00 AM</td><td className="py-3 px-5"><span className="inline-flex items-center gap-1 text-tertiary font-medium"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Paid ($150.00)</span></td><td className="py-3 px-5"><span className="bg-tertiary/10 text-tertiary-foreground px-2 py-0.5 rounded-full text-[10px] font-semibold">Completed</span></td><td className="py-3 px-5 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — MS Marcus Sterling Dr. Sarah Jenkins Cardiology To")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
