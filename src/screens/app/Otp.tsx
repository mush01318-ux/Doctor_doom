import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';

// OTP verification step after "Sign in with WhatsApp OTP" (demo: any 6 digits).
// Custom auth: OTP is issued/verified and the session/token pair is minted by
// our own backend — not Supabase Auth.
// 6-box entry with auto-advance, backspace-to-previous, paste support and
// a 30-second resend countdown. Completing the code signs in to Home.
export default function Otp({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    refs.current[0]?.focus();
  }, []);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [seconds]);
  const afterLogin = () => {
    toast('Signed in');
    // First OTP login shows the onboarding guide once; returning logins go
    // straight Home. Replay anytime from Settings.
    onNavigate(localStorage.getItem('careflow_onboarded') === '1' ? 'home' : 'onboarding');
  };
  const complete = (next: string[]) => {
    if (next.every((d) => d)) afterLogin();
  };
  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '');
    if (d.length > 1) { // paste / autofill
      const next = [...digits];
      d.slice(0, 6 - i).split('').forEach((c, k) => { next[i + k] = c; });
      setDigits(next);
      setError('');
      refs.current[Math.min(5, i + d.length)]?.focus();
      complete(next);
      return;
    }
    const next = [...digits];
    next[i] = d;
    setDigits(next);
    setError('');
    if (d && i < 5) refs.current[i + 1]?.focus();
    complete(next);
  };
  const verify = () => {
    if (digits.some((d) => !d)) { setError('Please enter the complete 6-digit OTP.'); return; }
    afterLogin();
  };
  const resend = () => {
    setSeconds(30);
    setDigits(Array(6).fill(''));
    setError('');
    refs.current[0]?.focus();
    toast('New OTP sent (demo)');
  };
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground p-5 sm:p-6">
      <button onClick={() => onNavigate('login')} className="flex items-center gap-1 text-sm font-bold text-primary cursor-pointer self-start min-h-10">
        <Icon icon="lucide:chevron-left" className="text-lg" /> Back
      </button>
      <div className="flex-1 flex flex-col justify-center max-w-[340px] w-full mx-auto">
        <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
          <Icon icon="lucide:shield-check" className="text-3xl" />
        </div>
        <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Verify OTP</h1>
        <p className="text-sm text-muted-foreground mb-6">We sent a 6-digit verification code on WhatsApp to your mobile number. Enter it below to sign in securely.</p>
        <div className="flex gap-2 justify-between">
          {digits.map((d, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'}
              aria-label={`OTP digit ${i + 1}`}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
                if (e.key === 'Enter') verify();
              }}
              className="flex-1 min-w-0 max-w-12 h-14 text-center text-xl font-extrabold bg-card border-2 border-border focus:border-primary rounded-xl outline-none text-foreground" />
          ))}
        </div>
        {error && <p className="text-sm font-semibold text-destructive mt-3">{error}</p>}
        <button onClick={verify} className="mt-6 w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:opacity-90 transition-all cursor-pointer">Verify &amp; Sign In</button>
        <div className="mt-5 text-center text-sm text-muted-foreground">
          {seconds > 0
            ? <>Resend code in <span className="font-bold text-foreground">{seconds}s</span></>
            : <button onClick={resend} className="font-bold text-primary cursor-pointer">Resend OTP</button>}
        </div>
        <p className="mt-8 text-[11px] text-muted-foreground text-center">Demo build — any 6-digit code works. WhatsApp OTP only, custom auth with our own session/token handling. Real delivery connects with the backend.</p>
      </div>
    </div>
  );
}
