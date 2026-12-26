// Portal authentication entry (mock). Real auth is custom: email+password+MFA
// verified by our own backend, which mints/rotates/revokes our own
// session/token pair — not Supabase Auth. Staff/admin accounts are
// admin-invited only — no public sign-up. Separate session keys per portal;
// demo accepts any valid-format credentials.
import { useState } from 'react';
import { Icon } from '@iconify/react';

export const SESSION_KEYS = { admin: 'careflow_admin_session', staff: 'careflow_staff_session' } as const;

export default function PortalLogin({ portal, onNavigate }: {
  portal: 'admin' | 'staff'; onNavigate: (s: string) => void;
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfa, setMfa] = useState('');
  const [error, setError] = useState('');
  const isAdmin = portal === 'admin';

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Enter a valid email address.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    if (!/^\d{6}$/.test(mfa.trim())) { setError('Enter the 6-digit MFA code from your authenticator app.'); return; }
    sessionStorage.setItem(SESSION_KEYS[portal], JSON.stringify({ email: email.trim(), at: Date.now() }));
    onNavigate(isAdmin ? 'admin-dashboard' : 'staff-reception');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-6 text-foreground font-sans">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl shadow-theme p-5 sm:p-8">
        <div className="flex items-center gap-3 mb-1">
          <div className={`w-10 h-10 rounded-lg ${isAdmin ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'} flex items-center justify-center`}>
            <Icon icon="lucide:activity" className="text-xl" />
          </div>
          <div>
            <h1 className="font-heading font-bold text-lg leading-tight">{isAdmin ? 'CareFlow Pro' : 'CareFlow Staff'}</h1>
            <p className="text-[11px] text-muted-foreground">{isAdmin ? 'Clinic Admin Portal' : 'Staff Portal'} — Tablet / Desktop only</p>
          </div>
        </div>
        <h2 className="font-heading font-bold text-base mt-6">{isAdmin ? 'Admin Login' : 'Staff Login'}</h2>
        <p className="text-xs text-muted-foreground mb-5">
          {isAdmin ? 'Full-privilege access: dashboard, catalogue, system configuration.'
                   : 'Reception & support access: queue, fulfillment, inbox, patient directory (limited).'}
          {' '}Invited accounts only — custom clinic auth.
        </p>
        <label className="block text-xs font-semibold mb-1">Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder={isAdmin ? 'admin@clinic.example' : 'staff@clinic.example'}
          className="w-full bg-muted text-sm px-3 py-2.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all mb-4" />
        <label className="block text-xs font-semibold mb-1">Password</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••"
          className="w-full bg-muted text-sm px-3 py-2.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all mb-4" />
        <label className="block text-xs font-semibold mb-1">MFA Code</label>
        <input inputMode="numeric" maxLength={6} value={mfa} onChange={e => setMfa(e.target.value.replace(/\D/g, ''))} placeholder="6-digit authenticator code"
          onKeyDown={e => { if (e.key === 'Enter') submit(); }}
          className="w-full bg-muted text-sm px-3 py-2.5 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all mb-2" />
        <p className="text-[11px] text-muted-foreground mb-4">Two-factor step: code from your authenticator app (demo: any 6 digits).</p>
        {error && <p className="text-xs font-semibold text-destructive bg-destructive/10 rounded-lg px-3 py-2 mb-4">{error}</p>}
        <button onClick={submit}
          className={`w-full py-3 ${isAdmin ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'} text-sm font-semibold rounded-xl hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-2`}>
          <Icon icon="lucide:shield" className="text-base" /> Sign In to {isAdmin ? 'Admin' : 'Staff'} Portal
        </button>
        <button onClick={() => onNavigate('selector')} className="w-full mt-3 py-2 min-h-10 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer">
          ← Back to portal selection
        </button>
        <p className="text-[11px] text-muted-foreground text-center mt-4">Custom auth · Secured by CareFlow Clinical Systems</p>
      </div>
    </div>
  );
}
