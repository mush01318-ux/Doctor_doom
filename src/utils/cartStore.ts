export type MedicineStamp = 'Rx' | 'Specific' | 'OTC';
export interface CartItem { id:number; name:string; detail:string; price:number; stamp:MedicineStamp; qty:number }
const KEY='careflow-cart-v1';
export const STAMP_NOTE: Record<MedicineStamp,string> = {
  Rx:'Prescription required — upload at cart/checkout',
  Specific:'Clinic-specific / special handling',
  OTC:'Over the counter — no prescription needed',
};
// Guarded parse: legacy/corrupt storage must never crash the app (blank page).
export function readCart(): CartItem[] {
  try {
    const v=JSON.parse(localStorage.getItem(KEY)||'[]');
    if(!Array.isArray(v)) return [];
    return v.filter(i=>i && typeof i.id==='number' && typeof i.price==='number' && typeof i.qty==='number' && i.qty>0)
      .map(i=>({id:i.id,name:String(i.name||'Medicine'),detail:String(i.detail||''),price:i.price,
        stamp:(['Rx','Specific','OTC'].includes(i.stamp)?i.stamp:'OTC') as MedicineStamp,qty:i.qty}));
  } catch { return []; }
}
export function writeCart(items:CartItem[]) { localStorage.setItem(KEY,JSON.stringify(items)); window.dispatchEvent(new Event('careflow-cart')); }
export function addToCart(p:Omit<CartItem,'qty'>) { const c=readCart(); const f=c.find(i=>i.id===p.id); if(f) f.qty++; else c.push({...p,qty:1}); writeCart(c); }
export function cartTotals(c=readCart()) { return { count:c.reduce((a,i)=>a+i.qty,0), total:c.reduce((a,i)=>a+i.qty*i.price,0) }; }
// Bill math (demo): MRP = price x1.15 for savings display, delivery free >= Rs499
// else Rs49, CARE10 = 10% off up to Rs100, GST 5% already included in prices.
export function billSummary(items:CartItem[], couponApplied=false) {
  const subtotal=items.reduce((a,i)=>a+i.price*i.qty,0);
  const mrp=items.reduce((a,i)=>a+Math.round(i.price*1.15)*i.qty,0);
  const discount=couponApplied?Math.min(100,Math.round(subtotal*0.10)):0;
  const delivery=items.length===0||subtotal-discount>=499?0:49;
  const gst=Math.round((subtotal-discount)*5/105);
  return { subtotal, mrp, savings:mrp-subtotal, discount, delivery, gst,
    total:Math.max(0,subtotal-discount)+delivery };
}
