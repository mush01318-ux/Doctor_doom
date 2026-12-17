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
    <div className="flex min-h-[calc(100vh-57px)] w-full flex-col bg-[#f8fafc] font-sans text-[#0f172a]">
      <div className="flex items-center justify-between bg-white px-6 pt-4 text-[13px] font-semibold text-slate-500">
        <span>09:41</span>
        <span className="flex items-center gap-1.5">
          <Icon icon="lucide:signal" className="text-sm" />
          <Icon icon="lucide:wifi" className="text-sm" />
          <Icon icon="lucide:battery-medium" className="text-base" />
        </span>
      </div>

      <header className="relative flex items-center justify-center border-b border-slate-200 bg-white px-6 py-4">
        <button type="button" onClick={onBack} aria-label="Back"
          className="absolute left-6 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 transition hover:bg-sky-100">
          <Icon icon="lucide:arrow-left" className="text-lg" />
        </button>
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0284c7] text-white shadow-sm">
            <Icon icon="lucide:activity" className="text-lg" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">ClinicCare Mobile</span>
        </div>
      </header>

      <section className="px-6 pt-9 text-center">
        <svg viewBox="0 0 96 96" className="mx-auto h-[76px] w-[76px] drop-shadow-lg" role="img" aria-label="Secure login shield">
          <defs><linearGradient id="shield" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dd3fc"/><stop offset="1" stopColor="#0284c7"/></linearGradient></defs>
          <path d="M48 6l32 10v26c0 24-14 39-32 48C30 81 16 66 16 42V16z" fill="url(#shield)" stroke="#bae6fd" strokeWidth="3"/>
          <path d="M42 30h12v12h12v12H54v12H42V54H30V42h12z" fill="#fff"/>
        </svg>
        <h1 className="mt-6 text-[27px] font-extrabold tracking-tight">
          {role === 'patient' ? 'Patient' : role === 'staff' ? 'Staff' : 'Admin'} Secure Login
        </h1>
        <p className="mx-auto mt-2 max-w-[320px] text-sm leading-relaxed text-slate-500">
          Enter your registered mobile number to receive a secure one-time verification code.
        </p>
        {/* Discreet role selector */}
        <div className="mx-auto mt-4 flex w-fit rounded-full border border-slate-200 bg-white p-1 shadow-sm" role="tablist" aria-label="Login role">
          {ROLES.map((r) => (
            <button key={r.key} type="button" role="tab" aria-selected={role === r.key}
              onClick={() => { setRole(r.key); setError(''); }}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${role === r.key ? 'bg-[#0284c7] text-white shadow' : 'text-slate-500 hover:text-[#0284c7]'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </section>

      {notice && <div className="mx-6 mt-5 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-sky-800">{notice}</div>}
      {error && <div className="mx-6 mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">{error}</div>}

      {step === 'phone' ? (
        <form onSubmit={sendOtp} className="px-6 pt-7" noValidate>
          <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-slate-500">Mobile Number</label>
          <div className="mt-2 flex gap-2.5">
            <span className="flex items-center gap-1 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-[15px] font-semibold shadow-sm">
              +91 <Icon icon="lucide:chevron-down" className="text-sm text-slate-400" />
            </span>
            <div className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm focus-within:border-[#0284c7]">
              <Icon icon="lucide:smartphone" className="text-slate-400" />
              <input id="phone" type="tel" inputMode="numeric" autoComplete="tel-national"
                placeholder="98765 43210" value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
                className="w-full bg-transparent text-[15px] font-medium outline-none placeholder:text-slate-400" />
              {phoneValid && <Icon icon="lucide:check-circle-2" className="text-teal-500" />}
            </div>
          </div>
          <p className="pt-2 text-xs text-slate-400">10-digit Indian mobile number. OTP is sent by SMS / WhatsApp.</p>

          <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-500">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#0284c7]" />
            <span>I agree to ClinicCare’s <span className="font-semibold text-[#0284c7] underline">Terms of Service</span> and{' '}
              <span className="font-semibold text-[#0284c7] underline">Privacy Policy</span>.</span>
          </label>

          <button type="submit" disabled={!phoneValid}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0284c7] py-4 text-[16px] font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 disabled:opacity-50">
            Send OTP <Icon icon="lucide:message-square" />
          </button>
        </form>
      ) : (
        <form onSubmit={verify} className="px-6 pt-7" noValidate>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Mobile Number</label>
          <div className="mt-2 flex gap-2.5">
            <span className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-[15px] font-semibold shadow-sm">+91</span>
            <div className="flex flex-1 items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm">
              <span className="flex items-center gap-2 text-[15px] font-medium"><Icon icon="lucide:smartphone" className="text-slate-400" />{digits}</span>
              <button type="button" onClick={() => { setStep('phone'); setError(''); setNotice(''); }}
                className="text-xs font-bold text-[#0284c7] hover:underline">Change</button>
            </div>
          </div>

          <div className="mt-5 rounded-3xl border border-sky-100 bg-sky-50/70 p-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Verification Code</label>
              <button type="button" onClick={resend} disabled={resendIn > 0}
                className="flex items-center gap-1 text-xs font-semibold text-slate-700 disabled:text-slate-500">
                <Icon icon="lucide:clock" className="text-sm" />
                {resendIn > 0 ? `Resend in 0:${String(resendIn).padStart(2, '0')}` : 'Resend OTP'}
              </button>
            </div>
            <div className="mt-3 flex justify-between gap-2">
              {otp.map((d, i) => (
                <input key={i} ref={(el) => { otpRefs.current[i] = el; }} type="text" inputMode="numeric"
                  autoComplete={i === 0 ? 'one-time-code' : 'off'} maxLength={6} value={d} placeholder="-"
                  onChange={(e) => setOtpDigit(i, e.target.value)} onKeyDown={(e) => otpKeyDown(i, e)}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white text-center text-xl font-extrabold shadow-sm outline-none placeholder:text-slate-300 focus:border-[#0284c7] focus:ring-2 focus:ring-sky-200" />
              ))}
            </div>
            <p className="pt-3 text-center text-xs text-slate-500">We sent a 6-digit security code to your mobile number.</p>
          </div>

          <button type="submit" disabled={otp.join('').length !== 6}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0284c7] py-4 text-[16px] font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700 disabled:opacity-50">
            Verify &amp; Proceed <Icon icon="lucide:check-circle-2" />
          </button>
        </form>
      )}

      <div className="px-6 pt-3.5">
        <button type="button" onClick={() => onLoginSuccess(role)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-4 text-[15px] font-semibold shadow-sm transition hover:border-teal-300 hover:bg-teal-50">
          <Icon icon="lucide:shield-check" className="text-lg text-teal-600" />
          Use Face ID / Biometrics
        </button>
      </div>

      <footer className="mt-auto px-6 pb-7 pt-9 text-center">
        <p className="flex items-center justify-center gap-4 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-1"><Icon icon="lucide:lock" className="text-teal-600" /> DPDP Compliant</span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-200" />
          <span className="flex items-center gap-1"><Icon icon="lucide:key-round" className="text-teal-600" /> 256-bit Encryption</span>
        </p>
        <p className="mx-auto mt-3 max-w-[300px] text-xs leading-relaxed text-slate-500">
          By continuing, you agree to ClinicCare’s <span className="underline">Terms of Service</span> &amp; <span className="underline">Privacy Policy</span>.
        </p>
      </footer>
    </div>
  );
}
