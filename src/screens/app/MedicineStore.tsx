import { useMemo, useState } from 'react';
import { Icon } from '@iconify/react';

// Medicine Store — kept from the previous build (not in the new sample set),
// adapted to onNavigate/toast props. Reached from the bottom-nav "Medicine"
// tab (parent shell, Medicine active) and Home "Order Medicine".
// "My Orders" button below visits the orders screen; Orders back returns here.
const CATEGORIES = ['All', 'Prescription', 'Vitamins', 'Pain Relief', 'Cold & Flu'];
const PRODUCTS = [
  { id: 1, name: 'Lipitor 10mg Tablets', detail: '30 tablets · 1 pack', price: 24.5, category: 'Prescription', rx: true },
  { id: 2, name: 'Amoxicillin 500mg', detail: '20 capsules', price: 18.9, category: 'Prescription', rx: true },
  { id: 3, name: 'Vitamin C 500mg', detail: '1 bottle · 60 tablets', price: 9.99, category: 'Vitamins', rx: false },
  { id: 4, name: 'Vitamin D3 1000 IU', detail: '1 bottle · 90 softgels', price: 12.5, category: 'Vitamins', rx: false },
  { id: 5, name: 'Paracetamol 500mg', detail: '100 tablets', price: 6.0, category: 'Pain Relief', rx: false },
  { id: 6, name: 'Ibuprofen 200mg', detail: '50 tablets', price: 7.75, category: 'Pain Relief', rx: false },
  { id: 7, name: 'Cold & Flu Relief', detail: '24 caplets', price: 11.25, category: 'Cold & Flu', rx: false },
  { id: 8, name: 'Cough Syrup 150ml', detail: 'Sugar-free', price: 8.4, category: 'Cold & Flu', rx: false },
];

export default function MedicineStore({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<Record<number, number>>({});
  const items = useMemo(() => PRODUCTS.filter((p) =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase())), [query, category]);
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (p: typeof PRODUCTS[number]) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    toast(`${p.name} added to cart${p.rx ? ' — prescription check at checkout' : ''}`);
  };
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="bg-card px-5 py-4 border-b border-border flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('home')} aria-label="Back to Home" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent transition-all cursor-pointer">
              <Icon icon="lucide:chevron-left" className="text-lg" />
            </button>
            <div>
              <h1 className="text-base font-heading font-bold text-foreground">Medicine Store</h1>
              <p className="text-[10px] text-muted-foreground">Order prescriptions &amp; pharmacy essentials</p>
            </div>
          </div>
          <button onClick={() => onNavigate('orders')} className="flex items-center gap-1.5 bg-primary text-primary-foreground text-[11px] font-bold px-3 py-2 rounded-full hover:opacity-90 transition-all cursor-pointer">
            <Icon icon="lucide:shopping-bag" className="text-sm" /> My Orders
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2.5 border border-border">
            <Icon icon="lucide:search" className="text-muted-foreground" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search medicines…" className="bg-transparent outline-none text-sm flex-1 text-foreground" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`text-[11px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer transition-all ${category === c ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'}`}>{c}</button>
            ))}
          </div>
          {cartCount > 0 && (
            <div className="bg-secondary/10 border border-secondary/30 rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">{cartCount} item{cartCount > 1 ? 's' : ''} in cart</span>
              <button onClick={() => toast('Checkout is demo-only — backend connects later')} className="bg-primary text-primary-foreground text-[11px] font-bold px-3 py-1.5 rounded-full cursor-pointer">Checkout</button>
            </div>
          )}
          <div className="space-y-3">
            {items.map((p) => (
              <div key={p.id} className="bg-card rounded-xl border border-border p-4 shadow-sm flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Icon icon="lucide:pill" className="text-lg" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground leading-tight">{p.name}</p>
                  <p className="text-[11px] text-muted-foreground">{p.detail}{p.rx ? ' · Prescription required' : ''}</p>
                  <p className="text-sm font-extrabold text-foreground mt-1">${p.price.toFixed(2)}</p>
                </div>
                <button onClick={() => add(p)} className="bg-primary text-primary-foreground text-[11px] font-bold px-3 py-2 rounded-full hover:opacity-90 transition-all cursor-pointer shrink-0">
                  {cart[p.id] ? `Add (${cart[p.id]})` : 'Add to Cart'}
                </button>
              </div>
            ))}
            {items.length === 0 && <p className="text-sm text-muted-foreground text-center py-6">No medicines match your search.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
