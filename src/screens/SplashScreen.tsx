import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (1-67909225.html).
export default function SplashScreen({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative overflow-hidden justify-between p-6">
  {/* Decorative background blobs */}
  <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] rounded-full bg-accent/20 blur-3xl pointer-events-none"></div>
  <div className="absolute bottom-[-10%] right-[-10%] w-[250px] h-[250px] rounded-full bg-secondary/10 blur-3xl pointer-events-none"></div>

  {/* Status Bar Spacer (Mobile Mockup Detail) */}
  <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-2 pt-2 z-10">
    <span className="font-semibold">09:41</span>
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5">
        <Icon icon="lucide:signal" className="text-sm" />
        <Icon icon="lucide:wifi" className="text-sm" />
        <Icon icon="lucide:battery" className="text-base" />
      </div>
    </div>
  </div>

  {/* Center Content Area */}
  <div className="flex-1 flex flex-col justify-center items-center text-center my-auto px-4 z-10">
    {/* Brand Logo Icon */}
    <div className="flex items-center gap-2 mb-6">
      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-md">
        <Icon icon="lucide:activity" className="text-2xl text-white" />
      </div>
      <span className="font-heading font-extrabold text-2xl tracking-tight text-foreground">CareFlow <span className="text-primary">Pro</span></span>
      <button aria-label="Change language" className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </button>
    </div>

    {/* Illustration Container */}
    <div className="w-64 h-64 mb-8 relative flex items-center justify-center">
      <div className="absolute inset-0 bg-primary/5 rounded-full animate-pulse"></div>
      <img src="https://uxmagic.blob.core.windows.net/public/agent-images/splash-hero-1797290650402-45hmmfvx8s.png" alt="Friendly digital healthcare illustration" className="w-56 h-56 object-contain z-10" width="1024" height="1024" />
    </div>

    {/* Title & Subtitle */}
    <h1 className="text-2xl font-heading font-bold text-foreground mb-3 tracking-tight leading-tight text-balance">
      Your Trusted Clinical Companion
    </h1>
    <p className="text-sm text-muted-foreground font-sans leading-relaxed max-w-[280px] text-pretty">
      Book appointments, order prescriptions, track health metrics, and connect with your clinic seamlessly.
    </p>
  </div>

  {/* Bottom CTA & Footer Section */}
  <div className="w-full flex flex-col gap-4 items-center z-10 pb-4">
    {/* Progress Indicator Dots */}
    <div className="flex gap-1.5 mb-2">
      <span className="w-6 h-1.5 rounded-full bg-primary"></span>
      <span className="w-1.5 h-1.5 rounded-full bg-muted"></span>
      <span className="w-1.5 h-1.5 rounded-full bg-muted"></span>
    </div>

    {/* Get Started Button */}
    <button data-uxm-link="Patient Mobile Login Options" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-semibold py-3.5 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 text-base active:scale-[0.98]">
      <span>Get Started</span>
      <Icon icon="lucide:arrow-right" className="text-lg" />
    </button>

    {/* Secure disclaimer footer */}
    <div className="flex items-center gap-1 text-[11px] text-muted-foreground font-sans mt-2">
      <Icon icon="lucide:shield" className="text-xs text-secondary" />
      <span>Secured by CareFlow Clinical Systems</span>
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
