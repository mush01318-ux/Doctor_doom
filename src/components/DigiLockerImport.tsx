import {useState} from 'react';
import {Icon} from '@iconify/react';
// Mock DigiLocker import only — no real credentials, no API call. Real flow later:
// DigiLocker OAuth consent -> issuer document fetch -> store copy + verification status.
const TYPES=['Lab report','X-Ray / Scan report','Prescription','Discharge summary','Vaccination certificate','Other medical document'];
export default function DigiLockerImport({toast,onImport,label='Import from DigiLocker'}:{toast:(m:string)=>void;onImport:(docName:string)=>void;label?:string}){
 const [open,setOpen]=useState(false);const [type,setType]=useState(TYPES[0]);const [consent,setConsent]=useState(false);const [busy,setBusy]=useState(false);
 const run=()=>{if(!consent){toast('Please give consent to import from DigiLocker');return;}setBusy(true);
  setTimeout(()=>{setBusy(false);setOpen(false);setConsent(false);onImport(type+' — DigiLocker.pdf');toast('Imported from DigiLocker — verified source');},700);};
 return <>
  <button type="button" onClick={()=>setOpen(true)} className="w-full flex items-center justify-center gap-2 border border-primary text-primary px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer">
   <Icon icon="lucide:folder-down"/><span>{label}</span></button>
  {open&&<div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-2" role="dialog" aria-modal="true" aria-label="Import from DigiLocker">
   <div className="bg-card w-full max-w-[min(430px,calc(100vw-16px))] box-border rounded-2xl p-5 space-y-3 max-h-[92dvh] overflow-y-auto overflow-x-hidden">
    <div className="flex items-start gap-3"><div className="flex-1 min-w-0"><h2 className="font-heading font-bold text-sm">Import from DigiLocker</h2>
    <p className="text-[11px] text-muted-foreground break-words">डिजीलॉकर से आयात करें — choose a document type and consent. Demo only, no DigiLocker login here.</p></div>
    <button aria-label="Close" onClick={()=>setOpen(false)} className="cursor-pointer"><Icon icon="lucide:x"/></button></div>
    <label className="block text-xs font-bold">Document type
     <select value={type} onChange={e=>setType(e.target.value)} className="block w-full min-w-0 mt-1 border border-border rounded-lg px-3 py-2 text-xs bg-card">
      {TYPES.map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="flex gap-2 text-[11px] text-muted-foreground break-words cursor-pointer">
     <input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-0.5 shrink-0"/>
     <span>I consent to import this document from my DigiLocker and share it with the clinic for verification. / मैं सहमति देता/देती हूँ।</span></label>
    <button type="button" disabled={busy} onClick={run} className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer disabled:opacity-60">
     {busy?'Importing…':'Consent & Import (Demo)'}</button>
    <p className="text-[10px] text-muted-foreground">Imported documents show status: Verified — source DigiLocker.</p>
   </div></div>}
 </>;
}
