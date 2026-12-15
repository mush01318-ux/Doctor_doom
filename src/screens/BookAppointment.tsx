import { useState } from 'react';

export default function BookAppointment() {
  const [step, setStep] = useState(1);
  const [department, setDepartment] = useState('General Medicine');
  const [slot, setSlot] = useState('10:30 AM');
  const [confirmed, setConfirmed] = useState(false);

  if (confirmed) {
    return (
      <div className="screen-card center">
        <h2>Appointment Confirmed</h2>
        <p>{department} at {slot}</p>
        <button className="btn-secondary" onClick={() => { setConfirmed(false); setStep(1); }}>
          Book Another
        </button>
      </div>
    );
  }

  return (
    <div className="screen-card">
      <h2>Book Appointment (Step {step} of 3)</h2>

      {step === 1 && (
        <div className="stack">
          <label>Select Department</label>
          <select value={department} onChange={(e) => setDepartment(e.target.value)}>
            <option>General Medicine</option>
            <option>Cardiology</option>
            <option>Dermatology</option>
            <option>Pediatrics</option>
          </select>
          <button className="btn-primary" onClick={() => setStep(2)}>Next: Choose Slot</button>
        </div>
      )}

      {step === 2 && (
        <div className="stack">
          <label>Select Time Slot</label>
          <select value={slot} onChange={(e) => setSlot(e.target.value)}>
            <option>09:30 AM</option>
            <option>10:30 AM</option>
            <option>02:00 PM</option>
            <option>04:30 PM</option>
          </select>
          <div className="row-gap">
            <button className="btn-secondary" onClick={() => setStep(1)}>Back</button>
            <button className="btn-primary" onClick={() => setStep(3)}>Next: Confirm</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="stack">
          <p><strong>Department:</strong> {department}</p>
          <p><strong>Time Slot:</strong> {slot}</p>
          <div className="row-gap">
            <button className="btn-secondary" onClick={() => setStep(2)}>Back</button>
            <button className="btn-primary" onClick={() => setConfirmed(true)}>Confirm Booking</button>
          </div>
        </div>
      )}
    </div>
  );
}
