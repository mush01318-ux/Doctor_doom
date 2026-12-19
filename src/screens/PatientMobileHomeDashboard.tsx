import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (3-716b14b1.html).
export default function PatientMobileHomeDashboard({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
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

    {/* Patient Header */}
    <div className="bg-card px-5 pt-4 pb-5 border-b border-border">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Stylized Custom Patient Avatar */}
          <div className="w-11 h-11 rounded-full border-2 border-primary bg-accent flex items-center justify-center relative shadow-sm">
            <span className="text-xs font-bold text-accent-foreground">AC</span>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary rounded-full border-2 border-card"></span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">Welcome back,</p>
            <h2 className="text-base font-heading font-bold text-foreground">Alex Carter</h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button aria-label="Change language" className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </button>
          {/* Notification Bell */}
          <button data-uxm-link="Patient Mobile Home Dashboard" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative hover:bg-accent hover:text-primary transition-colors cursor-pointer">
            <Icon icon="lucide:bell" className="text-lg" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mt-4 relative">
        <span className="absolute inset-y-0 left-3.5 flex items-center text-muted-foreground">
          <Icon icon="lucide:search" className="text-lg" />
        </span>
        <input type="text" placeholder="Search doctors, medicines, guides..." className="w-full bg-muted border border-transparent focus:border-primary focus:bg-card rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-foreground placeholder-muted-foreground focus:outline-none transition-all" />
      </div>
    </div>

    {/* Active Banners (Dynamic Feed) */}
    <div className="px-5 mt-5 space-y-4">
      {/* Active Appointment Status Banner */}
      <div className="bg-accent text-accent-foreground p-4 rounded-xl border border-primary/20 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-full -mr-4 -mt-4"></div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-accent-foreground flex items-center gap-1">
            <Icon icon="lucide:calendar" className="text-xs" />
            Upcoming Appointment
          </span>
          <span className="bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Confirmed</span>
        </div>
        <div className="flex items-center gap-3">
          {/* Stylized Doctor Avatar */}
          <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-xs text-primary shadow-sm">
            SJ
          </div>
          <div>
            <h3 className="text-sm font-heading font-bold text-foreground">Dr. Sarah Jenkins</h3>
            <p className="text-xs text-accent-foreground mt-0.5">Cardiology Clinic • Today, 2:30 PM</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all cursor-pointer">
            <span>View Details</span>
            <Icon icon="lucide:chevron-right" className="text-xs" />
          </button>
          <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card/85 hover:bg-card text-foreground border border-border text-xs font-medium py-1.5 px-3 rounded-lg transition-all cursor-pointer">
            Reschedule
          </button>
        </div>
      </div>

      {/* Active Order Status Banner */}
      <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
            <Icon icon="lucide:truck" className="text-xs" />
            Medicine Order Status
          </span>
          <span className="text-secondary font-semibold text-xs">Out for Delivery</span>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <h4 className="text-xs font-bold text-foreground">Order #CF-8924</h4>
            <p className="text-[11px] text-muted-foreground mt-0.5">3 Prescribed Items • Total $42.50</p>
          </div>
          <button data-uxm-link="Patient Mobile My Orders" className="flex items-center gap-1 bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-1 rounded-md hover:bg-secondary/20 transition-all cursor-pointer">
            <Icon icon="lucide:circle-check" className="text-xs" />
            <span>Track Live</span>
          </button>
        </div>
        {/* Simple progress stepper */}
        <div className="mt-3.5 flex items-center justify-between gap-1">
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-secondary rounded-full"></div>
          <div className="h-1 flex-1 bg-muted rounded-full"></div>
        </div>
        <div className="flex justify-between text-[9px] text-muted-foreground mt-1.5 font-medium">
          <span>Placed</span>
          <span>Packed</span>
          <span>Dispatched</span>
          <span className="text-secondary font-bold">On the Way</span>
          <span>Delivered</span>
        </div>
      </div>
    </div>

    {/* Quick Action Tiles Grid */}
    <div className="px-5 mt-6">
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Quick Services</h3>
      <div className="grid grid-cols-3 gap-2.5">
        {/* Book Appointment */}
        <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card hover:bg-accent/30 border border-primary/25 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:calendar-plus" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Book Appointment</span>
        </button>

        {/* My Appointments */}
        <button data-uxm-link="Patient Mobile Appointment Booking" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:calendar" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">My Appointments</span>
        </button>

        {/* Order Medicine */}
        <button data-uxm-link="Patient Mobile Medicine Store" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer" data-uxm-link-frame="6b23ea22f1617fd132f2c4aa">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:pill" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Order Medicine</span>
        </button>

        {/* My Orders */}
        <button data-uxm-link="Patient Mobile My Orders" className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:shopping-bag" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">My Orders</span>
        </button>

        {/* Live My Lecture */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:video" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Live Lecture</span>
        </button>

        {/* My Prescription */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:file-text" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Prescriptions</span>
        </button>

        {/* Daily Activity */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:activity" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Daily Activity</span>
        </button>

        {/* Health & Safety Guide */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:shield-alert" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Safety Guide</span>
        </button>

        {/* Useful Tools */}
        <button className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
            <Icon icon="lucide:wrench" className="text-lg" />
          </div>
          <span className="text-[11px] font-semibold text-foreground leading-tight">Useful Tools</span>
        </button>
      </div>
    </div>

    {/* Today's Health Tip Card */}
    <div className="px-5 mt-6">
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1">
            <Icon icon="lucide:zap" className="text-xs" />
            Today's Health Tip
          </span>
          <span className="text-[10px] text-muted-foreground">Updated Daily</span>
        </div>
        <div className="flex gap-4 items-start">
          <div className="flex-1">
            <h4 className="text-xs font-bold text-foreground leading-tight">Stay Hydrated!</h4>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
              Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.
            </p>
            <button className="text-primary text-[10px] font-bold mt-2 flex items-center gap-0.5 hover:underline cursor-pointer">
              <span>Read Full Guide</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
          </div>
          <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-border">
            <img src="https://uxmagic.blob.core.windows.net/public/agent-images/wellness-tip-1797293780814-ph4xsyf8bxo.png" alt="Hydration wellness tip" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>

    {/* Clinical Disclaimer */}
    <div className="px-5 mt-6 mb-4 text-center">
      <div className="bg-muted/50 rounded-lg p-3 border border-border/50">
        <p className="text-[9px] text-muted-foreground leading-relaxed">
          CareFlow Pro is a secure clinical companion. This dashboard is designed for patient engagement. In case of emergency, please dial emergency services immediately.
        </p>
      </div>
    </div>
  </div>

  {/* Sticky Bottom Navigation Bar */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
    {/* Home (Active) */}
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex flex-col items-center flex-1 py-1 text-primary cursor-pointer">
      <Icon icon="lucide:house" className="text-xl mb-0.5" />
      <span className="text-[9px] font-bold">Home</span>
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

    {/* Medicine */}
    <button data-uxm-link="Patient Mobile Medicine Store" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:pill" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Medicine</span>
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
