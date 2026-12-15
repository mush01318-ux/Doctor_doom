import { useState } from 'react';

interface PatientHomeProps { onBookNew: () => void; }
type Tab = 'overview' | 'appointments' | 'prescriptions' | 'orders';

export default function PatientHome({ onBookNew }: PatientHomeProps) {
  const [tab, setTab] = useState<Tab>('overview');
  const [toast, setToast] = useState('');
  const [checkedIn, setCheckedIn] = useState(false);
  const [wait, setWait] = useState(12);
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Priya Nair', dept: 'Cardiology', when: 'Tomorrow, 10:30 AM', status: 'Confirmed' },
    { id: 2, doctor: 'Dr. Arjun Rao', dept: 'General Medicine', when: '18 Dec 2026, 09:00 AM', status: 'Confirmed' },
  ]);
  const [prescriptions, setPrescriptions] = useState([
    { id: 1, name: 'Atorvastatin 10mg — 30 tablets', refill: 'Refill available' },
    { id: 2, name: 'Metformin 500mg — 60 tablets', refill: 'Refill available' },
  ]);
  const [orderStage, setOrderStage] = useState(3);
  const stages = ['Placed', 'Packed', 'Dispatched', 'On the Way', 'Delivered'];

  const act = (msg: string) => setToast(msg);

  return (
    <div className="screen-card">
      <div className="row-between">
        <div>
          <h2>Welcome Back, Aarav Sharma</h2>
          <p>Next visit: Dr. Priya Nair (Cardiology) — Tomorrow, 10:30 AM · Consult fee ₹500</p>
        </div>
        <button className="btn-primary" onClick={onBookNew}>+ Book Appointment</button>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
      <div className="tab-row" role="tablist">
        {(['overview', 'appointments', 'prescriptions', 'orders'] as Tab[]).map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid-2">
          <div className="info-box">
            <h4>Live Queue Status</h4>
            <p>Token #14 • Est. wait: {wait} mins {checkedIn ? '• Checked in ✓' : ''}</p>
            <div className="row-gap">
              <button className="btn-secondary" onClick={() => { setWait((w) => Math.max(2, w - 3)); act('Queue refreshed — wait time updated.'); }}>Refresh Queue</button>
              <button className="btn-primary" disabled={checkedIn} onClick={() => { setCheckedIn(true); act('Checked in. Please wait near Room 4.'); }}>
                {checkedIn ? 'Checked In' : 'Check In'}
              </button>
            </div>
          </div>
          <div className="info-box">
            <h4>Recent Prescriptions</h4>
            <p>{prescriptions.length} active records available</p>
            <button className="btn-secondary" onClick={() => setTab('prescriptions')}>View Prescriptions</button>
          </div>
          <div className="info-box">
            <h4>Medicine Order #CF-8924</h4>
            <p>3 items • ₹1,250 • {stages[orderStage]}</p>
            <button className="btn-secondary" onClick={() => setTab('orders')}>Track Order</button>
          </div>
          <div className="info-box">
            <h4>Daily Activity (Health Connect / HealthKit)</h4>
            <p>7,842 steps • 312 kcal today</p>
            <button className="btn-secondary" onClick={() => act('Activity synced just now (demo data).')}>Sync Now</button>
          </div>
        </div>
      )}

      {tab === 'appointments' && (
        <div className="stack">
          {appointments.length === 0 && <p>No upcoming appointments.</p>}
          {appointments.map((a) => (
            <div key={a.id} className="info-box row-between">
              <div><strong>{a.doctor}</strong> — {a.dept}<br />{a.when} • {a.status}</div>
              <div className="row-gap">
                <button className="btn-secondary" onClick={() => { setAppointments(appointments.map((x) => x.id === a.id ? { ...x, when: x.when.replace('10:30', '11:30').replace('09:00', '10:00'), status: 'Rescheduled' } : x)); act(`Rescheduled ${a.doctor} by one hour.`); }}>Reschedule</button>
                <button className="btn-secondary" onClick={() => { setAppointments(appointments.filter((x) => x.id !== a.id)); act(`Cancelled appointment with ${a.doctor}.`); }}>Cancel</button>
              </div>
            </div>
          ))}
          <button className="btn-primary" onClick={onBookNew}>Book New Appointment</button>
        </div>
      )}

      {tab === 'prescriptions' && (
        <div className="stack">
          {prescriptions.map((rx) => (
            <div key={rx.id} className="info-box row-between">
              <div><strong>{rx.name}</strong><br />{rx.refill}</div>
              <div className="row-gap">
                <button className="btn-secondary" onClick={() => act(`Opening PDF for ${rx.name} (demo).`)}>View PDF</button>
                <button className="btn-primary" disabled={rx.refill !== 'Refill available'} onClick={() => { setPrescriptions(prescriptions.map((x) => x.id === rx.id ? { ...x, refill: 'Refill requested ✓' } : x)); act(`Refill requested for ${rx.name}.`); }}>
                  {rx.refill === 'Refill available' ? 'Request Refill' : 'Requested'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'orders' && (
        <div className="stack">
          <div className="info-box">
            <h4>Order #CF-8924 — ₹1,250 (COD)</h4>
            <p>{stages.map((s, i) => (i <= orderStage ? '● ' : '○ ') + s).join('  →  ')}</p>
            <button className="btn-primary" disabled={orderStage >= stages.length - 1} onClick={() => { setOrderStage(orderStage + 1); act(`Order status: ${stages[orderStage + 1]}.`); }}>
              {orderStage >= stages.length - 1 ? 'Delivered ✓' : 'Simulate Next Stage'}
            </button>
          </div>
        </div>
      )}
      <p style={{ fontSize: '.8rem', color: '#64748b' }}>ClinicCare • DPDP-compliant demo • Emergency: call 112</p>
    </div>
  );
}
