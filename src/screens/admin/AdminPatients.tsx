// Converted faithfully from the supplied sample UI (2-48d341e2.html — Web Admin Patient Directory).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function AdminPatients({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "", gender: "All Genders", insurance: "All Insurance" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ page: "1" });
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
          <nav className="p-4 space-y-1"><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-dashboard')}><Icon icon="lucide:layout-dashboard" className="text-base" /><span>Dashboard &amp; Analytics</span></button><button data-uxm-link="Web Admin Patient Directory" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-primary text-xs font-semibold transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-patients')}><Icon icon="lucide:user" className="text-base" /><span className="text-accent-foreground">Patient Directory</span></button><button data-uxm-link="Web Admin Staff Accounts &amp; RBAC" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-staff')}><Icon icon="lucide:shield" className="text-base" /><span>Staff Accounts &amp; RBAC</span></button><button data-uxm-link="Web Admin Medicine Catalogue CMS" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-catalogue')}><Icon icon="lucide:shopping-cart" className="text-base" /><span>Medicine Catalogue CMS</span></button><button data-uxm-link="Web Staff Order Fulfillment View" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-fulfillment')}><Icon icon="lucide:file" className="text-base" /><span>Order Fulfillment Board</span></button><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => toast('System Configuration — no supplied screen in this set')}><Icon icon="lucide:settings" className="text-base" /><span>System Configuration</span></button></nav>
        </div>
        {/* Sidebar Footer */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-foreground font-bold text-xs">DC</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Dr. Carter</h4>
              <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
            </div>
          </div>
          <button data-uxm-link="Web Staff Reception Workspace" className="w-full mb-2 py-2 bg-secondary/10 hover:bg-secondary/25 text-secondary text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('staff-reception')}><Icon icon="lucide:refresh-cw" className="text-sm" /><span className="text-secondary-foreground">Switch to Staff View</span></button>
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('selector')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 bg-background flex flex-col overflow-y-auto">
        {/* Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Patient Directory</h1>
            <p className="text-xs text-muted-foreground">Comprehensive searchable and filterable registry of all clinical patients.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <button className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("Add patient form opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Add New Patient</span></button>
          </div>
        </header>
        <div className="p-6 space-y-6">
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Total Registered</p>
              <h3 className="font-heading font-bold text-xl text-foreground mt-1">3,850</h3>
              <span className="text-[10px] text-tertiary font-medium flex items-center gap-0.5 mt-1"><Icon icon="lucide:arrow-up-right" className="text-xs" /> +14 this week</span>
            </div>
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Active This Month</p>
              <h3 className="font-heading font-bold text-xl text-foreground mt-1">1,240</h3>
              <span className="text-[10px] text-muted-foreground mt-1 block">32% engagement rate</span>
            </div>
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Insurance Verified</p>
              <h3 className="font-heading font-bold text-xl text-foreground mt-1">94.2%</h3>
              <span className="text-[10px] text-tertiary font-medium flex items-center gap-0.5 mt-1"><Icon icon="lucide:check" className="text-xs" /> Real-time API linked</span>
            </div>
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Average Patient Age</p>
              <h3 className="font-heading font-bold text-xl text-foreground mt-1">38.4 Yrs</h3>
              <span className="text-[10px] text-muted-foreground mt-1 block">Balanced demographic</span>
            </div>
          </div>
          {/* Filters Panel */}
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-[300px]">
              <div className="relative flex-1"><Icon icon="lucide:search" className="absolute left-3 top-2.5 text-muted-foreground text-sm" /><input type="text" placeholder="Search patients by name, ID, or email..." className="w-full bg-muted text-xs pl-9 pr-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground" value={fields.search} onChange={setField('search')} /></div>
              <select className="bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.gender} onChange={setField('gender')}><option>All Genders</option><option>Male</option><option>Female</option><option>Other</option></select>
              <select className="bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.insurance} onChange={setField('insurance')}><option>All Insurance</option><option>Blue Shield Premium</option><option>United Health</option><option>Medicare</option><option>Self Pay</option></select>
            </div>
            <div className="flex items-center gap-2"><button className="px-3 py-2 bg-muted text-foreground text-xs font-semibold rounded-lg hover:bg-accent flex items-center gap-1.5 transition-all cursor-pointer" onClick={() => toast("Advanced filters opened")}><Icon icon="lucide:funnel" className="text-sm" /><span>Advanced Filters</span></button><button className="px-3 py-2 bg-muted text-foreground text-xs font-semibold rounded-lg hover:bg-accent flex items-center gap-1.5 transition-all cursor-pointer" onClick={() => toast("Patient directory exported as CSV (demo)")}><Icon icon="lucide:download" className="text-sm" /><span>Export CSV</span></button></div>
          </div>
          {/* Patient Directory Table */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-5">Patient Details &amp; ID</th><th className="py-3 px-5">Age/Gender</th><th className="py-3 px-5">Insurance Details</th><th className="py-3 px-5">Emergency Contact</th><th className="py-3 px-5">Vitals (Last Visit)</th><th className="py-3 px-5">Status</th><th className="py-3 px-5 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {/* Row 1 */}
                  <tr className="hover:bg-muted/20 transition-all" style={matches("AC Alex Carter PAT-9041 · alex.carter@email.com 34 Yrs Male Blue Shield Premium ID: #BSP-9904-22 Clara Carter +1 (555) 019-2834 HR: 72 bpm W: 78 kg Active", fields.search, fields.gender, fields.insurance) ? undefined : { display: 'none' }}><td className="py-3.5 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-xs">AC</div>
    <div>
      <p className="font-bold text-foreground">Alex Carter</p>
      <p className="text-[10px] text-muted-foreground font-mono">PAT-9041 · alex.carter@email.com</p>
    </div>
  </div>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">34 Yrs</p>
  <p className="text-[10px] text-muted-foreground">Male</p>
</td><td className="py-3.5 px-5">
  <span className="bg-accent text-accent-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">Blue Shield Premium</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">ID: #BSP-9904-22</p>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">Clara Carter</p>
  <p className="text-[10px] text-muted-foreground">+1 (555) 019-2834</p>
</td><td className="py-3.5 px-5">
  <div className="flex gap-2 text-[10px]"><span className="bg-muted px-1.5 py-0.5 rounded">HR: 72 bpm</span><span className="bg-muted px-1.5 py-0.5 rounded">W: 78 kg</span></div>
</td><td className="py-3.5 px-5"><span className="inline-flex items-center gap-1 text-tertiary font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse"></span> Active</span></td><td className="py-3.5 px-5 text-right">
  <div className="flex justify-end gap-1"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="View Patient Profile" aria-label="View Patient Profile" onClick={() => toast("View Patient Profile — AC Alex Carter PAT-9041 · alex.carter@email.com 34")}><Icon icon="lucide:eye" className="text-sm" /></button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — AC Alex Carter PAT-9041 · alex.carter@email.com 34")}><Icon icon="lucide:pencil" className="text-sm" /></button></div>
</td></tr>
                  {/* Row 2 */}
                  <tr className="hover:bg-muted/20 transition-all" style={matches("Eleanor Vance PAT-8821 · eleanor.v@email.com 29 Yrs Female United Health ID: #UH-8120-X Marcus Vance +1 (555) 012-9904 HR: 68 bpm W: 62 kg Active", fields.search, fields.gender, fields.insurance) ? undefined : { display: 'none' }}><td className="py-3.5 px-5">
  <div className="flex items-center gap-3">
    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Eleanor Vance" className="w-8 h-8 rounded-full object-cover" />
    <div>
      <p className="font-bold text-foreground">Eleanor Vance</p>
      <p className="text-[10px] text-muted-foreground font-mono">PAT-8821 · eleanor.v@email.com</p>
    </div>
  </div>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">29 Yrs</p>
  <p className="text-[10px] text-muted-foreground">Female</p>
</td><td className="py-3.5 px-5">
  <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">United Health</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">ID: #UH-8120-X</p>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">Marcus Vance</p>
  <p className="text-[10px] text-muted-foreground">+1 (555) 012-9904</p>
</td><td className="py-3.5 px-5">
  <div className="flex gap-2 text-[10px]"><span className="bg-muted px-1.5 py-0.5 rounded">HR: 68 bpm</span><span className="bg-muted px-1.5 py-0.5 rounded">W: 62 kg</span></div>
</td><td className="py-3.5 px-5"><span className="inline-flex items-center gap-1 text-tertiary font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Active</span></td><td className="py-3.5 px-5 text-right">
  <div className="flex justify-end gap-1"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="View" onClick={() => toast("View — Eleanor Vance PAT-8821 · eleanor.v@email.com 29 Yr")}><Icon icon="lucide:eye" className="text-sm" /></button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — Eleanor Vance PAT-8821 · eleanor.v@email.com 29 Yr")}><Icon icon="lucide:pencil" className="text-sm" /></button></div>
</td></tr>
                  {/* Row 3 */}
                  <tr className="hover:bg-muted/20 transition-all" style={matches("MS Marcus Sterling PAT-1204 · marcus.s@email.com 45 Yrs Male Self Pay Credit Card on File Sarah Sterling +1 (555) 018-8742 HR: 84 bpm W: 92 kg Inactive", fields.search, fields.gender, fields.insurance) ? undefined : { display: 'none' }}><td className="py-3.5 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-xs">MS</div>
    <div>
      <p className="font-bold text-foreground">Marcus Sterling</p>
      <p className="text-[10px] text-muted-foreground font-mono">PAT-1204 · marcus.s@email.com</p>
    </div>
  </div>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">45 Yrs</p>
  <p className="text-[10px] text-muted-foreground">Male</p>
</td><td className="py-3.5 px-5">
  <span className="bg-amber-500/10 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full">Self Pay</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">Credit Card on File</p>
</td><td className="py-3.5 px-5">
  <p className="font-medium text-foreground">Sarah Sterling</p>
  <p className="text-[10px] text-muted-foreground">+1 (555) 018-8742</p>
</td><td className="py-3.5 px-5">
  <div className="flex gap-2 text-[10px]"><span className="bg-muted px-1.5 py-0.5 rounded">HR: 84 bpm</span><span className="bg-muted px-1.5 py-0.5 rounded">W: 92 kg</span></div>
</td><td className="py-3.5 px-5"><span className="inline-flex items-center gap-1 text-muted-foreground font-semibold"><span className="w-1.5 h-1.5 rounded-full bg-muted-foreground"></span> Inactive</span></td><td className="py-3.5 px-5 text-right">
  <div className="flex justify-end gap-1"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="View" onClick={() => toast("View — MS Marcus Sterling PAT-1204 · marcus.s@email.com 4")}><Icon icon="lucide:eye" className="text-sm" /></button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — MS Marcus Sterling PAT-1204 · marcus.s@email.com 4")}><Icon icon="lucide:pencil" className="text-sm" /></button></div>
</td></tr>
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="px-5 py-3 border-t border-border flex items-center justify-between bg-muted/20">
              <p className="text-xs text-muted-foreground">Showing 1 to 3 of 3,850 patients</p>
              <div className="flex gap-1"><button className="px-3 py-1.5 bg-card border border-border text-xs rounded-lg text-muted-foreground cursor-not-allowed" onClick={() => { const p = Math.max(1, Number(selected.page) - 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Previous</button><button onClick={() => { setSelected(s => ({ ...s, page: "1" })); toast("Page 1"); }} className={selected.page === "1" ? "px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm" : "px-3 py-1.5 bg-card border border-border text-xs rounded-lg hover:bg-accent text-foreground transition-all cursor-pointer"}>1</button><button onClick={() => { setSelected(s => ({ ...s, page: "2" })); toast("Page 2"); }} className={selected.page === "2" ? "px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm" : "px-3 py-1.5 bg-card border border-border text-xs rounded-lg hover:bg-accent text-foreground transition-all cursor-pointer"}>2</button><button className="px-3 py-1.5 bg-card border border-border text-xs rounded-lg hover:bg-accent text-foreground transition-all cursor-pointer" onClick={() => { const p = Math.min(2, Number(selected.page) + 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Next</button></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
