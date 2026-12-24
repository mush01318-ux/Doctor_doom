export type MedicineStamp = 'Rx' | 'Specific' | 'OTC';
export interface CartItem { id:number; name:string; detail:string; price:number; stamp:MedicineStamp; qty:number }
const KEY='careflow-cart-v1';
export const STAMP_NOTE: Record<MedicineStamp,string> = {
  Rx:'Prescription required — upload at cart/checkout',
  Specific:'Clinic-specific / special handling',
  OTC:'Over the counter — no prescription needed',
};
export function readCart(): CartItem[] { try { const v=JSON.parse(localStorage.getItem(KEY)||'[]'); return Array.isArray(v)?v.filter(i=>i&&typeof i.price==='number'&&typeof i.qty==='number'):[]; } catch { return []; } }
export function writeCart(items:CartItem[]) { localStorage.setItem(KEY,JSON.stringify(items)); window.dispatchEvent(new Event('careflow-cart')); }
export function addToCart(p:Omit<CartItem,'qty'>) { const c=readCart(); const f=c.find(i=>i.id===p.id); if(f) f.qty++; else c.push({...p,qty:1}); writeCart(c); }
export function cartTotals(c=readCart()) { return { count:c.reduce((a,i)=>a+i.qty,0), total:c.reduce((a,i)=>a+i.qty*i.price,0) }; }
