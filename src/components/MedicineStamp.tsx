import type { MedicineStamp as Stamp } from '../utils/orderStore';
const CLS:Record<Stamp,string>={Rx:'bg-destructive/10 text-destructive border-destructive/30',Specific:'bg-amber-500/10 text-amber-700 border-amber-500/40',OTC:'bg-emerald-500/10 text-emerald-700 border-emerald-500/40'};
export default function MedicineStamp({stamp}:{stamp:Stamp}) {
  return <span title={stamp} className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold leading-none ${CLS[stamp]}`}>{stamp}</span>;
}
