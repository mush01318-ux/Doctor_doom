import { Icon } from '@iconify/react';
import MedicineStamp from '../../components/MedicineStamp';
import type { MedicineStamp as Stamp } from '../../utils/cartStore';
export interface OrderInfo { id:string; date:string; status:string; total:number; items:{name:string;qty:number;price:number;stamp:Stamp}[] }
export const ORDERS:OrderInfo[]=[
 {id:'CF-8924',date:'Today',status:'Out for Delivery',total:425,items:[{name:'Lipitor 10mg Tablets',qty:1,price:245,stamp:'Rx'},{name:'Vitamin C 500mg',qty:1,price:99,stamp:'OTC'},{name:'Cough Syrup 150ml',qty:1,price:81,stamp:'OTC'}]},
 {id:'CF-7103',date:'12 Dec 2026',status:'Delivered',total:289,items:[{name:'Amoxicillin 500mg',qty:1,price:189,stamp:'Rx'},{name:'Vitamin C 500mg',qty:1,price:100,stamp:'OTC'}]},
 {id:'CF-6591',date:'28 Nov 2026',status:'Delivered',total:120,items:[{name:'Vitamin D3 1000 IU',qty:1,price:120,stamp:'Specific'}]},
];
export function openOrder(o:OrderInfo){localStorage.setItem('careflow-order',JSON.stringify(o));}
const STEPS=['Placed','Verified','Packed','Out for Delivery','Delivered'];
export default function OrderDetail({onNavigate,toast,statusOnly}:{onNavigate:(s:string)=>void;toast:(m:string)=>void;statusOnly?:boolean}) {
  let o=ORDERS[0]; try{o=JSON.parse(localStorage.getItem('careflow-order')||'')||o;}catch{}
  if(statusOnly) o=ORDERS[0];
  const idx=Math.max(0,STEPS.indexOf(o.status));
  return <div className="min-h-screen bg-background pb-24">
    <div className="bg-card px-5 py-4 border-b border-border flex items-center gap-3">
      <button aria-label="Back" onClick={()=>onNavigate(statusOnly?'home':'orders')} className="cursor-pointer"><Icon icon="lucide:arrow-left"/></button>
      <div><h1 className="text-base font-heading font-bold">{statusOnly?'Medicine Order Status':'Order Details'}</h1><p className="text-[10px] text-muted-foreground">Order #{o.id} · {o.date}</p></div>
    </div>
    <div className="p-5 space-y-4">
      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <p className="font-bold text-sm">{o.status}</p>
        {STEPS.map((s,i)=><div key={s} className="flex items-center gap-3 text-xs"><span className={`w-5 h-5 rounded-full flex items-center justify-center ${i<=idx?'bg-primary text-primary-foreground':'bg-muted'}`}>{i<=idx?'✓':''}</span><span className={i<=idx?'font-bold':''}>{s}</span></div>)}
      </div>
      <div className="bg-card border border-border rounded-xl p-4 space-y-3"><h2 className="font-bold text-sm">Items</h2>
        {o.items.map(i=><div key={i.name} className="flex justify-between gap-2 text-xs"><span className="min-w-0 break-words">{i.name} × {i.qty}</span><span className="flex items-center gap-2 shrink-0"><b>₹{i.price*i.qty}</b><MedicineStamp stamp={i.stamp}/></span></div>)}
        <p className="flex justify-between border-t border-border pt-2 text-sm font-bold"><span>Total</span><span>₹{o.total}</span></p>
      </div>
      <div className="bg-card border border-border rounded-xl p-4 text-xs space-y-1"><h2 className="font-bold text-sm">Delivery address</h2><p>Alex Carter, MG Road, Bengaluru, Karnataka 560001</p></div>
      <button onClick={()=>toast('Invoice download is demo-only')} className="w-full bg-primary text-primary-foreground py-3 rounded-full font-bold text-sm cursor-pointer">Download invoice</button>
    </div></div>;
}
