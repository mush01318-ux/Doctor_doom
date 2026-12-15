export default function AdminDashboard() {
  const kpis = [
    { label: 'Total Patients Today', value: '64' },
    { label: 'Avg. Wait Time', value: '11 mins' },
    { label: 'Active Doctors', value: '8' },
    { label: 'No-Show Rate', value: '3.2%' },
  ];

  return (
    <div className="screen-card">
      <h2>Admin Analytics &amp; KPI Dashboard</h2>
      <div className="grid-2">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="info-box">
            <span>{kpi.label}</span>
            <h3>{kpi.value}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
