import { Icon } from '@iconify/react';
import { useEffect } from 'react';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied sample HTML (see frontend/ in repo).
export default function WebAdminKPIDashboard({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  useEffect(() => {
    const el = document.getElementById('clinicPerformanceChart') as HTMLCanvasElement | null;
    if (!el) return;
    const chart = new Chart(el.getContext('2d')!, {
      type: 'line',
      data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat'], datasets: [
        { label: 'Online Booking', data: [32,45,42,50,48,28], borderColor: '#0284c7', backgroundColor: 'rgba(2, 132, 199, 0.05)', borderWidth: 2, tension: 0.3, fill: true },
        { label: 'Walk-ins', data: [15,20,18,25,22,12], borderColor: '#0d9488', backgroundColor: 'rgba(13, 148, 136, 0.05)', borderWidth: 2, tension: 0.3, fill: true },
      ]},
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } },
        scales: { y: { grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 } } }, x: { grid: { display: false }, ticks: { font: { size: 10 } } } } },
    });
    return () => chart.destroy();
  }, []);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-row relative text-foreground font-sans overflow-hidden">
  {/* Left Sidebar Navigation */}
  <aside className="w-64 bg-card border-r border-border flex flex-col justify-between shrink-0">
    <div>
      {/* Brand Logo */}
      <div className="p-5 border-b border-border flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
          <Icon icon="lucide:activity" className="text-xl"></Icon>
        </div>
        <div>
          <h2 className="font-heading font-bold text-sm leading-tight text-foreground">CareFlow Pro</h2>
          <p className="text-[10px] text-muted-foreground">Clinic Admin Portal</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="p-4 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-primary text-xs font-semibold transition-all">
          <Icon icon="lucide:layout-dashboard" className="text-base"></Icon>
          <span className="text-accent-foreground">Dashboard &amp; Analytics</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all">
          <Icon icon="lucide:user" className="text-base"></Icon>
          <span>Patient Directory</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all">
          <Icon icon="lucide:shield" className="text-base"></Icon>
          <span>Staff Accounts &amp; RBAC</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all">
          <Icon icon="lucide:shopping-cart" className="text-base"></Icon>
          <span>Medicine Catalogue CMS</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all">
          <Icon icon="lucide:file" className="text-base"></Icon>
          <span>Order Fulfillment Board</span>
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all">
          <Icon icon="lucide:settings" className="text-base"></Icon>
          <span>System Configuration</span>
        </button>
      </nav>
    </div>

    {/* Sidebar Footer / Admin Profile with Custom Avatar */}
    <div className="p-4 border-t border-border bg-muted/30">
      <div className="flex items-center gap-3 mb-3">
        {/* Custom Stylized Initials-Based Admin Avatar */}
        <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-foreground font-bold text-xs">
          DC
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-foreground truncate">Dr. Carter</h4>
          <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
        </div>
      </div>
      <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all">
        <Icon icon="lucide:log-out" className="text-sm"></Icon>
        <span>Logout Session</span>
      </button>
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
        <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all">
          <Icon icon="lucide:globe" className="text-xs text-muted-foreground"></Icon>
          <span className="text-xs font-semibold">EN</span>
          <Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground"></Icon>
        </div>
        <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border">
          <Icon icon="lucide:calendar" className="text-muted-foreground text-sm"></Icon>
          <span className="text-xs font-medium text-foreground">Today, Oct 12, 2024</span>
        </div>
        <button className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm">
          <Icon icon="lucide:plus" className="text-sm"></Icon>
          <span>Schedule Emergency Slot</span>
        </button>
      </div>
    </header>

    {/* Main Content Area */}
    <div className="p-6 space-y-6">
      {/* Summary KPI Cards Grid (High Density) */}
      <div className="grid grid-cols-6 gap-4">
        {/* Card 1: Today's Appointments */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Today's Appts</span>
            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Icon icon="lucide:calendar" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">42</h3>
            <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
              <Icon icon="lucide:arrow-up-right" className="text-xs"></Icon> +12% vs yesterday
            </span>
          </div>
        </div>

        {/* Card 2: Upcoming Appointments */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Upcoming</span>
            <span className="w-7 h-7 rounded-lg bg-accent text-foreground flex items-center justify-center">
              <Icon icon="lucide:clock" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">184</h3>
            <span className="text-[10px] text-muted-foreground mt-0.5 block">Next 7 days scheduled</span>
          </div>
        </div>

        {/* Card 3: Total Patients */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Total Patients</span>
            <span className="w-7 h-7 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
              <Icon icon="lucide:user" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">3,850</h3>
            <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
              <Icon icon="lucide:arrow-up-right" className="text-xs"></Icon> +4.2% active
            </span>
          </div>
        </div>

        {/* Card 4: New Registrations */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">New Signups</span>
            <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <Icon icon="lucide:activity" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">18</h3>
            <span className="text-[10px] text-muted-foreground mt-0.5 block">Registered this week</span>
          </div>
        </div>

        {/* Card 5: Pending Medicine Orders */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Pending Orders</span>
            <span className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
              <Icon icon="lucide:shopping-cart" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">24</h3>
            <span className="text-[10px] text-destructive font-semibold mt-0.5 block">8 SLA critical</span>
          </div>
        </div>

        {/* Card 6: Dispatched Orders */}
        <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Dispatched</span>
            <span className="w-7 h-7 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
              <Icon icon="lucide:file" className="text-sm"></Icon>
            </span>
          </div>
          <div className="mt-2.5">
            <h3 className="font-heading font-bold text-2xl text-foreground">112</h3>
            <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
              <Icon icon="lucide:arrow-up-right" className="text-xs"></Icon> 98.4% fulfilled
            </span>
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
            <div className="flex gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span> Online Booking
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span> Walk-ins
              </span>
            </div>
          </div>
          
          {/* Chart Canvas Section */}
          <div className="h-64 overflow-hidden relative">
            <canvas id="clinicPerformanceChart"></canvas>
          </div>
          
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
                <Icon icon="lucide:circle-alert" className="text-destructive text-lg shrink-0 mt-0.5"></Icon>
                <div>
                  <h5 className="text-xs font-bold text-foreground">Critical Stock Level: Lipitor 10mg</h5>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Only 15 units remaining in the central pharmacy vault.</p>
                  <span className="text-[9px] text-destructive font-semibold mt-1 inline-block">Action Required</span>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="flex gap-3 p-2.5 rounded-lg bg-amber-500/5 border border-amber-500/10">
                <Icon icon="lucide:clock" className="text-amber-600 text-lg shrink-0 mt-0.5"></Icon>
                <div>
                  <h5 className="text-xs font-bold text-foreground">Dr. Jenkins Appointment Delay</h5>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Cardiac consultations running 15 mins behind schedule today.</p>
                  <span className="text-[9px] text-amber-600 font-semibold mt-1 inline-block">Staff Notified</span>
                </div>
              </div>

              {/* Alert 3 */}
              <div className="flex gap-3 p-2.5 rounded-lg bg-primary/5 border border-primary/10">
                <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5"></Icon>
                <div>
                  <h5 className="text-xs font-bold text-foreground">Server Backup Successful</h5>
                  <p className="text-[10px] text-muted-foreground mt-0.5">All patient clinical records securely archived to HIPAA cloud vault.</p>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all">
            View All Alert Logs
          </button>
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
            <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> Live System Status
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Dept 1: Cardiology */}
            <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-foreground">Cardiology Consultations</span>
                <span className="font-bold text-primary">85% Occupied</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{width: '85%'}}></div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">12 active patients · 2 triage beds on standby</p>
            </div>

            {/* Dept 2: Pediatrics */}
            <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-foreground">Pediatrics Wing</span>
                <span className="font-bold text-secondary">40% Occupied</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-secondary h-2 rounded-full" style={{width: '40%'}}></div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">6 active patients · 9 open rooms</p>
            </div>

            {/* Dept 3: General Medicine */}
            <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-foreground">General Outpatient Desk</span>
                <span className="font-bold text-tertiary">95% Occupied</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-tertiary h-2 rounded-full" style={{width: '95%'}}></div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">18 waiting in lobby · Urgent walk-ins incoming</p>
            </div>

            {/* Dept 4: Pharmacy Vault */}
            <div className="p-3 bg-muted/40 rounded-lg border border-border/60">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="font-semibold text-foreground">Pharmacy Dispensation Line</span>
                <span className="font-bold text-amber-600">60% Occupied</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-amber-500 h-2 rounded-full" style={{width: '60%'}}></div>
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
                <button className="bg-tertiary text-tertiary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all">
                  On Duty
                </button>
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
                <button className="bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all">
                  On Break
                </button>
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
                <button className="bg-tertiary text-tertiary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:opacity-90 transition-all">
                  On Duty
                </button>
              </div>
            </div>
          </div>

          <button className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all">
            Manage Staff Roster
          </button>
        </div>
      </div>

      {/* Recent Appointments & Activity Table */}
      <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-sm text-foreground">Live Clinical Queue &amp; Payout Reconciliation</h3>
            <p className="text-xs text-muted-foreground">Real-time status of patients currently checking in or completing checkout.</p>
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="Search queue..." className="bg-muted text-xs px-3 py-1.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" />
            <button className="px-3 py-1.5 bg-muted text-foreground text-xs font-semibold rounded-lg hover:bg-accent flex items-center gap-1">
              <Icon icon="lucide:funnel" className="text-xs"></Icon> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border">
                <th className="py-3 px-5">Patient Name</th>
                <th className="py-3 px-5">Scheduled Doctor</th>
                <th className="py-3 px-5">Specialty</th>
                <th className="py-3 px-5">Time Slot</th>
                <th className="py-3 px-5">Payment / Billing</th>
                <th className="py-3 px-5">Clinical Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {/* Row 1 */}
              <tr className="hover:bg-muted/20">
                <td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground flex items-center justify-center font-bold text-[10px]">AM</div>
                  <span>Alexander Mercer</span>
                </td>
                <td className="py-3 px-5">Dr. Sarah Jenkins</td>
                <td className="py-3 px-5 text-muted-foreground">Cardiology</td>
                <td className="py-3 px-5">Tomorrow, 10:30 AM</td>
                <td className="py-3 px-5">
                  <span className="inline-flex items-center gap-1 text-tertiary font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Paid ($150.00)
                  </span>
                </td>
                <td className="py-3 px-5">
                  <span className="bg-primary/10 text-primary-foreground px-2 py-0.5 rounded-full text-[10px] font-semibold">Confirmed</span>
                </td>
                <td className="py-3 px-5 text-right">
                  <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
                    <Icon icon="lucide:pencil" className="text-sm"></Icon>
                  </button>
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="hover:bg-muted/20">
                <td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground flex items-center justify-center font-bold text-[10px]">EV</div>
                  <span>Eleanor Vance</span>
                </td>
                <td className="py-3 px-5">Dr. Marcus Vance</td>
                <td className="py-3 px-5 text-muted-foreground">Pediatrics</td>
                <td className="py-3 px-5">Today, 02:15 PM</td>
                <td className="py-3 px-5">
                  <span className="inline-flex items-center gap-1 text-amber-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Pending Checkout
                  </span>
                </td>
                <td className="py-3 px-5">
                  <span className="bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-full text-[10px] font-semibold">Checked In</span>
                </td>
                <td className="py-3 px-5 text-right">
                  <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
                    <Icon icon="lucide:pencil" className="text-sm"></Icon>
                  </button>
                </td>
              </tr>

              {/* Row 3 */}
              <tr className="hover:bg-muted/20">
                <td className="py-3 px-5 font-semibold text-foreground flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-tertiary/10 text-tertiary-foreground flex items-center justify-center font-bold text-[10px]">MS</div>
                  <span>Marcus Sterling</span>
                </td>
                <td className="py-3 px-5">Dr. Sarah Jenkins</td>
                <td className="py-3 px-5 text-muted-foreground">Cardiology</td>
                <td className="py-3 px-5">Today, 09:00 AM</td>
                <td className="py-3 px-5">
                  <span className="inline-flex items-center gap-1 text-tertiary font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Paid ($150.00)
                  </span>
                </td>
                <td className="py-3 px-5">
                  <span className="bg-tertiary/10 text-tertiary-foreground px-2 py-0.5 rounded-full text-[10px] font-semibold">Completed</span>
                </td>
                <td className="py-3 px-5 text-right">
                  <button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
                    <Icon icon="lucide:pencil" className="text-sm"></Icon>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </main>
</div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
