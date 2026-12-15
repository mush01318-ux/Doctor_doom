import { useState } from 'react';

const DOCTORS: Record<string, { name: string; fee: number }[]> = {
  'General Medicine': [{ name: 'Dr. Arjun Rao', fee: 400 }, { name: 'Dr. Meera Iyer', fee: 400 }],
  Cardiology: [{ name: 'Dr. Priya Nair', fee: 500 }, { name: 'Dr. Rohan Mehta', fee: 600 }],
  Dermatology: [{ name: 'Dr. Sana Khan', fee: 450 }],
  Pediatrics: [{ name: 'Dr. Vikram Shah', fee: 450 }],
};
const SLOTS = ['09:00 AM', '09:30 AM', '10:30 AM', '11:00 AM', '02:00 PM', '04:00 PM', '04:30 PM'];
const BOOKED = new Set(['09:30 AM', '04:00 PM']);

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [department, setDepartment] = useState('Cardiology');
  const [doctor, setDoctor] = useState('Dr. Priya Nair');
  const [date, setDate] = useState('2026-12-16');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('Aarav Sharma');
  const [phone, setPhone] = useState('9876543210');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const fee = DOCTORS[department].find((d) => d.name === doctor)?.fee ?? 500;

  const nextFromSlot = () => {
    if (!date) return setError('Please choose a date.');
    if (!slot) return setError('Please select a time slot.');
    setError(''); setStep(3);
  };
  const confirm = () => {
    if (name.trim().length < 3) return setError('Enter the patient full name.');
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) return setError('Enter a valid 10-digit Indian mobile number.');
    setError(''); setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="screen-card center">
        <h2>✓ Appointment Confirmed</h2>
        <p>Token <strong>#14</strong> • {doctor} ({department})<br />{date} at {slot} • Patient: {name}<br />Consult fee ₹{fee} — pay at clinic or online.</p>
        <p className="form-success">Confirmation sent by WhatsApp/SMS to +91 {phone.slice(-10)} (demo).</p>
        <button className="btn-secondary" onClick={() => { setConfirmed(false); setStep(1); setSlot(''); }}>Book Another</button>
      </div>
    );
  }

  return (
    <div className="screen-card">
      <h2>Book Appointment (Step {step} of 3)</h2>
      {error && <p className="form-error" role="alert">{error}</p>}
      {step === 1 && (
        <div className="stack">
          <label>Select Department
            <select value={department} onChange={(e) => { setDepartment(e.target.value); setDoctor(DOCTORS[e.target.value][0].name); }}>
              {Object.keys(DOCTORS).map((d) => <option key={d}>{d}</option>)}
            </select>
          </label>
          <label>Select Doctor
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
              {DOCTORS[department].map((d) => <option key={d.name} value={d.name}>{d.name} — ₹{d.fee}</option>)}
            </select>
          </label>
          <button className="btn-primary" onClick={() => setStep(2)}>Next: Choose Date &amp; Slot</button>
        </div>
      )}
      {step === 2 && (
        <div className="stack">
          <label>Date <input type="date" value={date} min="2026-12-15" onChange={(e) => setDate(e.target.value)} /></label>
          <label>Available Slots (booked slots disabled)</label>
          <div className="slot-grid">
            {SLOTS.map((s) => (
              <button key={s} disabled={BOOKED.has(s)} className={slot === s ? 'active' : ''} onClick={() => { setSlot(s); setError(''); }}>{s}</button>
            ))}
          </div>
          <div className="row-gap">
            <button className="btn-secondary" onClick={() => setStep(1)}>Back</button>
            <button className="btn-primary" onClick={nextFromSlot}>Next: Patient Details</button>
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="stack">
          <label>Patient Full Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Mobile (+91) <input value={phone} inputMode="tel" onChange={(e) => setPhone(e.target.value)} /></label>
          <p><strong>{doctor}</strong> ({department}) • {date} at {slot} • Fee ₹{fee}</p>
          <div className="row-gap">
            <button className="btn-secondary" onClick={() => setStep(2)}>Back</button>
            <button className="btn-primary" onClick={confirm}>Confirm Booking</button>
          </div>
        </div>
      )}
    </div>
  );
}
