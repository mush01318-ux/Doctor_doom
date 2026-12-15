interface PatientHomeProps {
  onBookNew: () => void;
}

export default function PatientHome({ onBookNew }: PatientHomeProps) {
  return (
    <div className="screen-card">
      <div className="row-between">
        <div>
          <h2>Welcome Back, Patient</h2>
          <p>Next visit: Dr. Sharma (General Medicine) — Tomorrow, 10:30 AM</p>
        </div>
        <button className="btn-primary" onClick={onBookNew}>
          + Book Appointment
        </button>
      </div>

      <div className="grid-2">
        <div className="info-box">
          <h4>Live Queue Status</h4>
          <p>Token #14 • Est. wait: 12 mins</p>
        </div>
        <div className="info-box">
          <h4>Recent Prescriptions</h4>
          <p>2 active records available</p>
        </div>
      </div>
    </div>
  );
}
