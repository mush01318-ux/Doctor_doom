import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied sample HTML (see frontend/ in repo).
export default function PatientLogin({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative">
  {/* Status Bar Spacer (Mobile Mockup Detail) */}
  <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-6 pt-4 pb-2 bg-card border-b border-border/50">
    <span className="font-semibold">09:41</span>
    <div className="flex items-center gap-3">
      {/* Language Selector */}
      <div className="flex items-center gap-1 bg-muted px-2 py-0.5 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer">
        <Icon icon="lucide:globe" className="text-xs"></Icon>
        <span>EN</span>
        <Icon icon="lucide:chevron-down" className="text-[8px]"></Icon>
      </div>
      <div className="flex items-center gap-1.5">
        <Icon icon="lucide:signal" className="text-xs"></Icon>
        <Icon icon="lucide:wifi" className="text-xs"></Icon>
        <Icon icon="lucide:battery" className="text-sm"></Icon>
      </div>
    </div>
  </div>

  {/* Top Header / Navigation */}
  <div className="px-6 py-4 flex items-center justify-between border-b border-border bg-card">
    <button data-uxm-link="Patient Mobile Splash Screen" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent transition-colors" aria-label="Go back">
      <Icon icon="lucide:arrow-left" className="text-xl text-foreground"></Icon>
    </button>
    <div className="flex items-center gap-2">
      <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
        <Icon icon="lucide:activity" className="text-white text-sm"></Icon>
      </div>
      <span className="font-heading font-bold text-sm text-foreground tracking-tight">CareFlow Mobile</span>
    </div>
    <div className="w-10"></div> {/* Spacer for balance */}
  </div>

  {/* Main Scrollable Content Container */}
  <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
    <div>
      {/* Security Icon and Title */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 mb-4 flex items-center justify-center">
          <img src="https://uxmagic.blob.core.windows.net/public/agent-images/login-security-icon-1797293118162-ih3zvsz55g.png" alt="Secure Healthcare Login Logo" className="w-full h-full object-contain" width={1024} height={1024} />
        </div>
        <h1 className="text-xl font-heading font-bold text-foreground tracking-tight">Patient Secure Login</h1>
        <p className="text-xs text-muted-foreground mt-2 max-w-[280px]">
          Enter your registered mobile number to receive a secure one-time verification code.
        </p>
      </div>

      {/* Authentication Form Panel */}
      <div className="space-y-6">
        {/* Step 1: Mobile Input */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mobile Number</label>
          <div className="flex gap-2">
            {/* Country Selector */}
            <div className="flex items-center gap-1.5 px-3 py-3 bg-card border border-border rounded-xl">
              <span className="text-sm font-medium text-foreground">+1</span>
              <Icon icon="lucide:chevron-down" className="text-xs text-muted-foreground"></Icon>
            </div>
            {/* Number Input */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <Icon icon="lucide:smartphone" className="text-lg text-muted-foreground"></Icon>
              </div>
              <input type="tel" placeholder="555-019-2834" className="w-full pl-10 pr-3 py-3 bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/10 rounded-xl text-sm font-medium text-foreground focus:outline-none" />
            </div>
          </div>
        </div>

        {/* Step 2: OTP Verification (Active State) */}
        <div className="space-y-3 bg-accent/30 p-4 rounded-2xl border border-accent">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Verification Code</label>
            <span className="text-xs font-medium text-accent-foreground flex items-center gap-1">
              <Icon icon="lucide:clock" className="text-xs"></Icon>
              Resend in 0:45
            </span>
          </div>
          
          {/* OTP Input Digit Slots */}
          <div className="grid grid-cols-4 gap-3">
            <input type="text" maxLength={1} className="h-12 w-full bg-card border border-border rounded-xl text-center font-heading font-semibold text-lg text-foreground shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" defaultValue="4" />
            <input type="text" maxLength={1} className="h-12 w-full bg-card border border-border rounded-xl text-center font-heading font-semibold text-lg text-foreground shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" defaultValue="8" />
            <input type="text" maxLength={1} className="h-12 w-full bg-card border border-primary ring-2 ring-primary/20 rounded-xl text-center font-heading font-semibold text-lg text-foreground shadow-sm focus:outline-none" defaultValue="2" />
            <input type="text" maxLength={1} className="h-12 w-full bg-card border border-border rounded-xl text-center font-heading font-semibold text-lg text-foreground shadow-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10" placeholder="-" />
          </div>

          <p className="text-[11px] text-muted-foreground text-center mt-1">
            We sent a 4-digit security code to your mobile number.
          </p>
        </div>
      </div>
    </div>

    {/* Actions and Security Badge */}
    <div className="mt-8 space-y-6">
      <div className="space-y-3">
        {/* Main Verification Button */}
        <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full py-3.5 bg-primary hover:bg-primary/95 text-primary-foreground font-semibold rounded-xl text-sm shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all cursor-pointer">
          <span>Verify &amp; Proceed</span>
          <Icon icon="lucide:circle-check" className="text-lg"></Icon>
        </button>

        {/* Alternative Biometric Login */}
        <button className="w-full py-3 bg-card border border-border hover:bg-muted text-foreground font-medium rounded-xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer">
          <Icon icon="lucide:shield" className="text-lg text-secondary"></Icon>
          <span>Use Face ID / Biometrics</span>
        </button>
      </div>

      {/* Footer Clinical Compliance Trust Badges */}
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-medium">
          <span className="flex items-center gap-1">
            <Icon icon="lucide:lock" className="text-xs text-tertiary"></Icon>
            HIPAA Compliant
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-border"></span>
          <span className="flex items-center gap-1">
            <Icon icon="lucide:key" className="text-xs text-tertiary"></Icon>
            256-bit Encryption
          </span>
        </div>
        <p className="text-[10px] text-foreground/70 text-center max-w-[240px]">
          By continuing, you agree to CareFlow's <a href="#" className="underline hover:text-primary">Terms of Service</a> &amp; <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
        </p>
      </div>
    </div>
  </div>
</div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
