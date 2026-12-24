import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { readCart, writeCart, addToCart, cartTotals, billSummary, STAMP_NOTE, type CartItem, type MedicineStamp as Stamp } from '../../utils/cartStore';
import MedicineStamp from '../../components/MedicineStamp';
import QtyStepper from '../../components/QtyStepper';

// Recommended add-ons (demo catalogue slice; backend catalogue later).
const ADDONS: Omit<CartItem, 'qty'>[] = [
  { id: 3, name: 'Vitamin C 500mg', detail: '1 bottle · 60 tablets', price: 99, stamp: 'OTC' as Stamp },
  { id: 5, name: 'Paracetamol 500mg', detail: '100 tablets', price: 60, stamp: 'OTC' as Stamp },
  { id: 4, name: 'Vitamin D3 1000 IU', detail: '1 bottle · 90 softgels', price: 125, stamp: 'Specific' as Stamp },
  { id: 8, name: 'Cough Syrup 150ml', detail: 'Sugar-free', price: 84, stamp: 'OTC' as Stamp },
];
const SLOTS = ['Today, 6–8 PM', 'Tomorrow, 9–11 AM', 'Tomorrow, 6–8 PM'];
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return <section className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
    <h2 className="flex items-center gap-2 px-4 pt-4 pb-1 text-sm font-heading font-bold">
      <span className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon={icon} className="text-sm" /></span>{title}
    </h2>
    <div className="p-4 pt-2">{children}</div>
  </section>;
}
function Row({ label, value, bold, green }: { label: string; value: string; bold?: boolean; green?: boolean }) {
  return <p className={`flex items-center justify-between gap-3 py-1 text-[13px] ${bold ? 'font-extrabold text-sm' : ''}`}>
    <span className={bold ? '' : 'text-muted-foreground'}>{label}</span>
    <span className={green ? 'text-emerald-700 font-bold' : bold ? '' : 'font-semibold'}>{value}</span></p>;
}

export default function Cart({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [items, setItems] = useState<CartItem[]>(readCart);
  const [rxDoc, setRxDoc] = useState('');
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [slot, setSlot] = useState(SLOTS[0]);
  const [pay, setPay] = useState<'cod' | 'online'>('cod');
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState(false);
  useEffect(() => { const f = () => setItems(readCart()); window.addEventListener('careflow-cart', f); return () => window.removeEventListener('careflow-cart', f); }, []);
  const save = (c: CartItem[]) => { setItems(c); writeCart(c); };
  const { count } = cartTotals(items);
  const bill = billSummary(items, applied);
  const rxItems = items.filter(i => i.stamp === 'Rx');
  const addons = ADDONS.filter(a => !items.some(i => i.id === a.id));
  const checkout = () => {
    if (rxItems.length && !rxDoc) { toast('Upload prescription for Rx items first'); return; }
    toast(pay === 'cod' ? 'Order placed (demo) — pay on delivery' : 'Order placed (demo) — online payment simulated');
    save([]); onNavigate('orders');
  };

  return <div className="min-h-screen bg-background pb-44">
    <div className="sticky top-0 z-40 bg-card/95 backdrop-blur px-4 py-3 border-b border-border flex items-center gap-3">
      <button aria-label="Back" onClick={() => onNavigate('medicine')} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center cursor-pointer shrink-0"><Icon icon="lucide:arrow-left" /></button>
      <div className="min-w-0"><h1 className="text-base font-heading font-bold leading-tight">Cart</h1>
        <p className="text-[11px] text-muted-foreground"><span>{count}</span> <span>items</span></p></div>
      {bill.savings > 0 && <span className="ml-auto shrink-0 bg-emerald-500/10 text-emerald-700 border border-emerald-500/40 rounded-full px-2.5 py-1 text-[10px] font-extrabold">You save {inr(bill.savings + bill.discount)}</span>}
    </div>

    <div className="p-4 space-y-4">
      {items.length === 0 &&
        <div className="bg-card border border-border rounded-2xl shadow-sm text-center px-5 py-14 space-y-3">
          <span className="w-16 h-16 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center"><Icon icon="lucide:shopping-cart" className="text-3xl" /></span>
          <p className="font-heading font-bold">Your cart is empty</p>
          <p className="text-xs text-muted-foreground">Add medicines from the store and they will appear here.</p>
          <button onClick={() => onNavigate('medicine')} className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer">Browse medicines</button>
        </div>}

      {items.length > 0 && <>
        <Section title="Items" icon="lucide:shopping-basket">
          <div className="divide-y divide-border">
            {items.map(i => <div key={i.id} className="py-3 first:pt-1 last:pb-1 space-y-2">
              <div className="flex gap-3">
                <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon="lucide:pill" className="text-lg" /></span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold break-words leading-tight">{i.name}</p>
                  <p className="text-[11px] text-muted-foreground break-words">{i.detail}</p>
                  <p className="flex flex-wrap items-center gap-2 mt-1.5">
                    <span className="text-sm font-extrabold">{inr(i.price)}</span><MedicineStamp stamp={i.stamp} />
                    <span className="text-[11px] text-muted-foreground line-through">{inr(Math.round(i.price * 1.15))}</span>
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">{STAMP_NOTE[i.stamp]}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-extrabold">{inr(i.price * i.qty)}</p>
                  <div className="mt-2"><QtyStepper qty={i.qty} onChange={(q)=>{ if(q<=0){save(items.filter(x=>x.id!==i.id));toast('Removed from cart');} else save(items.map(x=>x.id===i.id?{...x,qty:q}:x)); }} /></div>
                </div>
              </div>
              {confirmId === i.id
                ? <div className="flex items-center gap-3 text-xs bg-destructive/5 border border-destructive/20 rounded-xl px-3 py-2">
                    <span className="flex-1 font-semibold">Remove this item?</span>
                    <button onClick={() => { save(items.filter(x => x.id !== i.id)); setConfirmId(null); toast('Removed from cart'); }} className="font-extrabold text-destructive cursor-pointer">Remove</button>
                    <button onClick={() => setConfirmId(null)} className="font-bold cursor-pointer">Keep</button></div>
                : <button onClick={() => setConfirmId(i.id)} className="text-xs font-bold text-destructive cursor-pointer">Remove</button>}
            </div>)}
          </div>
          <button onClick={() => onNavigate('medicine')} className="mt-2 text-xs font-extrabold text-primary cursor-pointer">+ Add more medicines</button>
        </Section>

        {rxItems.length > 0 && <Section title="Prescription required" icon="lucide:file-text">
          <div className="space-y-3">
            {rxItems.map(i => <p key={i.id} className="flex items-center gap-2 text-[13px]"><Icon icon="lucide:pill" className="text-destructive shrink-0" />
              <span className="flex-1 min-w-0 break-words font-semibold">{i.name}</span><MedicineStamp stamp={i.stamp} /></p>)}
            <label className="block border border-dashed border-primary/50 bg-primary/5 rounded-xl p-3.5 text-xs font-bold cursor-pointer">
              Upload prescription
              <span className="block text-[11px] font-medium text-muted-foreground mt-0.5">Required before checkout for Rx items. Staff verify it before dispatch.</span>
              <input type="file" className="block mt-2 w-full min-w-0 text-[11px]" onChange={e => setRxDoc(e.target.files?.[0]?.name || '')} />
            </label>
            {rxDoc
              ? <p className="flex items-center gap-2 text-xs font-bold text-emerald-700"><Icon icon="lucide:check-circle-2" className="shrink-0" /><span className="break-words">{rxDoc} — pending staff verification</span></p>
              : <p className="text-[11px] font-semibold text-amber-700">No prescription attached yet — checkout is blocked for Rx items.</p>}
          </div>
        </Section>}

        <Section title="Delivery" icon="lucide:truck">
          <div className="flex gap-3">
            <span className="w-9 h-9 rounded-full bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><Icon icon="lucide:map-pin" /></span>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold">Home</p>
              <p className="text-[11px] text-muted-foreground break-words">Alex Carter · MG Road, Bengaluru, Karnataka 560001 · +91 98765 43210</p>
            </div>
            <button onClick={() => toast('Address book opens here (demo)')} className="text-xs font-extrabold text-primary cursor-pointer shrink-0">Change</button>
          </div>
          <p className="text-xs font-bold mt-4 mb-2">Delivery slot</p>
          <div className="flex flex-wrap gap-2">
            {SLOTS.map(s => <button key={s} onClick={() => setSlot(s)}
              className={`text-[11px] font-bold px-3 py-2 rounded-full border cursor-pointer ${slot === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-border'}`}>{s}</button>)}
          </div>
          {bill.delivery > 0
            ? <div className="mt-4"><p className="text-[11px] font-semibold text-muted-foreground">Add {inr(499 - bill.subtotal)} more for free delivery</p>
                <div className="h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden"><div className="h-full bg-secondary rounded-full" style={{ width: `${Math.min(100, bill.subtotal / 499 * 100)}%` }} /></div></div>
            : <p className="mt-4 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700"><Icon icon="lucide:badge-check" />Free delivery unlocked</p>}
        </Section>

        <Section title="Payment method" icon="lucide:wallet">
          <div className="space-y-2">
            {([['cod', 'Cash on Delivery', 'Pay when your medicines arrive', 'lucide:banknote'],
               ['online', 'Pay Online', 'UPI, card or net banking (demo)', 'lucide:credit-card']] as const).map(([k, label, sub, icon]) =>
              <button key={k} onClick={() => setPay(k)} aria-pressed={pay === k}
                className={`w-full flex items-center gap-3 text-left rounded-xl border p-3.5 cursor-pointer ${pay === k ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}>
                <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon={icon} /></span>
                <span className="flex-1 min-w-0"><span className="block text-[13px] font-bold">{label}</span>
                  <span className="block text-[11px] text-muted-foreground">{sub}</span></span>
                <Icon icon={pay === k ? 'lucide:check-circle-2' : 'lucide:circle'} className={pay === k ? 'text-primary shrink-0' : 'text-muted-foreground shrink-0'} />
              </button>)}
          </div>
        </Section>
      </>}

      {addons.length > 0 && <Section title="Recommended add-ons" icon="lucide:sparkles">
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1">
          {addons.map(a => <div key={a.id} className="w-36 shrink-0 border border-border rounded-xl p-3 space-y-1.5">
            <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center"><Icon icon="lucide:pill" /></span>
            <p className="text-xs font-bold leading-tight break-words">{a.name}</p>
            <p className="text-[10px] text-muted-foreground break-words">{a.detail}</p>
            <p className="flex items-center gap-1.5"><span className="text-[13px] font-extrabold">{inr(a.price)}</span><MedicineStamp stamp={a.stamp} /></p>
            <button onClick={() => { addToCart(a); toast(`${a.name} added to cart`); }}
              className="w-full bg-primary text-primary-foreground text-[11px] font-bold py-2 rounded-full cursor-pointer">Add</button>
          </div>)}
        </div>
      </Section>}

      {items.length > 0 && <Section title="Summary" icon="lucide:receipt">
        <div className="flex gap-2 mb-3">
          <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Coupon code (try CARE10)"
            className="flex-1 min-w-0 border border-border rounded-full px-3.5 py-2 text-xs bg-card outline-none" />
          <button onClick={() => { if (coupon.trim() === 'CARE10') { setApplied(true); toast('CARE10 applied — 10% off up to ₹100'); } else { setApplied(false); toast('Coupon not valid (demo: CARE10)'); } }}
            className="bg-muted text-xs font-extrabold px-4 rounded-full cursor-pointer shrink-0">Apply</button>
        </div>
        <Row label="Subtotal" value={inr(bill.subtotal)} />
        <Row label="MRP savings" value={`− ${inr(bill.savings)}`} green />
        {bill.discount > 0 && <Row label="Coupon discount (CARE10)" value={`− ${inr(bill.discount)}`} green />}
        <Row label="Delivery" value={bill.delivery ? inr(bill.delivery) : 'Free'} green={!bill.delivery} />
        <Row label="GST (included in prices)" value={inr(bill.gst)} />
        <div className="border-t border-dashed border-border mt-2 pt-2">
          <Row label="Total to pay" value={inr(bill.total)} bold />
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">Prices include GST. {pay === 'cod' ? 'Pay on delivery.' : 'Online payment is simulated in this demo.'}</p>
      </Section>}
    </div>

    {items.length > 0 && <div className="fixed bottom-[76px] left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[406px] z-50 bg-card border border-border rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
      <div className="min-w-0">
        <p className="text-[10px] font-semibold text-muted-foreground">Total to pay</p>
        <p className="text-base font-extrabold leading-tight">{inr(bill.total)}</p>
        {bill.savings + bill.discount > 0 && <p className="text-[10px] font-bold text-emerald-700">You save {inr(bill.savings + bill.discount)}</p>}
      </div>
      <button onClick={checkout} className="ml-auto flex items-center gap-2 bg-primary text-primary-foreground font-extrabold text-sm px-5 py-3 rounded-full cursor-pointer shrink-0">
        Place order<Icon icon="lucide:arrow-right" /></button>
    </div>}
  </div>;
}
