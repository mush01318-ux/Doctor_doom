/*
 * UXMAGIC AI — Generated React export
 *
 * Installation Steps:
 *   npm install react react-dom @iconify/react
 *   npm install tailwindcss @tailwindcss/vite
 * (User must configure Vite + @tailwindcss/vite.)
 *
 * Import the companion stylesheet once from your app entry:
 *   import "./index.css";
 * It carries the theme tokens this component's classes depend on — without it
 * the screen renders unstyled. Fonts load from it too.
 *
 * Use npm packages only: React, Tailwind className strings, @iconify/react Icon component for icons (<iconify-icon> → <Icon icon="collection:name" />).
*/

import { useState } from "react";
import { Icon } from "@iconify/react";

interface DatePill {
  day: string;
  date: string;
  disabled?: boolean;
}

interface TimeSlot {
  time: string;
  disabled?: boolean;
}

export default function App({ onBack }: { onBack?: () => void }) {
  // State for Date Selection
  const [selectedDate, setSelectedDate] = useState<string>("12");
  
  // State for Time Slot Selection
  const [selectedSlot, setSelectedSlot] = useState<string>("10:30 AM");

  // State for Patient Form
  const [patientName, setPatientName] = useState<string>("Aarav Sharma");
  const [reason, setReason] = useState<string>("Routine Cardiovascular Checkup");
  const [phone, setPhone] = useState<string>("+91 98765 43210");

  // State for Confirmation Modal
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; slot?: string }>({});
  const [monthOffset, setMonthOffset] = useState(0);
  const [doctor, setDoctor] = useState("Dr. Priya Nair");
  const doctors = [
    { name: "Dr. Priya Nair", spec: "Cardiology", fee: 500, exp: "MD · 12 Years Experience" },
    { name: "Dr. Arjun Rao", spec: "General Medicine", fee: 400, exp: "MBBS, MD · 9 Years Experience" },
    { name: "Dr. Sana Khan", spec: "Dermatology", fee: 450, exp: "MD · 7 Years Experience" },
  ];
  const monthNames = ["December 2026", "January 2027", "February 2027"];
  const baseDay = 11 + monthOffset * 7;
  const dates: DatePill[] = ["Mon","Tue","Wed","Thu","Fri","Sat"].map((day, i) => ({
    day, date: String(baseDay + i), disabled: i === 5,
  }));

  const slots: TimeSlot[] = [
    { time: "09:00 AM" },
    { time: "10:30 AM" },
    { time: "11:00 AM" },
    { time: "02:00 PM" },
    { time: "03:30 PM" },
    { time: "04:00 PM", disabled: true },
  ];

  const handleConfirm = () => {
    const next: { name?: string; phone?: string; slot?: string } = {};
    if (patientName.trim().length < 3) next.name = "Enter the patient full name.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10))) next.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!selectedSlot) next.slot = "Select a time slot.";
    setErrors(next);
    if (Object.keys(next).length > 0) { setStatusMessage("Please fix the highlighted fields."); return; }
    setStatusMessage("");
    setShowSuccessModal(true);
  };

  const handleReset = () => {
    setShowSuccessModal(false);
    setSelectedSlot("");
    setStatusMessage("Booking saved. You can book another appointment.");
  };
  const handleCancel = () => {
    setSelectedSlot(""); setErrors({});
    setPatientName("Aarav Sharma"); setPhone("+91 98765 43210");
    setReason("Routine Cardiovascular Checkup");
    setStatusMessage("Booking cancelled. No slot was reserved — form reset.");
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative text-foreground font-sans overflow-x-hidden pb-24">
      {statusMessage && (<div className="mx-4 mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground">{statusMessage}</div>)}
      {/* Header */}
      <header className="bg-card px-4 py-3 border-b border-border sticky top-0 z-10 shadow-sm flex items-center gap-3">
        <button 
          onClick={() => (onBack ? onBack() : setStatusMessage("Use the top navigation to return to the dashboard."))}
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent transition-colors"
        >
          <Icon icon="lucide:arrow-left" className="text-base" />
        </button>
        <div>
          <h3 className="font-heading font-bold text-sm text-foreground">Book Appointment</h3>
          <p className="text-[10px] text-muted-foreground">Secure clinic reservation in 3 steps</p>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 p-4 space-y-4">
        {/* Step 1: Select Doctor & Specialty */}
        <section className="space-y-2">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">1. Select Clinician</h4>
          <div className="bg-card rounded-xl border border-border p-3 flex items-center gap-3.5 shadow-sm">
            <img 
              src="https://uxmagic.blob.core.windows.net/public/agent-images/doctor-avatar-1-1797289775640-n8aqbrfnu2e.png" 
              alt="Dr. Priya Nair" 
              className="w-14 h-14 rounded-lg object-cover border border-border" 
              width="1024" 
              height="1024" 
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h5 className="font-heading font-bold text-xs text-foreground">{doctor}</h5>
                <span className="bg-accent text-accent-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">{doctors.find((d) => d.name === doctor)?.spec}</span>
              </div>
              <p className="text-[11px] text-muted-foreground mt-0.5">{doctors.find((d) => d.name === doctor)?.exp} · Fee ₹{doctors.find((d) => d.name === doctor)?.fee}</p>
              <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-500">
                <Icon icon="lucide:star" className="fill-amber-500 text-xs" />
                <span className="font-semibold">4.9</span>
                <span className="text-muted-foreground">(240 verified reviews)</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {doctors.map((d) => (
              <button key={d.name} onClick={() => { setDoctor(d.name); setStatusMessage(`Selected ${d.name} (${d.spec}, ₹${d.fee}).`); }}
                className={`flex-1 py-2 px-1 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${doctor === d.name ? "border-primary bg-accent" : "border-border bg-card hover:bg-accent"}`}>
                {d.name.replace("Dr. ", "Dr. ")}<br /><span className="font-medium text-muted-foreground">{d.spec} • ₹{d.fee}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Select Date & Time Slot */}
        <section className="space-y-2">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">2. Choose Date &amp; Time</h4>
          
          {/* Calendar Row */}
          <div className="bg-card rounded-xl border border-border p-3 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-foreground">{monthNames[monthOffset]}</span>
              <div className="flex gap-1">
                <button aria-label="Previous week" disabled={monthOffset === 0} onClick={() => { setMonthOffset(Math.max(0, monthOffset - 1)); setSelectedDate(String(baseDay - 7 + 1)); }} className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40 cursor-pointer">
                  <Icon icon="lucide:arrow-left" className="text-xs" />
                </button>
                <button aria-label="Next week" disabled={monthOffset === monthNames.length - 1} onClick={() => { setMonthOffset(Math.min(monthNames.length - 1, monthOffset + 1)); setSelectedDate(String(baseDay + 7 + 1)); }} className="w-6 h-6 rounded bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40 cursor-pointer">
                  <Icon icon="lucide:arrow-right" className="text-xs" />
                </button>
              </div>
            </div>
            
            {/* Date Pills */}
            <div className="flex justify-between gap-1.5 overflow-x-auto pb-1">
              {dates.map((d) => {
                if (d.disabled) {
                  return (
                    <button 
                      key={d.date}
                      disabled
                      className="flex-1 min-w-[48px] py-2 rounded-lg bg-muted text-center flex flex-col items-center opacity-40 cursor-not-allowed"
                    >
                      <span className="text-[10px] text-muted-foreground">{d.day}</span>
                      <span className="text-xs font-bold text-foreground mt-0.5">{d.date}</span>
                    </button>
                  );
                }

                const isSelected = selectedDate === d.date;
                return (
                  <button
                    key={d.date}
                    onClick={() => setSelectedDate(d.date)}
                    className={`flex-1 min-w-[48px] py-2 rounded-lg text-center flex flex-col items-center border transition-all ${
                      isSelected 
                        ? "bg-primary text-primary-foreground border-transparent shadow-sm" 
                        : "bg-muted text-foreground border-transparent hover:border-border"
                    }`}
                  >
                    <span className={`text-[10px] ${isSelected ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {d.day}
                    </span>
                    <span className={`text-xs font-bold mt-0.5 ${isSelected ? "text-primary-foreground" : "text-foreground"}`}>
                      {d.date}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Available Time Slot Pills */}
            <div className="mt-4">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">Available Slots — {monthNames[monthOffset]} {selectedDate}</p>
              <div className="grid grid-cols-3 gap-2">
                {slots.map((slot) => {
                  if (slot.disabled) {
                    return (
                      <button
                        key={slot.time}
                        disabled
                        className="py-2 px-1 rounded-lg border border-border bg-card text-center text-xs text-foreground opacity-40 cursor-not-allowed"
                      >
                        {slot.time}
                      </button>
                    );
                  }

                  const isSelected = selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`py-2 px-1 rounded-lg border text-center text-xs transition-all ${
                        isSelected
                          ? "border-primary bg-accent text-accent-foreground font-semibold"
                          : "border-border bg-card text-foreground hover:bg-accent hover:border-primary"
                      }`}
                    >
                      {slot.time}
                    </button>
                  );
                })}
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
              <input 
                type="text" 
                value={patientName} 
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" 
              />
              {errors.name && <p className="text-[10px] font-semibold text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Reason for Visit</label>
              <select 
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all"
              >
                <option value="Routine Cardiovascular Checkup">Routine Cardiovascular Checkup</option>
                <option value="Chest Pain / Discomfort Evaluation">Chest Pain / Discomfort Evaluation</option>
                <option value="Prescription Renewal">Prescription Renewal</option>
                <option value="Follow-up Consultation">Follow-up Consultation</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Contact Phone Number</label>
              <input 
                type="tel" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all" 
              />
              {errors.phone && <p className="text-[10px] font-semibold text-destructive mt-1">{errors.phone}</p>}
              {errors.slot && <p className="text-[10px] font-semibold text-destructive mt-1">{errors.slot}</p>}
            </div>
          </div>
        </section>

        {/* Confirmation & Notice */}
        <div className="bg-amber-500/5 border border-amber-500/20 p-3 rounded-xl flex items-start gap-2.5">
          <Icon icon="lucide:info" className="text-amber-600 text-lg mt-0.5 flex-shrink-0" />
          <p className="text-[10px] text-amber-800 leading-relaxed">
            <strong>Cancellation Policy:</strong> Rescheduling or cancelling is permitted up to 4 hours before the appointment. Late actions may incur a clinic service fee.
          </p>
        </div>
      </main>

      {/* Booking Actions Footer */}
      <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border p-4 flex gap-3 z-10 shadow-lg">
        <button 
          onClick={handleCancel}
          className="flex-1 py-3 bg-muted text-foreground text-xs font-bold rounded-xl hover:bg-accent text-center transition-all cursor-pointer"
        >
          Cancel
        </button>
        <button 
          onClick={handleConfirm}
          className="flex-[2] py-3 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 text-center transition-all shadow-md cursor-pointer"
        >
          Confirm Appointment
        </button>
      </div>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-card rounded-2xl border border-border p-6 max-w-sm w-full shadow-theme space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center mx-auto">
              <Icon icon="lucide:check-circle" className="text-2xl" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base text-foreground">Appointment Confirmed!</h3>
              <p className="text-xs text-muted-foreground mt-1">Your reservation has been successfully secured.</p>
            </div>
            
            <div className="bg-muted rounded-xl p-3 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Doctor:</span>
                <span className="font-semibold text-foreground">{doctor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date &amp; Time:</span>
                <span className="font-semibold text-foreground">{monthNames[monthOffset]} {selectedDate} at {selectedSlot} • Token #14</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Patient:</span>
                <span className="font-semibold text-foreground">{patientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reason:</span>
                <span className="font-semibold text-foreground truncate max-w-[180px]">{reason}</span>
              </div>
            </div>

            <button 
              onClick={handleReset}
              className="w-full py-2.5 bg-primary text-primary-foreground text-xs font-bold rounded-xl hover:bg-primary/90 transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}