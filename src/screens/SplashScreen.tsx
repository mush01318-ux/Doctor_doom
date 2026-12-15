interface SplashScreenProps {
  onGetStarted: () => void;
}

export default function SplashScreen({ onGetStarted }: SplashScreenProps) {
  return (
    <div className="screen-card center">
      <div className="badge">ClinicCare Pro</div>
      <h1>Seamless Clinic &amp; Patient Care</h1>
      <p>Book appointments, manage live queues, and track clinic operations in one place.</p>
      <button className="btn-primary" onClick={onGetStarted}>
        Get Started
      </button>
    </div>
  );
}
