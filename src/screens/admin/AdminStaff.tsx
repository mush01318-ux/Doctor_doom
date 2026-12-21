// Converted faithfully from the supplied sample UI (4-a100014d.html — Web Admin Staff Accounts & RBAC).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';

export default function AdminStaff({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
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
          <nav className="p-4 space-y-1"><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-dashboard')}><Icon icon="lucide:layout-dashboard" className="text-base" /><span>Dashboard &amp; Analytics</span></button><button data-uxm-link="Web Admin Patient Directory" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-patients')}><Icon icon="lucide:user" className="text-base" /><span>Patient Directory</span></button><button data-uxm-link="Web Admin Staff Accounts &amp; RBAC" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-accent text-primary text-xs font-semibold transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-staff')}><Icon icon="lucide:shield" className="text-base" /><span className="text-accent-foreground">Staff Accounts &amp; RBAC</span></button><button data-uxm-link="Web Admin Medicine Catalogue CMS" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('admin-catalogue')}><Icon icon="lucide:shopping-cart" className="text-base" /><span>Medicine Catalogue CMS</span></button><button data-uxm-link="Web Staff Order Fulfillment View" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => onNavigate('staff-fulfillment')}><Icon icon="lucide:file" className="text-base" /><span>Order Fulfillment Board</span></button><button data-uxm-link="Web Admin KPI Dashboard" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted text-xs font-medium transition-all text-left cursor-pointer" onClick={() => toast('System Configuration — no supplied screen in this set')}><Icon icon="lucide:settings" className="text-base" /><span>System Configuration</span></button></nav>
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
            <h1 className="font-heading font-bold text-lg text-foreground">Staff Accounts &amp; RBAC Control Panel</h1>
            <p className="text-xs text-muted-foreground">Manage clinical staff credentials, roles, and role-based access control permissions.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-muted px-3 py-1.5 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <button className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("Add staff account form opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Add New Staff Account</span></button>
          </div>
        </header>
        <div className="p-6 space-y-6">
          {/* Top Overview Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Total Staff Accounts</p>
                <h3 className="font-heading font-bold text-2xl text-foreground mt-1">24</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">All clinical roles combined</p>
              </div>
              <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Icon icon="lucide:user" className="text-lg" /></span>
            </div>
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Active Shift Today</p>
                <h3 className="font-heading font-bold text-2xl text-foreground mt-1">18</h3>
                <p className="text-[10px] text-tertiary font-medium">98% attendance SLA met</p>
              </div>
              <span className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center"><Icon icon="lucide:clock" className="text-lg" /></span>
            </div>
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Configured Security Roles</p>
                <h3 className="font-heading font-bold text-2xl text-foreground mt-1">4</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">HIPAA compliant RBAC models</p>
              </div>
              <span className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center"><Icon icon="lucide:shield" className="text-lg" /></span>
            </div>
          </div>
          {/* Split View: Staff Accounts (Left) & Role Configurator (Right) */}
          <div className="grid grid-cols-3 gap-6">
            {/* Staff List Table (2/3 width) */}
            <div className="col-span-2 bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground">Staff Roster</h3>
                  <p className="text-xs text-muted-foreground">Manage active credentials, security tokens, and shifts.</p>
                </div>
                <input type="text" placeholder="Search staff..." className="bg-muted text-xs px-3 py-1.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-4">Staff Member</th><th className="py-3 px-4">Role &amp; Specialty</th><th className="py-3 px-4">Duty Status</th><th className="py-3 px-4">HIPAA Access</th><th className="py-3 px-4 text-right">Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs">
                    {/* Staff 1 */}
                    <tr className="hover:bg-muted/20 transition-all" style={matches("Dr. Sarah Jenkins sarah.j@careflow.com Doctor / Cardiology ID: STF-0012 On Duty Full Records", fields.search) ? undefined : { display: 'none' }}><td className="py-3.5 px-4 flex items-center gap-3">
  <img src="https://uxmagic.blob.core.windows.net/public/agent-images/doctor-avatar-1-1797289775640-n8aqbrfnu2e.png" alt="Dr. Sarah Jenkins" className="w-8 h-8 rounded-full object-cover" />
  <div>
    <p className="font-bold text-foreground">Dr. Sarah Jenkins</p>
    <p className="text-[10px] text-muted-foreground font-mono">sarah.j@careflow.com</p>
  </div>
</td><td className="py-3.5 px-4">
  <p className="font-semibold text-primary">Doctor / Cardiology</p>
  <p className="text-[10px] text-muted-foreground">ID: STF-0012</p>
</td><td className="py-3.5 px-4"><span className="bg-tertiary/10 text-tertiary-foreground text-[10px] font-bold px-2.5 py-0.5 rounded-full">On Duty</span></td><td className="py-3.5 px-4"><span className="text-tertiary font-semibold flex items-center gap-1"><Icon icon="lucide:check" className="text-sm" /> Full Records</span></td><td className="py-3.5 px-4 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — Dr. Sarah Jenkins sarah.j@careflow.com Doctor / Ca")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                    {/* Staff 2 */}
                    <tr className="hover:bg-muted/20 transition-all" style={matches("MV Dr. Marcus Vance marcus.v@careflow.com Doctor / Pediatrics ID: STF-0015 On Break Full Records", fields.search) ? undefined : { display: 'none' }}><td className="py-3.5 px-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-xs">MV</div>
  <div>
    <p className="font-bold text-foreground">Dr. Marcus Vance</p>
    <p className="text-[10px] text-muted-foreground font-mono">marcus.v@careflow.com</p>
  </div>
</td><td className="py-3.5 px-4">
  <p className="font-semibold text-primary">Doctor / Pediatrics</p>
  <p className="text-[10px] text-muted-foreground">ID: STF-0015</p>
</td><td className="py-3.5 px-4"><span className="bg-amber-500/10 text-amber-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full">On Break</span></td><td className="py-3.5 px-4"><span className="text-tertiary font-semibold flex items-center gap-1"><Icon icon="lucide:check" className="text-sm" /> Full Records</span></td><td className="py-3.5 px-4 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — MV Dr. Marcus Vance marcus.v@careflow.com Doctor /")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                    {/* Staff 3 */}
                    <tr className="hover:bg-muted/20 transition-all" style={matches("RC RN Rebecca Cole rebecca.c@careflow.com Nurse / Triage ID: STF-0045 On Duty Triage Only", fields.search) ? undefined : { display: 'none' }}><td className="py-3.5 px-4 flex items-center gap-3">
  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-xs">RC</div>
  <div>
    <p className="font-bold text-foreground">RN Rebecca Cole</p>
    <p className="text-[10px] text-muted-foreground font-mono">rebecca.c@careflow.com</p>
  </div>
</td><td className="py-3.5 px-4">
  <p className="font-semibold text-secondary">Nurse / Triage</p>
  <p className="text-[10px] text-muted-foreground">ID: STF-0045</p>
</td><td className="py-3.5 px-4"><span className="bg-tertiary/10 text-tertiary-foreground text-[10px] font-bold px-2.5 py-0.5 rounded-full">On Duty</span></td><td className="py-3.5 px-4"><span className="text-secondary font-semibold flex items-center gap-1"><Icon icon="lucide:check" className="text-sm" /> Triage Only</span></td><td className="py-3.5 px-4 text-right"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Edit" onClick={() => toast("Edit — RC RN Rebecca Cole rebecca.c@careflow.com Nurse / ")}><Icon icon="lucide:pencil" className="text-sm" /></button></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            {/* Security Roles & Permissions Configurator (1/3 width) */}
            <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground">Security Role Profiles</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Establish role-based access control templates.</p>
              </div>
              <div className="space-y-3">
                {/* Role 1: Administrator */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-1"><span className="font-bold text-xs text-foreground">Super Administrator</span><span className="bg-primary/10 text-primary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">All Access</span></div>
                  <p className="text-[10px] text-muted-foreground">Unrestricted clinic management, database actions, billing, and system logs.</p>
                </div>
                {/* Role 2: Doctor */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-1"><span className="font-bold text-xs text-foreground">Medical Practitioner</span><span className="bg-secondary/10 text-secondary-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Clinical Access</span></div>
                  <p className="text-[10px] text-muted-foreground">Access to patient clinical records, prescriptions, and direct scheduling.</p>
                </div>
                {/* Role 3: Receptionist */}
                <div className="p-3 bg-muted/40 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-1"><span className="font-bold text-xs text-foreground">Receptionist Staff</span><span className="bg-accent text-accent-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Front Desk</span></div>
                  <p className="text-[10px] text-muted-foreground">Access to booking queues, patient intake forms, and non-clinical records.</p>
                </div>
              </div>
              <button className="w-full py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all cursor-pointer" onClick={() => toast("Custom role template builder opened")}>Create Custom Role Template</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
