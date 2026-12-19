import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (5-a1d4362c.html).
export default function PatientOrders({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Mock Mobile Status Bar */}
    <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-5 pt-3 pb-2 bg-card sticky top-0 z-50">
      <span className="font-semibold">09:41</span>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:signal" className="text-sm" />
          <Icon icon="lucide:wifi" className="text-sm" />
          <Icon icon="lucide:battery" className="text-sm" />
        </div>
      </div>
    </div>

    {/* Header */}
    <div className="bg-card px-5 py-4 border-b border-border flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button data-uxm-link="Patient Mobile Medicine Store" aria-label="Back to Medicine Store" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent hover:text-primary transition-all cursor-pointer">
          <Icon icon="lucide:chevron-left" className="text-lg" />
        </button>
        <div>
          <h1 className="text-base font-heading font-bold text-foreground">My Orders</h1>
          <p className="text-[10px] text-muted-foreground">Track prescriptions &amp; pharmacy orders</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button aria-label="Change language" className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </button>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-tertiary"></span>
        <span className="text-[10px] font-semibold text-tertiary-text">Live Sync</span>
      </div>
      </div>
    </div>

    {/* Active Order Live Tracker */}
    <div className="p-5">
      <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary flex items-center gap-1 mb-1">
              <Icon icon="lucide:truck" className="text-xs" />
              Active Order Tracker
            </span>
            <h3 className="text-sm font-heading font-bold text-foreground">Order #CF-8924</h3>
          </div>
          <span className="bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Icon icon="lucide:circle-check" className="text-xs" />
            Out for Delivery
          </span>
        </div>

        {/* Order Items Summary */}
        <div className="bg-muted/40 rounded-lg p-3 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground">Lipitor 10mg Tablets</span>
            <span className="font-semibold text-foreground">x30 (1 Pack)</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground">Vitamin C 500mg</span>
            <span className="font-semibold text-foreground">x1 Bottle</span>
          </div>
          <div className="border-t border-border/50 pt-2 flex justify-between items-center text-xs font-bold">
            <span className="text-foreground">Total Amount Paid</span>
            <span className="text-primary-text">$42.50</span>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-1">
            <div className="h-1.5 flex-1 bg-secondary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-secondary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-secondary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-secondary rounded-full"></div>
            <div className="h-1.5 flex-1 bg-muted rounded-full"></div>
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground font-medium">
            <span className="text-secondary font-bold">Placed</span>
            <span className="text-secondary font-bold">Packed</span>
            <span className="text-secondary font-bold">Shipped</span>
            <span className="text-secondary font-bold">On Way</span>
            <span>Arrived</span>
          </div>
        </div>

        <div className="pt-2 flex gap-2">
          <button className="flex-1 bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer">
            <Icon icon="lucide:map-pin" className="text-sm" />
            <span>Live Map Track</span>
          </button>
          <button className="bg-muted hover:bg-accent text-foreground border border-border text-xs font-medium py-2 px-3 rounded-lg transition-all cursor-pointer">
            Call Courier
          </button>
        </div>
      </div>
    </div>

    {/* Order History Section */}
    <div className="px-5 space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order History</h3>
        <span className="text-xs text-primary font-bold cursor-pointer hover:underline">View All</span>
      </div>

      {/* History Card 1 */}
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-xs font-bold text-foreground">Order #CF-7103</h4>
            <p className="text-[10px] text-muted-foreground">Delivered on Oct 02, 2024</p>
          </div>
          <span className="bg-tertiary/10 text-tertiary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Icon icon="lucide:circle-check" className="text-xs" />
            Delivered
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          Amoxicillin 500mg (20 capsules) • Vitamin D3 (1 bottle)
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-border/40">
          <span className="text-xs font-bold text-foreground">$28.90</span>
          <button className="bg-muted hover:bg-accent text-foreground text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer">
            <Icon icon="lucide:refresh-cw" className="text-xs" />
            Reorder
          </button>
        </div>
      </div>

      {/* History Card 2 */}
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-xs font-bold text-foreground">Order #CF-6591</h4>
            <p className="text-[10px] text-muted-foreground">Delivered on Sep 15, 2024</p>
          </div>
          <span className="bg-tertiary/10 text-tertiary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <Icon icon="lucide:circle-check" className="text-xs" />
            Delivered
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          Paracetamol 500mg (100 tablets)
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-border/40">
          <span className="text-xs font-bold text-foreground">$12.00</span>
          <button className="bg-muted hover:bg-accent text-foreground text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer">
            <Icon icon="lucide:refresh-cw" className="text-xs" />
            Reorder
          </button>
        </div>
      </div>
    </div>

    {/* Help & Support */}
    <div className="p-5">
      <div className="bg-muted/40 border border-border rounded-xl p-4 flex gap-3 items-start">
        <Icon icon="lucide:info" className="text-primary text-lg shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground">Prescription Verification</h4>
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">
            Orders containing prescription-only medicines require validation by our clinical staff before packaging. Check status in your clinical inbox.
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* Sticky Bottom Navigation Bar */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
    {/* Home */}
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:house" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Home</span>
    </button>

    {/* Appointment */}
    <button data-uxm-link="Patient Mobile Appointment Booking" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:calendar" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Appointment</span>
    </button>

    {/* Feed */}
    <button data-uxm-link="Patient Mobile Feed Digest" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-uxm-link-frame="6b23ea22f1617fd132f2c4aa">
      <Icon icon="lucide:newspaper" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Feed</span>
    </button>

    {/* Medicine (Active) */}
    <button data-uxm-link="Patient Mobile Medicine Store" className="flex flex-col items-center flex-1 py-1 text-primary cursor-pointer">
      <Icon icon="lucide:pill" className="text-xl mb-0.5" />
      <span className="text-[9px] font-bold">Medicine</span>
    </button>

    {/* Profile */}
    <button data-uxm-link="Patient Mobile Profile" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:user" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Profile</span>
    </button>
  </div>
</div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
