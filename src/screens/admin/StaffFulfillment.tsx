// Converted faithfully from the supplied sample UI (6-5a4670d9.html — Web Staff Order Fulfillment View).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { AdminNav, StaffNav } from './PortalNav';

export default function StaffFulfillment({ onNavigate, toast, portal = 'staff' }: { onNavigate: (s: string) => void; toast: (m: string) => void; portal?: 'admin' | 'staff' }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "", courier: "All Courier Partners" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ status: "All Orders", page: "1" });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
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
            <div className={`w-9 h-9 rounded-lg ${portal === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'} flex items-center justify-center`}><Icon icon="lucide:activity" className="text-xl" /></div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">{portal === 'admin' ? 'CareFlow Pro' : 'CareFlow Staff'}</h2>
              <p className="text-[10px] text-muted-foreground">{portal === 'admin' ? 'Clinic Admin Portal' : 'Staff Portal'}</p>
            </div>
          </div>
          {/* Navigation Links */}
          {portal === 'admin' ? <AdminNav active="admin-fulfillment" onNavigate={onNavigate} toast={toast} /> : <StaffNav active="staff-fulfillment" onNavigate={onNavigate} toast={toast} />}
        </div>
        {/* Sidebar Footer / Staff Profile with Custom Avatar */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="hidden md:flex items-center gap-3 mb-3">
            {/* Custom Stylized Staff Avatar */}
            <div className="w-9 h-9 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary-foreground font-bold text-xs">{portal === 'admin' ? 'DC' : 'SJ'}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">{portal === 'admin' ? 'Dr. Carter' : 'Sarah Jenkins'}</h4>
              <p className="text-[10px] text-muted-foreground truncate">{portal === 'admin' ? 'Super Administrator' : 'Lead Receptionist'}</p>
            </div>
          </div>
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 min-h-10 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate(portal === 'admin' ? 'admin-logout' : 'staff-logout')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 min-w-0 w-full min-h-0 bg-background flex flex-col md:overflow-y-auto">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Web Staff Order Fulfillment View</h1>
            <p className="text-xs text-muted-foreground">Process, package, and track DMARD, pain-relief and bone-health prescription orders.</p>
          </div>
          {/* Live Stats Counters & Language */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-muted px-3 py-2 min-h-10 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all shrink-0" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <div className="text-center bg-muted/50 px-3 py-2 min-h-10 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Total Received</p>
              <p className="text-sm font-bold text-primary">48 Orders</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-2 min-h-10 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Pending Pack</p>
              <p className="text-sm font-bold text-amber-600">8 Orders</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-2 min-h-10 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Out for Delivery</p>
              <p className="text-sm font-bold text-tertiary">14 Orders</p>
            </div>
          </div>
        </header>
        {/* Content Area */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Fulfillment Status Filter Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">{/* Tab 1: All Orders */}<button onClick={() => { setSelected(s => ({ ...s, status: "All Orders" })); toast("All Orders"); }} className={selected.status === "All Orders" ? "bg-card p-4 rounded-xl border-2 border-secondary shadow-sm text-left flex flex-col justify-between cursor-pointer" : "bg-card p-4 rounded-xl border border-border hover:border-secondary/50 shadow-sm text-left flex flex-col justify-between transition-all cursor-pointer"}>
  <div className="flex items-center justify-between w-full"><span className="text-xs font-bold text-foreground">All Orders</span><span className="w-6 h-6 rounded bg-secondary/10 text-secondary-foreground flex items-center justify-center font-mono text-xs font-bold">48</span></div>
  <p className="text-[10px] text-muted-foreground mt-2">Active pipeline overview</p>
</button>{/* Tab 2: Pending Verification */}<button onClick={() => { setSelected(s => ({ ...s, status: "Pending Prescription" })); toast("Pending Prescription"); }} className={selected.status === "Pending Prescription" ? "bg-card p-4 rounded-xl border-2 border-secondary shadow-sm text-left flex flex-col justify-between cursor-pointer" : "bg-card p-4 rounded-xl border border-border hover:border-secondary/50 shadow-sm text-left flex flex-col justify-between transition-all cursor-pointer"}>
  <div className="flex items-center justify-between w-full"><span className="text-xs font-bold text-foreground">Pending Prescription</span><span className="w-6 h-6 rounded bg-amber-500/10 text-amber-600 flex items-center justify-center font-mono text-xs font-bold">6</span></div>
  <p className="text-[10px] text-muted-foreground mt-2">Requires pharmacist sign-off</p>
</button>{/* Tab 3: Ready to Pack */}<button onClick={() => { setSelected(s => ({ ...s, status: "Ready to Package" })); toast("Ready to Package"); }} className={selected.status === "Ready to Package" ? "bg-card p-4 rounded-xl border-2 border-secondary shadow-sm text-left flex flex-col justify-between cursor-pointer" : "bg-card p-4 rounded-xl border border-border hover:border-secondary/50 shadow-sm text-left flex flex-col justify-between transition-all cursor-pointer"}>
  <div className="flex items-center justify-between w-full"><span className="text-xs font-bold text-foreground">Ready to Package</span><span className="w-6 h-6 rounded bg-primary/10 text-primary-foreground flex items-center justify-center font-mono text-xs font-bold">8</span></div>
  <p className="text-[10px] text-muted-foreground mt-2">Dispensation queue ready</p>
</button>{/* Tab 4: Dispatched / Shipped */}<button onClick={() => { setSelected(s => ({ ...s, status: "Out for Delivery" })); toast("Out for Delivery"); }} className={selected.status === "Out for Delivery" ? "bg-card p-4 rounded-xl border-2 border-secondary shadow-sm text-left flex flex-col justify-between cursor-pointer" : "bg-card p-4 rounded-xl border border-border hover:border-secondary/50 shadow-sm text-left flex flex-col justify-between transition-all cursor-pointer"}>
  <div className="flex items-center justify-between w-full"><span className="text-xs font-bold text-foreground">Out for Delivery</span><span className="w-6 h-6 rounded bg-tertiary/10 text-tertiary-foreground flex items-center justify-center font-mono text-xs font-bold">14</span></div>
  <p className="text-[10px] text-muted-foreground mt-2">In-transit tracking active</p>
</button></div>
          {/* Search and Quick Filter Bar */}
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96"><span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:search" className="text-sm" /></span><input type="text" placeholder="Search orders by Order #, patient name, prescription drug..." className="w-full pl-9 pr-4 py-2 bg-muted text-xs rounded-lg border border-transparent focus:border-secondary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} /></div>
            <div className="flex items-center gap-2"><select className="bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-secondary focus:outline-none transition-all" value={fields.courier} onChange={setField('courier')}><option>All Courier Partners</option><option>Clinic Swift Courier</option><option>FedEx Health</option><option>DHL Medical Express</option></select><button className="px-3 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer" onClick={() => toast("Advanced filters opened")}><Icon icon="lucide:funnel" className="text-xs" /><span>Advanced Filters</span></button></div>
          </div>
          {/* Order Fulfillment Board Table */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-3 sm:px-5">Order ID &amp; Date</th><th className="py-3 px-3 sm:px-5">Patient Details</th><th className="py-3 px-3 sm:px-5">Prescribed Medicines</th><th className="py-3 px-3 sm:px-5">Billing / Total</th><th className="py-3 px-3 sm:px-5">Fulfillment Status</th><th className="py-3 px-3 sm:px-5">Courier &amp; Method</th><th className="py-3 px-3 sm:px-5 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {/* Order 1 */}
                  <tr className="hover:bg-muted/20" style={matches("#CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 · Premium Plan Methotrexate 7.5mg Tablets (Qty 2) Prescription Verified ₹900 Copay Covered Packaging Clinic Swift Courier Same-Day Delivery Dispatch Order", fields.search, fields.courier, fields.status) && (selected.status === 'All Orders' || (selected.status === 'Pending Prescription' && "#CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 · Premium Plan Methotrexate 7.5mg Tablets (Qty 2) Prescription Verified ₹900 Copay Covered Packaging Clinic Swift Courier Same-Day Delivery Dispatch Order".includes('Pending Verification')) || (selected.status === 'Ready to Package' && "#CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 · Premium Plan Methotrexate 7.5mg Tablets (Qty 2) Prescription Verified ₹900 Copay Covered Packaging Clinic Swift Courier Same-Day Delivery Dispatch Order".includes('Packaging')) || (selected.status === 'Out for Delivery' && ("#CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 · Premium Plan Methotrexate 7.5mg Tablets (Qty 2) Prescription Verified ₹900 Copay Covered Packaging Clinic Swift Courier Same-Day Delivery Dispatch Order".includes('Dispatched') || "#CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 · Premium Plan Methotrexate 7.5mg Tablets (Qty 2) Prescription Verified ₹900 Copay Covered Packaging Clinic Swift Courier Same-Day Delivery Dispatch Order".includes('In Transit')))) ? undefined : { display: 'none' }}><td className="py-4 px-5">
  <span className="font-mono font-bold text-secondary">#CF-8924</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">Today, 10:15 AM</p>
</td><td className="py-4 px-5">
  <div className="flex items-center gap-2.5">
    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary-foreground font-bold flex items-center justify-center text-[10px]">AC</div>
    <div>
      <p className="font-semibold text-foreground">Alex Carter</p>
      <p className="text-[10px] text-muted-foreground">PAT-9024 · Premium Plan</p>
    </div>
  </div>
</td><td className="py-4 px-5">
  <div className="space-y-0.5">
    <p className="font-medium text-foreground">Methotrexate 7.5mg Tablets <span className="text-muted-foreground text-[10px]">(Qty 2)</span></p>
    <p className="text-[10px] text-secondary font-semibold flex items-center gap-0.5"><Icon icon="lucide:check" className="text-xs" /> Prescription Verified</p>
  </div>
</td><td className="py-4 px-5">
  <span className="font-semibold text-foreground">₹900</span>
  <p className="text-[10px] text-tertiary font-medium">Copay Covered</p>
</td><td className="py-4 px-5"><span className="bg-amber-500/10 text-amber-600 px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Packaging</span></td><td className="py-4 px-5">
  <p className="font-medium text-foreground">Clinic Swift Courier</p>
  <p className="text-[10px] text-muted-foreground">Same-Day Delivery</p>
</td><td className="py-4 px-5 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2.5 py-1 bg-secondary text-secondary-foreground text-[10px] font-bold rounded hover:opacity-95 transition-all cursor-pointer" onClick={() => { if (!done.dispatch0) { toggleDone('dispatch0'); toast('Order dispatched'); } else toast('Already dispatched'); }}>{done.dispatch0 ? 'Dispatched' : 'Dispatch Order'}</button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Print Shipping Label" aria-label="Print Shipping Label" onClick={() => toast("Print Shipping Label — #CF-8924 Today, 10:15 AM AC Alex Carter PAT-9024 ·")}><Icon icon="lucide:file" className="text-sm" /></button></div>
</td></tr>
                  {/* Order 2 */}
                  <tr className="hover:bg-muted/20" style={matches("#CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9041 · Standard Plan Hydroxychloroquine 200mg (Qty 1) Awaiting Pharmacist Sign-Off ₹385 Self-Pay Pending Verification DHL Medical Express Priority Next-Day Verify Rx", fields.search, fields.courier, fields.status) && (selected.status === 'All Orders' || (selected.status === 'Pending Prescription' && "#CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9041 · Standard Plan Hydroxychloroquine 200mg (Qty 1) Awaiting Pharmacist Sign-Off ₹385 Self-Pay Pending Verification DHL Medical Express Priority Next-Day Verify Rx".includes('Pending Verification')) || (selected.status === 'Ready to Package' && "#CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9041 · Standard Plan Hydroxychloroquine 200mg (Qty 1) Awaiting Pharmacist Sign-Off ₹385 Self-Pay Pending Verification DHL Medical Express Priority Next-Day Verify Rx".includes('Packaging')) || (selected.status === 'Out for Delivery' && ("#CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9041 · Standard Plan Hydroxychloroquine 200mg (Qty 1) Awaiting Pharmacist Sign-Off ₹385 Self-Pay Pending Verification DHL Medical Express Priority Next-Day Verify Rx".includes('Dispatched') || "#CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9041 · Standard Plan Hydroxychloroquine 200mg (Qty 1) Awaiting Pharmacist Sign-Off ₹385 Self-Pay Pending Verification DHL Medical Express Priority Next-Day Verify Rx".includes('In Transit')))) ? undefined : { display: 'none' }}><td className="py-4 px-5">
  <span className="font-mono font-bold text-secondary">#CF-8921</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">Today, 09:30 AM</p>
</td><td className="py-4 px-5">
  <div className="flex items-center gap-2.5">
    <div className="w-7 h-7 rounded-full bg-secondary/10 text-secondary-foreground font-bold flex items-center justify-center text-[10px]">AM</div>
    <div>
      <p className="font-semibold text-foreground">Alexander Mercer</p>
      <p className="text-[10px] text-muted-foreground">PAT-9041 · Standard Plan</p>
    </div>
  </div>
</td><td className="py-4 px-5">
  <div className="space-y-0.5">
    <p className="font-medium text-foreground">Hydroxychloroquine 200mg <span className="text-muted-foreground text-[10px]">(Qty 1)</span></p>
    <p className="text-[10px] text-amber-600 font-semibold flex items-center gap-0.5"><Icon icon="lucide:clock" className="text-xs" /> Awaiting Pharmacist Sign-Off</p>
  </div>
</td><td className="py-4 px-5">
  <span className="font-semibold text-foreground">₹385</span>
  <p className="text-[10px] text-muted-foreground">Self-Pay Pending</p>
</td><td className="py-4 px-5"><span className="bg-red-500/10 text-red-500 px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-red-500"></span> Verification</span></td><td className="py-4 px-5">
  <p className="font-medium text-foreground">DHL Medical Express</p>
  <p className="text-[10px] text-muted-foreground">Priority Next-Day</p>
</td><td className="py-4 px-5 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2.5 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer" onClick={() => { if (!done.verify0) { toggleDone('verify0'); toast('Prescription verified'); } else toast('Prescription already verified'); }}>{done.verify0 ? 'Rx Verified' : 'Verify Rx'}</button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Print Shipping Label" aria-label="Print Shipping Label" onClick={() => toast("Print Shipping Label — #CF-8921 Today, 09:30 AM AM Alexander Mercer PAT-9")}><Icon icon="lucide:file" className="text-sm" /></button></div>
</td></tr>
                  {/* Order 3 */}
                  <tr className="hover:bg-muted/20" style={matches("#CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-8821 · Premium Plan Etoricoxib 90mg (Qty 1) OTC - No Rx Required ₹149 Cash on Delivery Dispatched Clinic Swift Courier In Transit (Active Map) Track Live", fields.search, fields.courier, fields.status) && (selected.status === 'All Orders' || (selected.status === 'Pending Prescription' && "#CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-8821 · Premium Plan Etoricoxib 90mg (Qty 1) OTC - No Rx Required ₹149 Cash on Delivery Dispatched Clinic Swift Courier In Transit (Active Map) Track Live".includes('Pending Verification')) || (selected.status === 'Ready to Package' && "#CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-8821 · Premium Plan Etoricoxib 90mg (Qty 1) OTC - No Rx Required ₹149 Cash on Delivery Dispatched Clinic Swift Courier In Transit (Active Map) Track Live".includes('Packaging')) || (selected.status === 'Out for Delivery' && ("#CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-8821 · Premium Plan Etoricoxib 90mg (Qty 1) OTC - No Rx Required ₹149 Cash on Delivery Dispatched Clinic Swift Courier In Transit (Active Map) Track Live".includes('Dispatched') || "#CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-8821 · Premium Plan Etoricoxib 90mg (Qty 1) OTC - No Rx Required ₹149 Cash on Delivery Dispatched Clinic Swift Courier In Transit (Active Map) Track Live".includes('In Transit')))) ? undefined : { display: 'none' }}><td className="py-4 px-5">
  <span className="font-mono font-bold text-secondary">#CF-8910</span>
  <p className="text-[10px] text-muted-foreground mt-0.5">Yesterday, 04:45 PM</p>
</td><td className="py-4 px-5">
  <div className="flex items-center gap-2.5">
    <div className="w-7 h-7 rounded-full bg-tertiary/10 text-tertiary-foreground font-bold flex items-center justify-center text-[10px]">EV</div>
    <div>
      <p className="font-semibold text-foreground">Eleanor Vance</p>
      <p className="text-[10px] text-muted-foreground">PAT-8821 · Premium Plan</p>
    </div>
  </div>
</td><td className="py-4 px-5">
  <div className="space-y-0.5">
    <p className="font-medium text-foreground">Etoricoxib 90mg <span className="text-muted-foreground text-[10px]">(Qty 1)</span></p>
    <p className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5"><Icon icon="lucide:check" className="text-xs" /> OTC - No Rx Required</p>
  </div>
</td><td className="py-4 px-5">
  <span className="font-semibold text-foreground">₹149</span>
  <p className="text-[10px] text-tertiary font-medium">Cash on Delivery</p>
</td><td className="py-4 px-5"><span className="bg-tertiary/10 text-tertiary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-tertiary"></span> Dispatched</span></td><td className="py-4 px-5">
  <p className="font-medium text-foreground">Clinic Swift Courier</p>
  <p className="text-[10px] text-muted-foreground">In Transit (Active Map)</p>
</td><td className="py-4 px-5 text-right">
  <div className="flex justify-end gap-1.5"><button className="px-2.5 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer" onClick={() => toast("Live tracking opened — #CF-8910 Yesterday, 04:45 PM EV Eleanor ")}>Track Live</button><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Print Shipping Label" aria-label="Print Shipping Label" onClick={() => toast("Print Shipping Label — #CF-8910 Yesterday, 04:45 PM EV Eleanor Vance PAT-")}><Icon icon="lucide:file" className="text-sm" /></button></div>
</td></tr>
                </tbody>
              </table>
            </div>
            {/* Table Pagination */}
            <div className="px-5 py-4 bg-muted/30 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Showing 1 to 3 of 48 Active Orders</span>
              <div className="flex gap-2"><button className="px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { const p = Math.max(1, Number(selected.page) - 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Previous</button><button onClick={() => { setSelected(s => ({ ...s, page: "1" })); toast("Page 1"); }} className={selected.page === "1" ? "px-3 py-2 min-h-10 bg-secondary text-secondary-foreground rounded-lg font-semibold cursor-pointer" : "px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer"}>1</button><button onClick={() => { setSelected(s => ({ ...s, page: "2" })); toast("Page 2"); }} className={selected.page === "2" ? "px-3 py-2 min-h-10 bg-secondary text-secondary-foreground rounded-lg font-semibold cursor-pointer" : "px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer"}>2</button><button className="px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { const p = Math.min(2, Number(selected.page) + 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Next</button></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
