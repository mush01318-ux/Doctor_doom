import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { readCart, writeCart, cartTotals, STAMP_NOTE, type CartItem } from '../../utils/cartStore';
import MedicineStamp from '../../components/MedicineStamp';
export default function Cart({onNavigate,toast}:{onNavigate:(s:string)=>void;toast:(m:string)=>void}) {
  const [items,setItems]=useState<CartItem[]>(readCart);
  const [rxDoc,setRxDoc]=useState(''); const [confirmId,setConfirmId]=useState<number|null>(null);
  useEffect(()=>{const f=()=>setItems(readCart());window.addEventListener('careflow-cart',f);return()=>window.removeEventListener('careflow-cart',f);},[]);
  const save=(c:CartItem[])=>{setItems(c);writeCart(c);};
  const {count,total}=cartTotals(items); const delivery=items.length?40:0;
  const needsRx=items.some(i=>i.stamp==='Rx');
  return <div className="min-h-screen bg-background pb-24">
    <div className="bg-card px-5 py-4 border-b border-border flex items-center gap-3">
      <button aria-label="Back" onClick={()=>onNavigate('medicine')} className="cursor-pointer"><Icon icon="lucide:arrow-left"/></button>
      <div><h1 className="text-base font-heading font-bold">Cart</h1><p className="text-[10px] text-muted-foreground">{count} items</p></div>
    </div>
    <div className="p-5 space-y-4">
      {items.length===0 && <div className="text-center py-16 space-y-3"><Icon icon="lucide:shopping-cart" className="text-4xl mx-auto text-muted-foreground"/><p className="font-bold">Your cart is empty</p><button onClick={()=>onNavigate('medicine')} className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Browse medicines</button></div>}
      {items.map(i=><div key={i.id} className="bg-card border border-border rounded-xl p-4 space-y-2">
        <div className="flex justify-between gap-2"><div className="min-w-0"><p className="text-sm font-bold break-words">{i.name}</p><p className="text-[11px] text-muted-foreground">{i.detail}</p>
        <p className="flex items-center gap-2 mt-1"><span className="text-sm font-extrabold">₹{i.price}</span><MedicineStamp stamp={i.stamp}/></p>
        <p className="text-[10px] text-muted-foreground mt-1">{STAMP_NOTE[i.stamp]}</p></div>
        <div className="flex items-center gap-2 shrink-0">
          <button aria-label="Decrease" onClick={()=>save(items.map(x=>x.id===i.id?{...x,qty:Math.max(1,x.qty-1)}:x))} className="w-8 h-8 rounded-full bg-muted cursor-pointer">−</button>
          <b>{i.qty}</b>
          <button aria-label="Increase" onClick={()=>save(items.map(x=>x.id===i.id?{...x,qty:x.qty+1}:x))} className="w-8 h-8 rounded-full bg-muted cursor-pointer">+</button>
        </div></div>
        {confirmId===i.id
          ? <div className="flex gap-2 text-xs"><span className="flex-1">Remove this item?</span>
              <button onClick={()=>{save(items.filter(x=>x.id!==i.id));setConfirmId(null);}} className="font-bold text-destructive cursor-pointer">Remove</button>
              <button onClick={()=>setConfirmId(null)} className="cursor-pointer">Keep</button></div>
          : <button onClick={()=>setConfirmId(i.id)} className="text-xs font-bold text-destructive cursor-pointer">Remove</button>}
      </div>)}
      {needsRx && <label className="block bg-card border border-border rounded-xl p-4 text-xs font-bold">Upload prescription (required for Rx items)
        <input type="file" className="block mt-2 w-full min-w-0" onChange={e=>setRxDoc(e.target.files?.[0]?.name||'')}/>
        {rxDoc && <span className="block mt-1 text-emerald-700">{rxDoc} — pending staff verification</span>}</label>}
      {items.length>0 && <div className="bg-card border border-border rounded-xl p-4 space-y-2 text-sm">
        <h2 className="font-bold">Bill summary</h2>
        <p className="flex justify-between"><span>Subtotal</span><b>₹{total}</b></p>
        <p className="flex justify-between"><span>Delivery</span><b>₹{delivery}</b></p>
        <p className="flex justify-between border-t border-border pt-2"><span>Total</span><b>₹{total+delivery}</b></p>
        <button onClick={()=>{ if(needsRx&&!rxDoc){toast('Upload prescription for Rx items first');return;} toast('Checkout is demo-only — order placed for demo'); save([]); onNavigate('orders'); }}
          className="w-full bg-primary text-primary-foreground py-3 rounded-full font-bold text-sm cursor-pointer">Checkout</button>
      </div>}
    </div></div>;
}
