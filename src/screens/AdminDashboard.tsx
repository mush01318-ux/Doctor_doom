import { useState } from 'react';

type Period = 'Today' | 'This Week' | 'This Month';
const KPI: Record<Period, { label: string; value: string }[]> = {
  Today: [
    { label: 'Total Patients Today', value: '64' }, { label: 'Avg. Wait Time', value: '11 mins' },
    { label: 'Active Doctors', value: '8' }, { label: 'No-Show Rate', value: '3.2%' },
    { label: 'Revenue (₹)', value: '₹48,250' }, { label: 'Pending Orders', value: '24' },
  ],
  'This Week': [
    { label: 'Total Patients', value: '412' }, { label: 'Avg. Wait Time', value: '13 mins' },
    { label: 'Active Doctors', value: '9' }, { label: 'No-Show Rate', value: '4.1%' },
    { label: 'Revenue (₹)', value: '₹3,12,400' }, { label: 'Pending Orders', value: '24' },
  ],
  'This Month': [
    { label: 'Total Patients', value: '1,846' }, { label: 'Avg. Wait Time', value: '12 mins' },
    { label: 'Active Doctors', value: '9' }, { label: 'No-Show Rate', value: '3.8%' },
    { label: 'Revenue (₹)', value: '₹13,84,900' }, { label: 'Pending Orders', value: '24' },
  ],
};

export default function AdminDashboard() {
  const [period, setPeriod] = useState<Period>('Today');
  const [toast, setToast] = useState('');
  const [alerts, setAlerts] = useState([
    { id: 1, text: 'Critical stock: Atorvastatin 10mg — 15 units left' },
    { id: 2, text: 'Dr. Priya Nair running 15 mins behind schedule' },
    { id: 3, text: 'Nightly backup completed (DPDP vault)' },
  ]);
  const [staff, setStaff] = useState([
    { id: 1, name: 'Dr. Priya Nair — Cardiology', active: true },
    { id: 2, name: 'Sneha Kulkarni — Lead Receptionist', active: true },
    { id: 3, name: 'Dr. Arjun Rao — General Medicine', active: false },
  ]);

  const exportCsv = () => {
    const csv = 'Metric,Value\n' + KPI[period].map((k) => `"${k.label}","${k.value}"`).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = `cliniccare-kpi-${period.replace(' ', '-').toLowerCase()}.csv`; a.click();
    URL.revokeObjectURL(url);
    setToast(`KPI report for ${period} downloaded as CSV.`);
  };

  return (
    <div className="screen-card">
      <div className="row-between">
        <h2>Admin Analytics &amp; KPI Dashboard</h2>
        <div className="row-gap">
          <select value={period} onChange={(e) => { setPeriod(e.target.value as Period); setToast(`Showing ${e.target.value} metrics.`); }}>
            <option>Today</option><option>This Week</option><option>This Month</option>
          </select>
          <button className="btn-secondary" onClick={() => setToast('Dashboard refreshed just now.')}>Refresh</button>
          <button className="btn-primary" onClick={exportCsv}>Export CSV</button>
        </div>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
      <div className="grid-2">
        {KPI[period].map((kpi) => (
          <div key={kpi.label} className="info-box"><span>{kpi.label}</span><h3>{kpi.value}</h3></div>
        ))}
      </div>
      <h3 style={{ marginTop: '1.5rem' }}>Operational Alerts</h3>
      <div className="stack">
        {alerts.length === 0 && <p>All alerts dismissed.</p>}
        {alerts.map((a) => (
          <div key={a.id} className="info-box row-between">
            <span>{a.text}</span>
            <button className="btn-secondary" onClick={() => { setAlerts(alerts.filter((x) => x.id !== a.id)); setToast('Alert dismissed.'); }}>Dismiss</button>
          </div>
        ))}
      </div>
      <h3 style={{ marginTop: '1.5rem' }}>Staff Accounts (RBAC)</h3>
      <div className="stack">
        {staff.map((s) => (
          <div key={s.id} className="info-box row-between">
            <span>{s.name} — {s.active ? 'Active' : 'Inactive'}</span>
            <button className="btn-secondary" onClick={() => { setStaff(staff.map((x) => x.id === s.id ? { ...x, active: !x.active } : x)); setToast(`${s.name.split(' —')[0]} ${s.active ? 'deactivated' : 'activated'}.`); }}>
              {s.active ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
