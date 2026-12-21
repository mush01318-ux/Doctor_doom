// Converted faithfully from the supplied sample UI (5-e32fedaa.html — Web Admin Medicine Catalogue CMS).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { AdminNav } from './PortalNav';

export default function AdminCatalogue({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ search: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  const [selected, setSelected] = useState<Record<string, string>>({ category: "All Categories", page: "1" });
  const [done, setDone] = useState<Record<string, boolean>>({});
  const toggleDone = (k: string) => setDone(d => ({ ...d, [k]: !d[k] }));
  const [lang, setLang] = useState('EN');
  // Search/select filtering over the sampled rows ("All …" options match everything).
  const matches = (text: string, ...terms: string[]) =>
    terms.every(t => !t || t.startsWith('All ') || text.toLowerCase().includes(t.toLowerCase()));
  return (
    <div className="min-h-screen md:h-screen w-full bg-background flex flex-col md:flex-row relative text-foreground font-sans md:overflow-hidden">
      {/* Left Sidebar Navigation */}
      <aside className="w-full md:w-56 lg:w-64 bg-card border-b md:border-b-0 md:border-r border-border flex flex-col justify-between md:shrink-0">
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
          <AdminNav active="admin-catalogue" onNavigate={onNavigate} toast={toast} />
        </div>
        {/* Sidebar Footer / Admin Profile with Custom Avatar */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="hidden md:flex items-center gap-3 mb-3">
            {/* Custom Stylized Initials-Based Admin Avatar */}
            <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary-foreground font-bold text-xs">DC</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Dr. Carter</h4>
              <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
            </div>
          </div>
          {/* Quick Role Toggle Button to Staff View */}
          <button data-uxm-link="Patient Mobile Splash Screen" className="w-full py-2 min-h-10 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate('admin-logout')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="flex-1 min-w-0 w-full min-h-0 bg-background flex flex-col md:overflow-y-auto">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">Medicine Catalogue CMS</h1>
            <p className="text-xs text-muted-foreground">Manage centralized pharmacy inventory, stock levels, categories, and pricing.</p>
          </div>
          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Language Selector */}
            <div className="flex items-center gap-1.5 bg-muted px-3 py-2 min-h-10 rounded-lg border border-border cursor-pointer text-foreground hover:bg-accent transition-all" onClick={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast(next === 'HI' ? 'भाषा: हिन्दी (demo)' : 'Language: English (demo)'); }}><Icon icon="lucide:globe" className="text-xs text-muted-foreground" /><span className="text-xs font-semibold">{lang}</span><Icon icon="lucide:chevron-down" className="text-[10px] text-muted-foreground" /></div>
            <button className="px-3.5 py-2 min-h-10 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm cursor-pointer" onClick={() => toast("Add medicine SKU form opened")}><Icon icon="lucide:plus" className="text-sm" /><span>Add New Medicine SKU</span></button>
          </div>
        </header>
        {/* Main Content Area */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Summary Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Card 1: Total SKUs */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon="lucide:layers" className="text-lg" /></div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Total Active SKUs</p>
                <h3 className="font-heading font-bold text-xl text-foreground">348</h3>
              </div>
            </div>
            {/* Card 2: Low Stock Warnings */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0"><Icon icon="lucide:circle-alert" className="text-lg" /></div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Low Stock Warnings</p>
                <h3 className="font-heading font-bold text-xl text-amber-600">14</h3>
              </div>
            </div>
            {/* Card 3: Out of Stock */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center shrink-0"><Icon icon="lucide:circle-x" className="text-lg" /></div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Out of Stock</p>
                <h3 className="font-heading font-bold text-xl text-destructive">3</h3>
              </div>
            </div>
            {/* Card 4: Total Inventory Value */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center shrink-0"><Icon icon="lucide:credit-card" className="text-lg" /></div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Estimated Stock Value</p>
                <h3 className="font-heading font-bold text-xl text-foreground">$48,250.00</h3>
              </div>
            </div>
          </div>
          {/* Search and Filter Bar */}
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96"><span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:search" className="text-sm" /></span><input type="text" placeholder="Search pharmacy catalogue by SKU, drug name, substance..." className="w-full pl-9 pr-4 py-2 bg-muted text-xs rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" value={fields.search} onChange={setField('search')} /></div>
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto md:justify-end">{/* Category Filter Pills */}<button onClick={() => { setSelected(s => ({ ...s, category: "All Categories" })); toast("All Categories"); }} className={selected.category === "All Categories" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm cursor-pointer" : "px-3 py-2 min-h-10 bg-muted text-foreground text-xs font-medium rounded-lg hover:bg-accent transition-all cursor-pointer"}>All Categories</button><button onClick={() => { setSelected(s => ({ ...s, category: "Prescriptions" })); toast("Prescriptions"); }} className={selected.category === "Prescriptions" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm cursor-pointer" : "px-3 py-2 min-h-10 bg-muted text-foreground text-xs font-medium rounded-lg hover:bg-accent transition-all cursor-pointer"}>Prescriptions</button><button onClick={() => { setSelected(s => ({ ...s, category: "Pain Relief" })); toast("Pain Relief"); }} className={selected.category === "Pain Relief" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm cursor-pointer" : "px-3 py-2 min-h-10 bg-muted text-foreground text-xs font-medium rounded-lg hover:bg-accent transition-all cursor-pointer"}>Pain Relief</button><button onClick={() => { setSelected(s => ({ ...s, category: "Vitamins" })); toast("Vitamins"); }} className={selected.category === "Vitamins" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground text-xs font-semibold rounded-lg shadow-sm cursor-pointer" : "px-3 py-2 min-h-10 bg-muted text-foreground text-xs font-medium rounded-lg hover:bg-accent transition-all cursor-pointer"}>Vitamins</button><button className="px-3 py-2 min-h-10 bg-muted text-foreground text-xs font-medium rounded-lg hover:bg-accent transition-all cursor-pointer flex items-center gap-1" onClick={() => toast("More catalogue filters opened")}><Icon icon="lucide:funnel" className="text-xs" /> More Filters</button></div>
          </div>
          {/* Medicine Catalogue Table */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border"><th className="py-3 px-3 sm:px-5">Medicine Name &amp; Strength</th><th className="py-3 px-3 sm:px-5">SKU / Code</th><th className="py-3 px-3 sm:px-5">Category</th><th className="py-3 px-3 sm:px-5">Stock Level</th><th className="py-3 px-3 sm:px-5">Unit Price</th><th className="py-3 px-3 sm:px-5">Safety Threshold</th><th className="py-3 px-3 sm:px-5">Status</th><th className="py-3 px-3 sm:px-5 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {/* Item 1 */}
                  <tr className="hover:bg-muted/20" style={(done.deleted0 ? { display: 'none' } : undefined) ?? (matches("Lipitor 10mg Atorvastatin Calcium · Tablets SKU-LIP-10M Prescriptions 150 units $45.00 30 units In Stock", fields.search, selected.category === 'All Categories' ? '' : selected.category) ? undefined : { display: 'none' })}><td className="py-4 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon="lucide:activity" className="text-sm" /></div>
    <div>
      <h4 className="font-bold text-foreground">Lipitor 10mg</h4>
      <p className="text-[10px] text-muted-foreground">Atorvastatin Calcium · Tablets</p>
    </div>
  </div>
</td><td className="py-4 px-5 font-mono text-[11px] text-muted-foreground">SKU-LIP-10M</td><td className="py-4 px-5"><span className="bg-primary/10 text-primary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Prescriptions</span></td><td className="py-4 px-5 font-bold text-foreground">150 units</td><td className="py-4 px-5 font-semibold text-foreground">$45.00</td><td className="py-4 px-5 text-muted-foreground">30 units</td><td className="py-4 px-5"><span className="bg-tertiary/10 text-tertiary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-tertiary"></span> In Stock</span></td><td className="py-4 px-5 text-right">
  <div className="flex items-center justify-end gap-2"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Edit Item" aria-label="Edit Item" onClick={() => toast("Edit Item — Lipitor 10mg Atorvastatin Calcium · Tablets SKU-LI")}><Icon icon="lucide:pencil" className="text-sm" /></button><button className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete SKU" onClick={() => { toggleDone('deleted0'); toast("SKU deleted — Lipitor 10mg Atorvastatin Calcium · Tabl"); }}><Icon icon="lucide:trash-2" className="text-sm" /></button></div>
</td></tr>
                  {/* Item 2 */}
                  <tr className="hover:bg-muted/20" style={(done.deleted1 ? { display: 'none' } : undefined) ?? (matches("Advil Liqui-Gels 200mg Ibuprofen · Pain Relief SKU-ADV-200 Pain Relief 12 units $14.99 25 units Low Stock", fields.search, selected.category === 'All Categories' ? '' : selected.category) ? undefined : { display: 'none' })}><td className="py-4 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 flex items-center justify-center shrink-0"><Icon icon="lucide:activity" className="text-sm" /></div>
    <div>
      <h4 className="font-bold text-foreground">Advil Liqui-Gels 200mg</h4>
      <p className="text-[10px] text-muted-foreground">Ibuprofen · Pain Relief</p>
    </div>
  </div>
</td><td className="py-4 px-5 font-mono text-[11px] text-muted-foreground">SKU-ADV-200</td><td className="py-4 px-5"><span className="bg-secondary/10 text-secondary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Pain Relief</span></td><td className="py-4 px-5 font-bold text-amber-600">12 units</td><td className="py-4 px-5 font-semibold text-foreground">$14.99</td><td className="py-4 px-5 text-muted-foreground">25 units</td><td className="py-4 px-5"><span className="bg-amber-500/10 text-amber-600 px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-amber-500"></span> Low Stock</span></td><td className="py-4 px-5 text-right">
  <div className="flex items-center justify-end gap-2"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Edit Item" aria-label="Edit Item" onClick={() => toast("Edit Item — Advil Liqui-Gels 200mg Ibuprofen · Pain Relief SKU")}><Icon icon="lucide:pencil" className="text-sm" /></button><button className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete SKU" onClick={() => { toggleDone('deleted1'); toast("SKU deleted — Advil Liqui-Gels 200mg Ibuprofen · Pain "); }}><Icon icon="lucide:trash-2" className="text-sm" /></button></div>
</td></tr>
                  {/* Item 3 */}
                  <tr className="hover:bg-muted/20" style={(done.deleted2 ? { display: 'none' } : undefined) ?? (matches("Amoxicillin 500mg Antibiotic · Capsules SKU-AMX-500 Prescriptions 0 units $38.50 15 units Out of Stock", fields.search, selected.category === 'All Categories' ? '' : selected.category) ? undefined : { display: 'none' })}><td className="py-4 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0"><Icon icon="lucide:activity" className="text-sm" /></div>
    <div>
      <h4 className="font-bold text-foreground">Amoxicillin 500mg</h4>
      <p className="text-[10px] text-muted-foreground">Antibiotic · Capsules</p>
    </div>
  </div>
</td><td className="py-4 px-5 font-mono text-[11px] text-muted-foreground">SKU-AMX-500</td><td className="py-4 px-5"><span className="bg-primary/10 text-primary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Prescriptions</span></td><td className="py-4 px-5 font-bold text-destructive">0 units</td><td className="py-4 px-5 font-semibold text-foreground">$38.50</td><td className="py-4 px-5 text-muted-foreground">15 units</td><td className="py-4 px-5"><span className="bg-destructive/10 text-destructive-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-destructive"></span> Out of Stock</span></td><td className="py-4 px-5 text-right">
  <div className="flex items-center justify-end gap-2"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Edit Item" aria-label="Edit Item" onClick={() => toast("Edit Item — Amoxicillin 500mg Antibiotic · Capsules SKU-AMX-50")}><Icon icon="lucide:pencil" className="text-sm" /></button><button className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete SKU" onClick={() => { toggleDone('deleted2'); toast("SKU deleted — Amoxicillin 500mg Antibiotic · Capsules "); }}><Icon icon="lucide:trash-2" className="text-sm" /></button></div>
</td></tr>
                  {/* Item 4 */}
                  <tr className="hover:bg-muted/20" style={(done.deleted3 ? { display: 'none' } : undefined) ?? (matches("Centrum Multivitamins Daily Wellness · Tablets SKU-CEN-MUL Vitamins 420 units $19.95 50 units In Stock", fields.search, selected.category === 'All Categories' ? '' : selected.category) ? undefined : { display: 'none' })}><td className="py-4 px-5">
  <div className="flex items-center gap-3">
    <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-600 flex items-center justify-center shrink-0"><Icon icon="lucide:activity" className="text-sm" /></div>
    <div>
      <h4 className="font-bold text-foreground">Centrum Multivitamins</h4>
      <p className="text-[10px] text-muted-foreground">Daily Wellness · Tablets</p>
    </div>
  </div>
</td><td className="py-4 px-5 font-mono text-[11px] text-muted-foreground">SKU-CEN-MUL</td><td className="py-4 px-5"><span className="bg-emerald-500/10 text-emerald-600 px-2.5 py-0.5 rounded-full text-[10px] font-semibold">Vitamins</span></td><td className="py-4 px-5 font-bold text-foreground">420 units</td><td className="py-4 px-5 font-semibold text-foreground">$19.95</td><td className="py-4 px-5 text-muted-foreground">50 units</td><td className="py-4 px-5"><span className="bg-tertiary/10 text-tertiary-foreground px-2.5 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 w-fit"><span className="w-1 h-1 rounded-full bg-tertiary"></span> In Stock</span></td><td className="py-4 px-5 text-right">
  <div className="flex items-center justify-end gap-2"><button className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer" title="Edit Item" aria-label="Edit Item" onClick={() => toast("Edit Item — Centrum Multivitamins Daily Wellness · Tablets SKU")}><Icon icon="lucide:pencil" className="text-sm" /></button><button className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive cursor-pointer" title="Delete SKU" onClick={() => { toggleDone('deleted3'); toast("SKU deleted — Centrum Multivitamins Daily Wellness · T"); }}><Icon icon="lucide:trash-2" className="text-sm" /></button></div>
</td></tr>
                </tbody>
              </table>
            </div>
            {/* Table Pagination */}
            <div className="px-5 py-4 bg-muted/30 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Showing 1 to 4 of 348 SKUs</span>
              <div className="flex gap-2"><button className="px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { const p = Math.max(1, Number(selected.page) - 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Previous</button><button onClick={() => { setSelected(s => ({ ...s, page: "1" })); toast("Page 1"); }} className={selected.page === "1" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground rounded-lg font-semibold cursor-pointer" : "px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer"}>1</button><button onClick={() => { setSelected(s => ({ ...s, page: "2" })); toast("Page 2"); }} className={selected.page === "2" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground rounded-lg font-semibold cursor-pointer" : "px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer"}>2</button><button onClick={() => { setSelected(s => ({ ...s, page: "3" })); toast("Page 3"); }} className={selected.page === "3" ? "px-3 py-2 min-h-10 bg-primary text-primary-foreground rounded-lg font-semibold cursor-pointer" : "px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer"}>3</button><button className="px-3 py-2 min-h-10 bg-muted rounded-lg border border-border hover:bg-accent hover:text-foreground transition-all cursor-pointer" onClick={() => { const p = Math.min(3, Number(selected.page) + 1); setSelected(s => ({ ...s, page: String(p) })); toast('Page ' + p); }}>Next</button></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
