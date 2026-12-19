import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (4-5f0e8322.html).
export default function PatientMobileAppointments({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans overflow-x-hidden pb-24">
  {/* CSS-only Interactive Tab Controllers */}
  <input type="radio" id="tab-my-appointments" name="appointment-main-tabs" className="peer/my-appts hidden" defaultChecked />
  <input type="radio" id="tab-book-new" name="appointment-main-tabs" className="peer/book-new hidden" />

  {/* Header */}
  <header className="bg-card px-4 py-3 border-b border-border sticky top-0 z-10 shadow-sm flex items-center justify-between">
    <div className="flex items-center gap-3">
      {/* Back button behavior depends on which view is active */}
      <div className="relative w-8 h-8">
        {/* Back button for My Appointments (goes to Home) */}
        <button data-uxm-link="Patient Mobile Home Dashboard" className="absolute inset-0 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent peer-checked/my-appts:flex hidden">
          <Icon icon="lucide:arrow-left" className="text-base" />
        </button>
        {/* Back button for New Booking (switches back to My Appointments tab) */}
        <label htmlFor="tab-my-appointments" className="absolute inset-0 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent cursor-pointer peer-checked/book-new:flex hidden">
          <Icon icon="lucide:arrow-left" className="text-base" />
        </label>
      </div>
      <div>
        {/* Dynamic Title based on Active Main Tab */}
        <h3 className="font-heading font-bold text-sm text-foreground block peer-checked/my-appts:block hidden">My Appointments</h3>
        <h3 className="font-heading font-bold text-sm text-foreground block peer-checked/book-new:block hidden">Book Appointment</h3>
        <p className="text-[10px] text-muted-foreground block peer-checked/my-appts:block hidden">Track and manage your scheduled clinic visits</p>
        <p className="text-[10px] text-muted-foreground block peer-checked/book-new:block hidden">Secure clinic reservation in 3 steps</p>
      </div>
    </div>
    {/* Language Selector */}
    <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer shrink-0">
      <Icon icon="lucide:globe" className="text-xs" />
      <span>EN</span>
      <Icon icon="lucide:chevron-down" className="text-[8px]" />
    </div>
  </header>

  {/* VIEW 1: MY APPOINTMENTS (PEER-CONTROLLED) */}
  <div className="peer-checked/my-appts:block hidden flex-1 p-4 space-y-4">
    {/* Quick Add "+ New Appointment" CTA */}
    <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground p-4 rounded-xl shadow-md relative overflow-hidden flex items-center justify-between">
      <div className="absolute right-0 bottom-0 w-24 h-24 bg-card/10 rounded-full translate-x-6 translate-y-6"></div>
      <div className="relative z-10 space-y-1">
        <h4 className="font-heading font-bold text-sm text-white">Need a checkup?</h4>
        <p className="text-[11px] text-white/80">Schedule a new consultation with our specialists</p>
      </div>
      <label htmlFor="tab-book-new" className="relative z-10 bg-card text-primary hover:bg-slate-50 text-xs font-bold py-2 px-3.5 rounded-lg flex items-center gap-1 shadow-sm cursor-pointer transition-all active:scale-95 shrink-0">
        <Icon icon="lucide:plus" className="text-xs" />
        <span>New Appointment</span>
      </label>
    </div>

    {/* Segmented Tab Bar for Sub-views (Upcoming, Completed, Cancelled) */}
    <div className="bg-muted p-1 rounded-lg grid grid-cols-3 text-center text-xs font-semibold relative">
      <input type="radio" id="subtab-upcoming" name="appt-subtabs" className="peer/sub-up hidden" defaultChecked />
      <input type="radio" id="subtab-completed" name="appt-subtabs" className="peer/sub-comp hidden" />
      <input type="radio" id="subtab-cancelled" name="appt-subtabs" className="peer/sub-canc hidden" />

      <label htmlFor="subtab-upcoming" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-up:bg-card peer-checked/sub-up:text-primary peer-checked/sub-up:shadow-sm">
        Upcoming
      </label>
      <label htmlFor="subtab-completed" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-comp:bg-card peer-checked/sub-comp:text-primary peer-checked/sub-comp:shadow-sm">
        Completed
      </label>
      <label htmlFor="subtab-cancelled" className="py-1.5 rounded-md cursor-pointer transition-all z-10 text-muted-foreground peer-checked/sub-canc:bg-card peer-checked/sub-canc:text-primary peer-checked/sub-canc:shadow-sm">
        Cancelled
      </label>

      {/* SUB-TAB 1: UPCOMING APPOINTMENTS */}
      <div className="peer-checked/sub-up:block hidden text-left mt-4 col-span-3 space-y-3">
        {/* Card 1 (Confirmed) */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-9041</span>
            <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Confirmed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              SJ
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Cardiology Clinic • Cardiology Dept</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-primary" />
              Today, Oct 12
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-primary" />
              2:30 PM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 border border-border hover:bg-muted text-foreground text-[11px] font-medium rounded-lg transition-all">
              Cancel Visit
            </button>
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary hover:bg-primary/95 text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Reschedule
            </label>
          </div>
        </div>

        {/* Card 2 (Pending) */}
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-8104</span>
            <span className="bg-amber-500/10 text-amber-600 text-[9px] font-bold px-2 py-0.5 rounded-full">Pending</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              MV
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Marcus Vance</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Pediatrics Clinic • General Checkup</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-secondary" />
              Oct 18, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-secondary" />
              10:00 AM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 border border-border hover:bg-muted text-foreground text-[11px] font-medium rounded-lg transition-all">
              Cancel Visit
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB 2: COMPLETED APPOINTMENTS */}
      <div className="peer-checked/sub-comp:block hidden text-left mt-4 col-span-3 space-y-3">
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3 opacity-90">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-7612</span>
            <span className="bg-emerald-500/10 text-emerald-600 text-[9px] font-bold px-2 py-0.5 rounded-full">Completed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-muted-foreground">
              SJ
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Cardiology Clinic • Consultation</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-muted-foreground" />
              Sep 28, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-muted-foreground" />
              11:15 AM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <button className="px-3 py-1.5 bg-muted text-foreground text-[11px] font-medium rounded-lg hover:bg-accent transition-all">
              View Summary
            </button>
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Book Again
            </label>
          </div>
        </div>
      </div>

      {/* SUB-TAB 3: CANCELLED APPOINTMENTS */}
      <div className="peer-checked/sub-canc:block hidden text-left mt-4 col-span-3 space-y-3">
        <div className="bg-card rounded-xl border border-border p-4 shadow-sm space-y-3 opacity-75">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-muted-foreground">ID: APPT-6411</span>
            <span className="bg-destructive/10 text-destructive-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Cancelled</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-xs text-slate-400">
              MV
            </div>
            <div>
              <h5 className="font-heading font-bold text-xs text-slate-500">Dr. Marcus Vance</h5>
              <p className="text-[11px] text-muted-foreground mt-0.5">Pediatrics Clinic • General Checkup</p>
            </div>
          </div>
          <div className="flex items-center gap-4 py-2 border-t border-b border-muted text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Icon icon="lucide:calendar" className="text-muted-foreground" />
              Sep 14, 2024
            </span>
            <span className="flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-muted-foreground" />
              03:30 PM
            </span>
          </div>
          <div className="flex gap-2 justify-end">
            <label htmlFor="tab-book-new" className="px-3 py-1.5 bg-primary text-primary-foreground text-[11px] font-semibold rounded-lg cursor-pointer transition-all">
              Rebook Appointment
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* VIEW 2: BOOK NEW APPOINTMENT (3-STEP FORM) */}
  <div className="peer-checked/book-new:block hidden flex-1 p-4 space-y-4">
    {/* Step 1: Select Doctor & Specialty */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">1. Select Clinician</h4>
      <div className="bg-card rounded-xl border border-border p-3 flex items-center gap-3.5 shadow-sm">
        <img src="https://uxmagic.blob.core.windows.net/public/agent-images/doctor-avatar-1-1797289775640-n8aqbrfnu2e.png" alt="Dr. Sarah Jenkins" className="w-14 h-14 rounded-lg object-cover border border-border" width="1024" height="1024" />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
            <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Cardiology</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">MD, FACC · 12 Years Experience</p>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-500">
            <Icon icon="lucide:star" className="fill-amber-500" />
            <span className="font-semibold">4.9</span>
            <span className="text-muted-foreground">(240 verified reviews)</span>
          </div>
        </div>
      </div>
    </section>

    {/* Step 2: Select Date & Time Slot */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">2. Choose Date &amp; Time</h4>
      
      {/* Calendar Row */}
      <div className="bg-card rounded-xl border border-border p-3 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-foreground">October 2024</span>
          <div className="flex gap-1">
            <button className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground">
              <Icon icon="lucide:arrow-left" className="text-xs" />
            </button>
            <button className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground">
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
          </div>
        </div>
        
        {/* Date Pills */}
        <div className="flex justify-between gap-1.5 overflow-x-auto pb-1">
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Mon</span>
            <span className="text-xs font-bold text-foreground mt-0.5">11</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-primary text-primary-foreground text-center flex flex-col items-center border border-transparent shadow-sm">
            <span className="text-[10px] text-primary-foreground/80">Tue</span>
            <span className="text-xs font-bold text-primary-foreground mt-0.5">12</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Wed</span>
            <span className="text-xs font-bold text-foreground mt-0.5">13</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Thu</span>
            <span className="text-xs font-bold text-foreground mt-0.5">14</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center border border-transparent hover:border-border">
            <span className="text-[10px] text-muted-foreground">Fri</span>
            <span className="text-xs font-bold text-foreground mt-0.5">15</span>
          </button>
          <button className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center opacity-40 cursor-not-allowed">
            <span className="text-[10px] text-muted-foreground">Sat</span>
            <span className="text-xs font-bold text-foreground mt-0.5">16</span>
          </button>
        </div>

        {/* Available Time Slot Pills */}
        <div className="mt-4">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Available Slots (Tomorrow)</p>
          <div className="grid grid-cols-3 gap-2">
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              09:00 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-primary bg-accent text-center text-xs text-accent-foreground font-semibold transition-all">
              10:30 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              11:00 AM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              02:00 PM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all">
              03:30 PM
            </button>
            <button className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground hover:bg-accent hover:border-primary transition-all opacity-40 cursor-not-allowed">
              04:00 PM
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* Step 3: Patient Details Form */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">3. Patient Information</h4>
      <div className="bg-card rounded-xl border border-border p-3.5 space-y-3 shadow-sm">
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Patient Full Name</label>
          <input type="text" defaultValue="Alexander Mercer" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Reason for Visit</label>
          <select className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all">
            <option>Routine Cardiovascular Checkup</option>
            <option>Chest Pain / Discomfort Evaluation</option>
            <option>Prescription Renewal</option>
            <option>Follow-up Consultation</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Contact Phone Number</label>
          <input type="tel" defaultValue="+1 (555) 234-5678" className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" />
        </div>
      </div>
    </section>

    {/* Confirmation & Notice */}
    <div className="bg-amber-500/5 border border-amber-500/20 p-3 rounded-xl flex items-start gap-2.5">
      <Icon icon="lucide:info" className="text-amber-600 text-lg mt-0.5" />
      <p className="text-[10px] text-amber-800 leading-relaxed">
        <strong>Cancellation Policy:</strong> Rescheduling or cancelling is permitted up to 4 hours before the appointment. Late actions may incur a clinic service fee.
      </p>
    </div>

    {/* Booking Actions Footer (inside the view container) */}
    <div className="pt-4 flex gap-3">
      <label htmlFor="tab-my-appointments" className="flex-1 py-3 bg-muted text-foreground text-xs font-bold rounded-xl hover:bg-accent text-center transition-all cursor-pointer">
        Cancel
      </label>
      <label htmlFor="tab-my-appointments" className="flex-[2] py-3 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 text-center transition-all shadow-md cursor-pointer">
        Confirm Appointment
      </label>
    </div>
  </div>

  {/* Sticky Bottom Navigation Bar */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
    {/* Home */}
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:house" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Home</span>
    </button>

    {/* Appointment (Active) */}
    <button data-uxm-link="Patient Mobile Appointment Booking" className="flex flex-col items-center flex-1 py-1 text-primary cursor-pointer">
      <Icon icon="lucide:calendar" className="text-xl mb-0.5" />
      <span className="text-[9px] font-bold">Appointment</span>
    </button>

    {/* Medicines */}
    <button data-uxm-link="Patient Mobile Feed Digest" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-uxm-link-frame="6b23ea22f1617fd132f2c4aa">
      <Icon icon="lucide:pill" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Medicines</span>
    </button>

    {/* My Orders */}
    <button data-uxm-link="Patient Mobile My Orders" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:shopping-bag" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">My Orders</span>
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
