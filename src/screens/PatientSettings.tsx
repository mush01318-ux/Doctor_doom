import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (8.html).
export default function PatientSettings({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  // Face ID / Fingerprint unlock gate, default ON. Off = app opens with the
  // existing session without a biometric gate; the refresh token still lives
  // in Keychain/Keystore and OTP remains first-login / step-up only.
  const [biometricEnabled, setBiometricEnabled] = useState(
    () => localStorage.getItem('careflow_biometric_enabled') !== 'false',
  );
  const [biometricToast, setBiometricToast] = useState('');
  const toggleBiometric = () => {
    const next = !biometricEnabled;
    setBiometricEnabled(next);
    localStorage.setItem('careflow_biometric_enabled', String(next));
    setBiometricToast(`Face ID / Fingerprint ${next ? 'on' : 'off'}`);
    window.setTimeout(() => setBiometricToast(''), 3200);
  };
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Header */}
    <div className="bg-card px-5 py-4 border-b border-border shadow-sm flex items-center gap-3">
      <button data-uxm-link="Patient Mobile Profile" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent transition-all">
        <Icon icon="lucide:arrow-left" className="text-base" />
      </button>
      <div className="flex-1">
        <h1 className="text-base font-heading font-bold text-foreground">Settings &amp; Preferences</h1>
        <p className="text-[10px] text-muted-foreground">Manage your notifications, security, and data preferences</p>
      </div>
    </div>

    {/* Settings Sections */}
    <div className="px-5 mt-6 space-y-6">
      
      {/* Section 1: App Preferences */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">App Preferences</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          
          {/* Push Notifications */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:bell" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Push Notifications</p>
                <p className="text-[10px] text-muted-foreground">Reminders for appointments &amp; orders</p>
              </div>
            </div>
            <div className="w-9 h-5.5 bg-primary rounded-full relative p-0.5 cursor-pointer flex items-center justify-end transition-all">
              <div className="w-4.5 h-4.5 bg-card rounded-full shadow-sm"></div>
            </div>
          </div>

          {/* Email Notifications */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:mail" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Email Summaries</p>
                <p className="text-[10px] text-muted-foreground">Weekly health reports &amp; clinic newsletters</p>
              </div>
            </div>
            <div className="w-9 h-5.5 bg-muted rounded-full relative p-0.5 cursor-pointer flex items-center justify-start transition-all">
              <div className="w-4.5 h-4.5 bg-card rounded-full shadow-sm"></div>
            </div>
          </div>

          {/* Face ID / Fingerprint */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:fingerprint" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Face ID / Fingerprint</p>
                <p className="text-[10px] text-muted-foreground">{biometricEnabled ? 'Use biometrics to unlock the app' : 'Off: opens with existing session, no biometric gate'}</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={biometricEnabled}
              aria-label="Face ID / Fingerprint"
              onClick={(e) => { e.stopPropagation(); toggleBiometric(); }}
              className={`w-9 h-5.5 ${biometricEnabled ? 'bg-primary justify-end' : 'bg-muted justify-start'} rounded-full relative p-0.5 cursor-pointer flex items-center transition-all`}
            >
              <div className="w-4.5 h-4.5 bg-card rounded-full shadow-sm"></div>
            </button>
          </div>

          {/* App Language */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
                <Icon icon="lucide:globe" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">App Language</p>
                <p className="text-[10px] text-muted-foreground">Change default medical terminology</p>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-muted px-2.5 py-1 rounded-lg text-[11px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all">
              <span>English</span>
              <Icon icon="lucide:chevron-right" className="text-[10px] text-muted-foreground" />
            </div>
          </div>

        </div>
      </div>

      {/* Section 2: Security & Privacy */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Security &amp; Privacy</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          
          {/* Data Sharing & HIPAA */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent text-accent-foreground flex items-center justify-center">
                <Icon icon="lucide:shield" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Data Sharing &amp; HIPAA</p>
                <p className="text-[10px] text-muted-foreground">Manage clinician access to your PHI</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>

          {/* Change Password */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
                <Icon icon="lucide:key" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Change Password</p>
                <p className="text-[10px] text-muted-foreground">Update your clinical account credentials</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>

        </div>
      </div>

      {/* Section 3: Help & Support */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Help &amp; Support</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          
          {/* Contact Support */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
                <Icon icon="lucide:phone" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Contact Support</p>
                <p className="text-[10px] text-muted-foreground">Get help with bookings or prescriptions</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>

          {/* Terms of Service */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
                <Icon icon="lucide:info" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Terms &amp; Privacy Policy</p>
                <p className="text-[10px] text-muted-foreground">Read CareFlow compliance &amp; usage terms</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>

        </div>
      </div>

    </div>

    {/* HIPAA Compliance Notice */}
    <div className="p-5">
      <div className="bg-muted/40 border border-border rounded-xl p-4 flex gap-3 items-start">
        <Icon icon="lucide:shield" className="text-tertiary text-lg shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-bold text-foreground">Secure HIPAA Environment</h4>
          <p className="text-[10px] text-muted-foreground leading-relaxed mt-0.5">
            Your personal health information (PHI) is encrypted and guarded under strict HIPAA guidelines. CareFlow never shares your clinical history.
          </p>
        </div>
      </div>
    </div>
  </div>

</div>
      {(biometricToast || toast) && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
          {biometricToast || toast}
        </div>
      )}
    </div>
  );
}
