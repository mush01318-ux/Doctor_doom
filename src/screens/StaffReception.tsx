import { useState } from 'react';

type Status = 'Waiting' | 'In Consultation' | 'Completed';
interface QueuePatient { token: string; name: string; type: 'Scheduled' | 'Walk-in'; status: Status; }

export default function StaffReception() {
  const [queue, setQueue] = useState<QueuePatient[]>([
    { token: 'T-101', name: 'Aarav Verma', type: 'Scheduled', status: 'In Consultation' },
    { token: 'T-102', name: 'Neha Gupta', type: 'Walk-in', status: 'Waiting' },
    { token: 'T-103', name: 'Rohan Mehta', type: 'Scheduled', status: 'Waiting' },
  ]);
  const [nextToken, setNextToken] = useState(104);
  const [walkInName, setWalkInName] = useState('');
  const [phone, setPhone] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | Status>('All');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const addWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (walkInName.trim().length < 3) return setError('Enter the walk-in patient full name.');
    if (phone && !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) return setError('Enter a valid 10-digit mobile number, or leave it blank.');
    setError('');
    setQueue([...queue, { token: `T-${nextToken}`, name: walkInName.trim(), type: 'Walk-in', status: 'Waiting' }]);
    setToast(`Walk-in added: ${walkInName.trim()} — token T-${nextToken}.`);
    setNextToken(nextToken + 1); setWalkInName(''); setPhone('');
  };
  const setStatus = (token: string, status: Status) => {
    setQueue(queue.map((q) => (q.token === token ? { ...q, status } : q)));
    setToast(`${token} marked ${status}.`);
  };
  const visible = queue.filter((q) =>
    (filter === 'All' || q.status === filter) &&
    (q.name.toLowerCase().includes(search.toLowerCase()) || q.token.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="screen-card">
      <h2>Staff Reception &amp; Walk-In Intake</h2>
      <p>Waiting: {queue.filter((q) => q.status === 'Waiting').length} • In consultation: {queue.filter((q) => q.status === 'In Consultation').length} • Completed: {queue.filter((q) => q.status === 'Completed').length}</p>
      {toast && <div className="toast" role="status">{toast}</div>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <form onSubmit={addWalkIn} className="row-gap">
        <input type="text" placeholder="Walk-in patient full name" value={walkInName} onChange={(e) => setWalkInName(e.target.value)} />
        <input type="tel" placeholder="Mobile (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <button type="submit" className="btn-primary">Add Walk-In</button>
      </form>
      <div className="row-gap" style={{ marginTop: '1rem' }}>
        <input type="search" placeholder="Search name or token…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={filter} onChange={(e) => setFilter(e.target.value as 'All' | Status)}>
          <option>All</option><option>Waiting</option><option>In Consultation</option><option>Completed</option>
        </select>
      </div>
      <div className="stack" style={{ marginTop: '1rem' }}>
        {visible.length === 0 && <p>No patients match.</p>}
        {visible.map((item) => (
          <div key={item.token} className="info-box row-between">
            <div><strong>{item.token}</strong> — {item.name} ({item.type})</div>
            <div className="row-gap">
              <span className="badge">{item.status}</span>
              {item.status === 'Waiting' && <button className="btn-secondary" onClick={() => setStatus(item.token, 'In Consultation')}>Call In</button>}
              {item.status === 'In Consultation' && <button className="btn-secondary" onClick={() => setStatus(item.token, 'Completed')}>Complete</button>}
              <button className="btn-secondary" onClick={() => { setQueue(queue.filter((q) => q.token !== item.token)); setToast(`${item.token} removed from queue.`); }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
