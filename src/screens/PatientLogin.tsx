import { useState } from 'react';

interface PatientLoginProps {
  onLoginSuccess: () => void;
}

export default function PatientLogin({ onLoginSuccess }: PatientLoginProps) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim()) onLoginSuccess();
  };

  return (
    <div className="screen-card">
      <h2>Patient Secure Login</h2>
      <p>Sign in with your mobile OTP or biometric passkey.</p>

      {!otpSent ? (
        <form onSubmit={handleSendOtp} className="stack">
          <input
            type="tel"
            placeholder="Enter mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">
            Send OTP
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="stack">
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary">
            Verify &amp; Continue
          </button>
        </form>
      )}

      <button type="button" className="btn-secondary" onClick={onLoginSuccess}>
        Use Biometric Login
      </button>
    </div>
  );
}
