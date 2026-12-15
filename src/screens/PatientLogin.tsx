import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

export type LoginRole = 'patient' | 'staff' | 'admin';

interface PatientLoginProps {
  onLoginSuccess: (role: LoginRole) => void;
  onBack?: () => void;
}

const ROLES: { key: LoginRole; label: string; icon: string; hint: string }[] = [
  { key: 'patient', label: 'Patient', icon: 'lucide:user', hint: 'Appointments, orders and My Care' },
  { key: 'staff', label: 'Staff', icon: 'lucide:clipboard-list', hint: 'Reception check-ins and order packing' },
  { key: 'admin', label: 'Admin', icon: 'lucide:shield-check', hint: 'Schedules, inventory, reports and audit logs' },
];

// Barebones demo OTP until the SMS/OTP backend exists.
const DEMO_OTP = '123456';

export default function PatientLogin({ onLoginSuccess, onBack }: PatientLoginProps) {
  const [role, setRole] = useState<LoginRole>('patient');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [resendIn, setResendIn] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  const digits = phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
  const phoneValid = /^[6-9]\d{9}$/.test(digits);

  const sendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneValid) { setError('Enter a valid 10-digit Indian mobile number.'); return; }
    if (!agreed) { setError('Please accept the Terms of Service and Privacy Policy.'); return; }
    setError('');
    setStep('otp');
    setOtp(Array(6).fill(''));
    setResendIn(30);
    setNotice(`OTP sent to +91 ${digits}. Demo OTP: ${DEMO_OTP}`);
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };

  const setOtpDigit = (i: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (clean.length > 1) {
      // Paste: spread across boxes.
      const next = Array(6).fill('');
      clean.slice(0, 6).split('').forEach((d, j) => { next[j] = d; });
      setOtp(next);
      otpRefs.current[Math.min(clean.length, 5)]?.focus();
      return;
    }
    const next = [...otp];
    next[i] = clean;
    setOtp(next);
    if (clean && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const otpKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };

  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join('') !== DEMO_OTP) { setError(`Incorrect OTP. Use the demo OTP ${DEMO_OTP}.`); return; }
    setError('');
    onLoginSuccess(role);
  };

  const resend = () => {
    if (resendIn > 0) return;
    setResendIn(30);
    setNotice(`New OTP sent to +91 ${digits}. Demo OTP: ${DEMO_OTP}`);
  };

  return (
    <div className="mx-auto flex min-h-[80vh] w-full max-w-md flex-col bg-background font-sans text-foreground">
      <header className="flex items-center gap-3 px-5 pt-5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent"
        >
          <Icon icon="lucide:arrow-left" className="text-base" />
        </button>
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Icon icon="lucide:heart-pulse" className="text-base" />
          </span>
          <span className="font-heading text-base font-extrabold tracking-tight">
            ClinicCare <span className="text-primary">Pro</span>
          </span>
        </div>
      </header>

      <section className="px-5 pt-7">
        <h1 className="font-heading text-2xl font-extrabold">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in with your mobile number — we’ll send a one-time password.
        </p>
      </section>

      {/* Role tabs */}
      <section className="px-5 pt-5">
        <div className="grid grid-cols-3 gap-1 rounded-2xl border border-border bg-card p-1 shadow-sm" role="tablist">
          {ROLES.map((r) => (
            <button
              key={r.key}
              type="button"
              role="tab"
              aria-selected={role === r.key}
              onClick={() => { setRole(r.key); setError(''); }}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-all ${
                role === r.key
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              <Icon icon={r.icon} className="text-sm" />
              {r.label}
            </button>
          ))}
        </div>
        <p className="pt-2 text-center text-[11px] text-muted-foreground">
          {ROLES.find((r) => r.key === role)?.hint}
        </p>
      </section>

      {notice && (
        <div className="mx-5 mt-4 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-foreground">
          {notice}
        </div>
      )}
      {error && (
        <div className="mx-5 mt-4 rounded-xl bg-destructive/10 px-4 py-2.5 text-xs font-semibold text-destructive">
          {error}
        </div>
      )}

      {step === 'phone' ? (
        <form onSubmit={sendOtp} className="space-y-4 px-5 pt-5" noValidate>
          <div>
            <label htmlFor="phone" className="text-xs font-bold">Mobile number</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-3 shadow-sm focus-within:border-primary">
              <Icon icon="lucide:smartphone" className="text-base text-muted-foreground" />
              <span className="text-sm font-bold">+91</span>
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="98765 43210"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
                className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-muted-foreground"
              />
              {phoneValid && <Icon icon="lucide:check-circle" className="text-base text-tertiary" />}
            </div>
            <p className="pt-1.5 text-[11px] text-muted-foreground">
              10-digit Indian mobile number. OTP is sent by SMS.
            </p>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--primary)]"
            />
            <span>
              I agree to ClinicCare’s <span className="font-semibold text-primary underline">Terms of Service</span> and{' '}
              <span className="font-semibold text-primary underline">Privacy Policy</span>.
            </span>
          </label>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 disabled:opacity-50"
            disabled={!phoneValid}
          >
            Send OTP
            <Icon icon="lucide:message-square" className="text-base" />
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="space-y-4 px-5 pt-5" noValidate>
          <div>
            <label className="text-xs font-bold">Enter 6-digit OTP</label>
            <div className="mt-2 flex justify-between gap-2">
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { otpRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={i === 0 ? 'one-time-code' : 'off'}
                  maxLength={6}
                  value={d}
                  onChange={(e) => setOtpDigit(i, e.target.value)}
                  onKeyDown={(e) => otpKeyDown(i, e)}
                  className="h-12 w-full rounded-xl border border-border bg-card text-center font-heading text-lg font-extrabold shadow-sm outline-none focus:border-primary"
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90 disabled:opacity-50"
            disabled={otp.join('').length !== 6}
          >
            Verify &amp; Continue
            <Icon icon="lucide:arrow-right" className="text-base" />
          </button>

          <div className="flex items-center justify-between text-xs font-semibold">
            <button
              type="button"
              onClick={() => { setStep('phone'); setError(''); setNotice(''); }}
              className="text-primary hover:underline"
            >
              Change number
            </button>
            <button
              type="button"
              onClick={resend}
              disabled={resendIn > 0}
              className="text-primary hover:underline disabled:text-muted-foreground disabled:no-underline"
            >
              {resendIn > 0 ? `Resend OTP in ${resendIn}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      <div className="flex items-center gap-3 px-5 pt-6">
        <span className="h-px flex-1 bg-border" />
        <span className="text-[11px] font-semibold text-muted-foreground">or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="px-5 pt-4">
        <button
          type="button"
          onClick={() => onLoginSuccess(role)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-muted py-3.5 text-sm font-bold text-foreground transition-all hover:bg-accent"
        >
          <Icon icon="lucide:fingerprint" className="text-lg text-primary" />
          Use Biometric Login
        </button>
      </div>

      <footer className="mt-auto px-5 pb-6 pt-8">
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
          <Icon icon="lucide:shield-check" className="text-xs" />
          DPDP Compliant · Your records stay isolated to your account
        </p>
      </footer>
    </div>
  );
}
