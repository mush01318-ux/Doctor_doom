import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied sample HTML (see frontend/ in repo).
export default function PatientMobileAppointmentBooking({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans overflow-x-hidden pb-24">
  {/* Header */}
  <header className="bg-card px-4 py-3 border-b border-border sticky top-0 z-10 shadow-sm flex items-center justify-between">
    <div className="flex items-center gap-3">
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent">
        <Icon icon="lucide:arrow-left" className="text-base"></Icon>
      </button>
      <div>
        <h3 className="font-heading font-bold text-sm text-foreground">Book Appointment</h3>
        <p className="text-[10px] text-muted-foreground">Secure clinic reservation in 3 steps</p>
      </div>
    </div>
    {/* Language Selector */}
    <div className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer shrink-0">
      <Icon icon="lucide:globe" className="text-xs"></Icon>
      <span>EN</span>
      <Icon icon="lucide:chevron-down" className="text-[8px]"></Icon>
    </div>
  </header>

  {/* Content */}
  <main className="flex-1 p-4 space-y-4">
    {/* Step 1: Select Doctor & Specialty */}
    <section className="space-y-2">
      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">1. Select Clinician</h4>
      <div className="bg-card rounded-xl border border-border p-3 flex items-center gap-3.5 shadow-sm">
        <img src="https://uxmagic.blob.core.windows.net/public/agent-images/doctor-avatar-1-1797289775640-n8aqbrfnu2e.png" alt="Dr. Sarah Jenkins" className="w-14 h-14 rounded-lg object-cover border border-border" width={1024} height={1024} />
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h5 className="font-heading font-bold text-xs text-foreground">Dr. Sarah Jenkins</h5>
            <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Cardiology</span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">MD, FACC · 12 Years Experience</p>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-500">
            <Icon icon="lucide:star" className="fill-amber-500"></Icon>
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
              <Icon icon="lucide:arrow-left" className="text-xs"></Icon>
            </button>
            <button className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground">
              <Icon icon="lucide:arrow-right" className="text-xs"></Icon>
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
            <span className="text-[10px] text-foreground/80">Tue</span>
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
      <Icon icon="lucide:info" className="text-amber-600 text-lg mt-0.5"></Icon>
      <p className="text-[10px] text-amber-800 leading-relaxed">
        <strong>Cancellation Policy:</strong> Rescheduling or cancelling is permitted up to 4 hours before the appointment. Late actions may incur a clinic service fee.
      </p>
    </div>
  </main>

  {/* Booking Actions Footer */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border p-4 flex gap-3 z-10 shadow-lg">
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex-1 py-3 bg-muted text-foreground text-xs font-bold rounded-xl hover:bg-accent text-center transition-all">
      Cancel
    </button>
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex-[2] py-3 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 text-center transition-all shadow-md">
      Confirm Appointment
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
