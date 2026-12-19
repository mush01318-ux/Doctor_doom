import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (2-71fe8947.html).
export default function PatientLogin({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden justify-between p-6">
  {/* Decorative background blobs */}
  <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] rounded-full bg-accent/20 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-[-10%] right-[-10%] w-[250px] h-[250px] rounded-full bg-secondary/10 blur-3xl pointer-events-none"></div>

  {/* Top Status Bar & Back Navigation */}
  <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-2 pt-2 z-10">
    <button data-uxm-link="Patient Mobile Splash Screen" className="flex items-center gap-1 text-foreground hover:text-primary transition-colors py-1">
      <Icon icon="lucide:arrow-left" className="text-base" />
      <span className="font-semibold">Back</span>
    </button>
    <div className="flex items-center gap-1.5">
      <Icon icon="lucide:signal" className="text-sm" />
      <Icon icon="lucide:wifi" className="text-sm" />
      <Icon icon="lucide:battery" className="text-base" />
    </div>
  </div>

  {/* Center Login Options Area */}
  <div className="flex-1 flex flex-col justify-center items-center text-center my-auto px-4 z-10 py-6">
    {/* Brand Logo */}
    <div className="flex items-center gap-2 mb-4">
      <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md">
        <Icon icon="lucide:activity" className="text-lg text-white" />
      </div>
      <span className="font-heading font-extrabold text-xl tracking-tight text-foreground">CareFlow <span className="text-primary">Pro</span></span>
    </div>

    {/* Security Vector Illustration */}
    <div className="w-48 h-48 mb-6 relative flex items-center justify-center">
      <div className="absolute inset-0 bg-primary/5 rounded-full"></div>
      <img src="https://uxmagic.blob.core.windows.net/public/agent-images/secure-login-vector-1797662639522-ukhx1w1rtrq.png" alt="Secure lock with clinical cross icon" className="w-40 h-40 object-contain z-10" width="1024" height="1024" />
    </div>

    {/* Option Header */}
    <h2 className="text-xl font-heading font-bold text-foreground mb-2 tracking-tight">
      Patient Portal Access
    </h2>
    <p className="text-xs text-muted-foreground font-sans leading-relaxed max-w-[260px] text-pretty mb-8">
      Sign in securely to view your clinical records, schedule appointments, and request prescriptions.
    </p>

    {/* Interactive Login Action Buttons */}
    <div className="w-full flex flex-col gap-3">
      {/* 1. Primary Sign In */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold py-3 px-5 rounded-xl shadow-md transition-all duration-200 flex items-center justify-between text-sm active:scale-[0.98]">
        <div className="flex items-center gap-2.5">
          <Icon icon="lucide:mail" className="text-lg" />
          <span>Sign in with Email</span>
        </div>
        <Icon icon="lucide:arrow-right" className="text-base opacity-80" />
      </button>

      {/* 2. Biometric Sign In Option */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-card hover:bg-muted border border-border text-foreground font-sans font-semibold py-3 px-5 rounded-xl shadow-sm transition-all duration-200 flex items-center justify-between text-sm active:scale-[0.98]">
        <div className="flex items-center gap-2.5">
          <Icon icon="lucide:smartphone" className="text-lg text-primary" />
          <span>Use Face ID / Biometrics</span>
        </div>
        <Icon icon="lucide:zap" className="text-base text-secondary" />
      </button>

      {/* 3. Walk-in Register/Check-in Option */}
      <button data-uxm-link="Patient Mobile Home Dashboard" className="w-full bg-muted/50 hover:bg-muted text-muted-foreground font-sans font-medium py-3 px-5 rounded-xl transition-all duration-200 flex items-center justify-between text-xs active:scale-[0.98]">
        <div className="flex items-center gap-2">
          <Icon icon="lucide:user" className="text-base" />
          <span>Continue as Guest / Walk-in</span>
        </div>
        <span className="text-[10px] bg-background text-foreground px-2 py-0.5 rounded-full border border-border font-semibold">Quick Access</span>
      </button>
    </div>
  </div>

  {/* Bottom Staff/Admin Portal Shortcuts */}
  <div className="w-full flex flex-col gap-3 items-center z-10 pb-2">
    <div className="w-full h-[1px] bg-border/60"></div>
    
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Clinical Workspaces</span>
      <div className="flex gap-4">
        <button data-uxm-link="Web Staff Reception Workspace" className="text-xs text-primary hover:underline font-sans font-semibold">
          Web Staff Portal
        </button>
        <span className="text-card-foreground/40 text-xs">|</span>
        <button data-uxm-link="Web Admin KPI Dashboard" className="text-xs text-secondary hover:underline font-sans font-semibold">
          Web Admin Portal
        </button>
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
