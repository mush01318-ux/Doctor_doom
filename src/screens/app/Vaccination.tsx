import { useState } from 'react';
import { Icon } from '@iconify/react';

// Vaccination Record — full phone screen from Profile (Profile tab stays
// active, floating cart hidden: Profile section). Demo data; backend later.
const DUE = [
  { id: 1, name: 'Influenza (Seasonal Flu)', dose: 'Annual dose', due: 'Due now', note: 'Recommended every year before flu season.' },
  { id: 2, name: 'COVID-19 Booster', dose: 'Booster dose', due: 'Due 15 Jan 2027', note: 'Booster after primary series.' },
  { id: 3, name: 'Tetanus (Td)', dose: 'Booster dose', due: 'Due Mar 2027', note: 'Every 10 years for adults.' },
];
const DONE = [
  { id: 1, name: 'COVID-19', dose: 'Dose 2 of 2', date: '12 Aug 2024', batch: 'Batch CV-2481', place: 'CareFlow Clinic' },
  { id: 2, name: 'COVID-19', dose: 'Dose 1 of 2', date: '14 Jul 2024', batch: 'Batch CV-2310', place: 'CareFlow Clinic' },
  { id: 3, name: 'Hepatitis B', dose: 'Dose 3 of 3', date: '03 Feb 2024', batch: 'Batch HB-774', place: 'CareFlow Clinic' },
  { id: 4, name: 'Tetanus (Td)', dose: 'Booster dose', date: '20 Mar 2017', batch: 'Batch TD-119', place: 'CareFlow Clinic' },
];
const REMIND_KEY = 'careflow-vaccine-reminders';

export default function Vaccination({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [remind, setRemind] = useState<boolean>(() => { try { return localStorage.getItem(REMIND_KEY) !== 'off'; } catch { return true; } });
  const [imported, setImported] = useState<string[]>([]);
  const toggleRemind = () => {
    const n = !remind; setRemind(n);
    try { localStorage.setItem(REMIND_KEY, n ? 'on' : 'off'); } catch { /* demo */ }
    toast(n ? 'Vaccination reminders on' : 'Vaccination reminders off');
  };
  return <div className="min-h-screen bg-background pb-24">
    <div className="sticky top-0 z-40 bg-card/95 backdrop-blur px-4 py-3 border-b border-border flex items-center gap-3">
      <button aria-label="Back" onClick={() => onNavigate('profile')} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center cursor-pointer shrink-0"><Icon icon="lucide:arrow-left" /></button>
      <div className="min-w-0"><h1 className="text-base font-heading font-bold leading-tight">Vaccination Record</h1>
        <p className="text-[11px] text-muted-foreground">Doses due, completed and certificates</p></div>
    </div>

    <div className="p-4 space-y-4">
      <div className="bg-card border border-border rounded-2xl shadow-sm p-4 flex items-center gap-4">
        <span className="w-14 h-14 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><Icon icon="lucide:shield-check" className="text-3xl" /></span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-heading font-bold">Alex Carter</p>
          <p className="text-[11px] text-muted-foreground"><span>{DONE.length}</span> <span>doses completed</span> · <span>{DUE.length}</span> <span>due</span></p>
          <span className="inline-flex items-center gap-1 mt-1.5 bg-emerald-500/10 text-emerald-700 border border-emerald-500/40 rounded-full px-2 py-0.5 text-[10px] font-extrabold"><Icon icon="lucide:badge-check" />Verified record</span>
        </div>
        <div className="flex flex-col gap-2 shrink-0">
          <button onClick={() => toast('Vaccination certificate download (demo)')} className="flex items-center gap-1.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-2 rounded-full cursor-pointer"><Icon icon="lucide:download" />Certificate</button>
          <button onClick={() => toast('Share certificate (demo)')} className="flex items-center gap-1.5 bg-muted text-[11px] font-bold px-3 py-2 rounded-full cursor-pointer"><Icon icon="lucide:share-2" />Share</button>
        </div>
      </div>

      <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <h2 className="flex items-center gap-2 px-4 pt-4 pb-1 text-sm font-heading font-bold">
          <span className="w-7 h-7 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0"><Icon icon="lucide:calendar-clock" className="text-sm" /></span>Doses due</h2>
        <div className="p-4 pt-2 divide-y divide-border">
          {DUE.map(v => <div key={v.id} className="py-3 first:pt-1 last:pb-1 flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0"><Icon icon="lucide:syringe" /></span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold break-words leading-tight">{v.name}</p>
              <p className="text-[11px] text-muted-foreground break-words">{v.dose} · {v.note}</p>
              <span className="inline-block mt-1.5 bg-amber-500/10 text-amber-700 border border-amber-500/40 rounded-full px-2 py-0.5 text-[10px] font-extrabold">{v.due}</span>
            </div>
            <button onClick={() => onNavigate('appointments')} className="self-start bg-primary text-primary-foreground text-[11px] font-bold px-3 py-2 rounded-full cursor-pointer shrink-0">Book</button>
          </div>)}
        </div>
        <div className="px-4 pb-4">
          <button onClick={toggleRemind} aria-pressed={remind} className="w-full flex items-center gap-3 border border-border rounded-xl p-3.5 text-left cursor-pointer">
            <Icon icon="lucide:bell-ring" className="text-primary shrink-0" />
            <span className="flex-1 min-w-0"><span className="block text-[13px] font-bold">Dose reminders</span>
              <span className="block text-[11px] text-muted-foreground">Remind me before a dose is due</span></span>
            <span className={`w-11 h-6 rounded-full p-0.5 shrink-0 ${remind ? 'bg-primary' : 'bg-muted'}`}>
              <span className={`block w-5 h-5 rounded-full bg-card shadow ${remind ? 'ml-auto' : ''}`} /></span>
          </button>
        </div>
      </section>

      <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <h2 className="flex items-center gap-2 px-4 pt-4 pb-1 text-sm font-heading font-bold">
          <span className="w-7 h-7 rounded-full bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0"><Icon icon="lucide:check-circle-2" className="text-sm" /></span>Completed doses</h2>
        <div className="p-4 pt-2 divide-y divide-border">
          {DONE.map(v => <div key={v.id} className="py-3 first:pt-1 last:pb-1 flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0"><Icon icon="lucide:syringe" /></span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold break-words leading-tight">{v.name}</p>
              <p className="text-[11px] text-muted-foreground break-words">{v.dose} · {v.date} · {v.batch} · {v.place}</p>
              <span className="inline-flex items-center gap-1 mt-1.5 bg-emerald-500/10 text-emerald-700 border border-emerald-500/40 rounded-full px-2 py-0.5 text-[10px] font-extrabold"><Icon icon="lucide:badge-check" />Verified</span>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0">
              <button aria-label="Download certificate" onClick={() => toast(`${v.name} certificate download (demo)`)} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center cursor-pointer"><Icon icon="lucide:download" className="text-sm" /></button>
              <button aria-label="Share certificate" onClick={() => toast(`${v.name} certificate share (demo)`)} className="w-8 h-8 rounded-full bg-muted flex items-center justify-center cursor-pointer"><Icon icon="lucide:share-2" className="text-sm" /></button>
            </div>
          </div>)}
          {imported.map((n, i) => <div key={i} className="py-3 flex gap-3">
            <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon="lucide:file-check-2" /></span>
            <div className="flex-1 min-w-0"><p className="text-sm font-bold break-words leading-tight">{n}</p>
              <span className="inline-block mt-1.5 bg-emerald-500/10 text-emerald-700 border border-emerald-500/40 rounded-full px-2 py-0.5 text-[10px] font-extrabold">Certificate on record</span></div>
          </div>)}
        </div>
      </section>

      <section className="bg-card border border-border rounded-2xl shadow-sm p-4 space-y-3">
        <h2 className="text-sm font-heading font-bold">Add a certificate</h2>
        <p className="text-[11px] text-muted-foreground">Import your vaccination certificate so due doses and records stay up to date.</p>
        <label className="block border border-dashed border-primary/50 bg-primary/5 rounded-xl p-3.5 text-xs font-bold cursor-pointer">
          Upload certificate
          <input type="file" className="block mt-2 w-full min-w-0 text-[11px]"
            onChange={e => { const n = e.target.files?.[0]?.name; if (n) { setImported(x => [n, ...x]); toast('Certificate uploaded — pending staff verification'); } }} />
        </label>
      </section>
    </div>
  </div>;
}
