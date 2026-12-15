import { useState } from 'react';

interface QueuePatient {
  token: string;
  name: string;
  type: 'Scheduled' | 'Walk-in';
  status: 'Waiting' | 'In Consultation';
}

export default function StaffReception() {
  const [queue, setQueue] = useState<QueuePatient[]>([
    { token: 'T-101', name: 'Aarav Verma', type: 'Scheduled', status: 'In Consultation' },
    { token: 'T-102', name: 'Neha Gupta', type: 'Walk-in', status: 'Waiting' },
  ]);
  const [walkInName, setWalkInName] = useState('');

  const addWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkInName.trim()) return;
    setQueue([
      ...queue,
      {
        token: `T-${101 + queue.length}`,
        name: walkInName.trim(),
        type: 'Walk-in',
        status: 'Waiting',
      },
    ]);
    setWalkInName('');
  };

  return (
    <div className="screen-card">
      <h2>Staff Reception &amp; Walk-In Intake</h2>

      <form onSubmit={addWalkIn} className="row-gap">
        <input
          type="text"
          placeholder="Walk-in patient full name"
          value={walkInName}
          onChange={(e) => setWalkInName(e.target.value)}
        />
        <button type="submit" className="btn-primary">Add Walk-In</button>
      </form>

      <div className="stack" style={{ marginTop: '1rem' }}>
        {queue.map((item) => (
          <div key={item.token} className="info-box row-between">
            <div>
              <strong>{item.token}</strong> — {item.name} ({item.type})
            </div>
            <span className="badge">{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
