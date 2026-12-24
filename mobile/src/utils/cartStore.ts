export type MedicineStamp = 'Rx' | 'Specific' | 'OTC';
export type CartItem = { id: number; name: string; detail: string; price: number; stamp: MedicineStamp; qty: number };
let items: CartItem[] = []; const listeners = new Set<() => void>();
export const readCart = () => items;
export const cartTotals = (list: CartItem[] = items) => ({ count: list.reduce((a,i)=>a+i.qty,0), total: list.reduce((a,i)=>a+i.qty*i.price,0) });
const emit = () => listeners.forEach(f=>f());
export const subscribeCart = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export function addToCart(p: Omit<CartItem,'qty'>) { const e = items.find(i=>i.id===p.id); items = e ? items.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i) : [...items,{...p,qty:1}]; emit(); }
export function setQty(id: number, qty: number) { items = qty<=0 ? items.filter(i=>i.id!==id) : items.map(i=>i.id===id?{...i,qty}:i); emit(); }
export function clearCart() { items=[]; emit(); }

// Bill math (demo), mirrors web: MRP x1.15, delivery free >= Rs499 else Rs49,
// CARE10 10% up to Rs100, GST 5% included in prices.
export function billSummary(list: CartItem[] = items, couponApplied = false) {
  const subtotal = list.reduce((a,i)=>a+i.price*i.qty,0);
  const mrp = list.reduce((a,i)=>a+Math.round(i.price*1.15)*i.qty,0);
  const discount = couponApplied ? Math.min(100, Math.round(subtotal*0.10)) : 0;
  const delivery = list.length===0 || subtotal-discount>=499 ? 0 : 49;
  const gst = Math.round((subtotal-discount)*5/105);
  return { subtotal, mrp, savings: mrp-subtotal, discount, delivery, gst,
    total: Math.max(0, subtotal-discount)+delivery };
}
