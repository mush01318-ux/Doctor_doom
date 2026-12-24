import { useState } from 'react';
import { Icon } from '@iconify/react';
import DigiLockerImport from '../../components/DigiLockerImport';
interface Entry{name:string;detail:string;status:string;doc?:string;audit:string;removal?:boolean}
const SEED:Record<string,Entry[]>={allergies:[
 {name:'Penicillin',detail:'Severe',status:'Verified',doc:'Allergy report 2023.pdf',audit:'Verified by clinic staff'},
 {name:'Peanuts',detail:'Moderate',status:'Verified',doc:'Prescription record.pdf',audit:'Verified by clinic staff'}],
 history:[{name:'Hypertension',detail:'Since 2021',status:'Verified',doc:'Clinic record.pdf',audit:'Verified by clinic staff'}]};
export default function ClinicalList({kind,onNavigate,toast}:{kind:'allergies'|'history';onNavigate:(s:string)=>void;toast:(m:string)=>void}) {
  const key='careflow-'+kind;
  const [entries,setEntries]=useState<Entry[]>(()=>{try{return JSON.parse(localStorage.getItem(key)||'')||SEED[kind];}catch{return SEED[kind];}});
  const [manage,setManage]=useState(false); const [name,setName]=useState(''); const [doc,setDoc]=useState('');
  const [removing,setRemoving]=useState<string|null>(null); const [reason,setReason]=useState(''); const [rdoc,setRdoc]=useState('');
  const save=(e:Entry[])=>{setEntries(e);localStorage.setItem(key,JSON.stringify(e));};
  const title=kind==='allergies'?'Active Allergies':'Medical History';
  return <div className="min-h-screen bg-background pb-24">
    <div className="bg-card px-5 py-4 border-b border-border flex items-center gap-3">
      <button aria-label="Back" onClick={()=>onNavigate('profile')} className="cursor-pointer"><Icon icon="lucide:arrow-left"/></button>
      <div className="flex-1 min-w-0"><h1 className="text-base font-heading font-bold">{title}</h1><p className="text-[10px] text-muted-foreground">Verified clinical record — changes need a validating document</p></div>
      <button onClick={()=>setManage(!manage)} className="text-xs font-bold bg-primary text-primary-foreground px-3 py-2 rounded-full cursor-pointer">{manage?'Done':'Manage'}</button>
    </div>
    <div className="p-5 space-y-3">
      {entries.map(e=><div key={e.name} className="bg-card border border-border rounded-xl p-4 space-y-1">
        <p className="font-bold text-sm break-words">{e.name}</p><p className="text-xs text-muted-foreground">{e.detail}</p>
        <p className="text-[11px] font-bold">{e.removal?'Removal pending staff verification':e.status}</p>
        {e.doc&&<p className="text-[11px] text-muted-foreground">{e.doc}</p>}
        <p className="text-[10px] text-muted-foreground">{e.audit}</p>
        {manage&&!e.removal&&removing!==e.name&&<button onClick={()=>setRemoving(e.name)} className="text-xs font-bold text-destructive cursor-pointer">Request removal</button>}
        {removing===e.name&&<div className="space-y-2 pt-2">
          <input value={reason} onChange={x=>setReason(x.target.value)} placeholder="Reason for removal" className="w-full min-w-0 border border-border rounded-lg px-3 py-2 text-xs"/>
          <label className="block text-xs font-bold">Validating document (report / prescription)<input type="file" className="block w-full min-w-0 mt-1" onChange={x=>setRdoc(x.target.files?.[0]?.name||'')}/></label>
          <DigiLockerImport toast={toast} onImport={n=>setRdoc(n)} />{rdoc&&<p className="text-[11px]">{rdoc} — Verified, source DigiLocker</p>}
          <div className="flex gap-2"><button onClick={()=>{if(!reason.trim()||!rdoc){toast('Reason and validating document required');return;}save(entries.map(x=>x.name===e.name?{...x,removal:true,doc:rdoc,audit:'Removal requested by you — '+reason}:x));setRemoving(null);toast('Removal pending staff verification — entry stays visible');}} className="bg-destructive text-white px-3 py-2 rounded-full text-xs font-bold cursor-pointer">Confirm removal request</button>
          <button onClick={()=>setRemoving(null)} className="text-xs cursor-pointer">Cancel</button></div></div>}
      </div>)}
      {manage&&<div className="bg-card border border-border rounded-xl p-4 space-y-2">
        <h2 className="font-bold text-sm">Add entry</h2>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder={kind==='allergies'?'Allergy name':'Condition'} className="w-full min-w-0 border border-border rounded-lg px-3 py-2 text-xs"/>
        <label className="block text-xs font-bold">Validating document<input type="file" className="block w-full min-w-0 mt-1" onChange={e=>setDoc(e.target.files?.[0]?.name||'')}/></label>
        <DigiLockerImport toast={toast} onImport={n=>setDoc(n)} />{doc&&<p className="text-[11px]">{doc}</p>}
        <button onClick={()=>{if(!name.trim()){toast('Enter a name');return;}save([...entries,{name:name.trim(),detail:'Added by you',status:doc?(doc.includes('DigiLocker')?'Verified — source DigiLocker':'Document submitted — pending verification'):'Pending validating document',doc:doc||undefined,audit:'Added by you'}]);setName('');setDoc('');toast('Added — pending verification');}} className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Add</button>
      </div>}
    </div></div>;
}
