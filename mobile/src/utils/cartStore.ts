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
