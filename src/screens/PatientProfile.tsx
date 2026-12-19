import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (7.html).
export default function PatientProfile({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24">
    {/* Mock Mobile Status Bar */}
    <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-5 pt-3 pb-2 bg-card sticky top-0 z-50">
      <span className="font-semibold">09:41</span>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:signal" className="text-sm" />
          <Icon icon="lucide:wifi" className="text-sm" />
          <Icon icon="lucide:battery" className="text-sm" />
        </div>
      </div>
    </div>

    {/* Profile Header */}
    <div className="bg-card px-5 pt-4 pb-6 border-b border-border shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-heading font-bold text-foreground">My Profile</h1>
        <div className="flex items-center gap-2">
          <button aria-label="Change language" className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </button>
        <button data-uxm-link="Patient Mobile Login Options" className="text-xs font-bold text-destructive hover:underline flex items-center gap-1">
          <Icon icon="lucide:log-out" className="text-sm" />
          <span>Sign Out</span>
        </button>
        </div>
      </div>

      {/* Patient Identity Card */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full border-2 border-primary bg-accent flex items-center justify-center relative shadow-md">
          <span className="text-xl font-bold text-accent-foreground">AC</span>
          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-tertiary rounded-full border-2 border-card"></span>
        </div>
        <div className="space-y-1">
          <h2 className="text-base font-heading font-bold text-foreground">Alex Carter</h2>
          <p className="text-xs text-muted-foreground font-medium">Patient ID: PAT-9041</p>
          <div className="flex items-center gap-2">
            <span className="bg-primary/10 text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Blood Type: O-Positive</span>
            <span className="bg-secondary/10 text-secondary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Age: 34</span>
          </div>
        </div>
      </div>
    </div>

    {/* Quick Vital Health Metrics */}
    <div className="px-5 mt-5">
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:activity" className="text-lg text-primary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Heart Rate</p>
          <p className="text-sm font-bold text-foreground mt-0.5">72 bpm</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:scale" className="text-lg text-secondary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Weight</p>
          <p className="text-sm font-bold text-foreground mt-0.5">78 kg</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-3 text-center shadow-sm">
          <Icon icon="lucide:ruler" className="text-lg text-tertiary mb-1" />
          <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Height</p>
          <p className="text-sm font-bold text-foreground mt-0.5">182 cm</p>
        </div>
      </div>
    </div>

    {/* Insurance Details Card */}
    <div className="px-5 mt-5">
      <div className="bg-gradient-to-br from-primary to-primary-text text-primary-foreground p-4 rounded-xl shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-24 h-24 bg-card/10 rounded-full translate-x-6 translate-y-6"></div>
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-wider text-primary-foreground/80">Primary Medical Insurance</p>
            <h3 className="text-sm font-heading font-bold text-white mt-0.5">Blue Shield Premium</h3>
          </div>
          <Icon icon="lucide:shield-check" className="text-2xl text-white/90" />
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[9px] text-primary-foreground/75 font-mono">POLICY NUMBER</p>
            <p className="text-xs font-bold text-white tracking-wider">#BSP-9841-28</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] text-primary-foreground/75 font-mono">CO-PAY STATUS</p>
            <p className="text-xs font-bold text-white">100% Covered</p>
          </div>
        </div>
      </div>
    </div>

    {/* Account, Clinical & App Settings List */}
    <div className="px-5 mt-6 space-y-5">
      {/* Section 1: Clinical Documents */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Clinical Records</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm">
          {/* Item 1 */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:file-text" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Lab Test Results</p>
                <p className="text-[10px] text-muted-foreground">Cardiology Panel • Completed Oct 10</p>
              </div>
            </div>
            <Icon icon="lucide:download" className="text-sm text-muted-foreground hover:text-primary" />
          </div>
          {/* Item 2 */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/30 transition-all cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:shield" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Vaccine Passport</p>
                <p className="text-[10px] text-muted-foreground">3 Registered Doses • Verified</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Section 2: Unified App Settings & Preferences Link */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Account Settings</h3>
        <div className="bg-card border border-border rounded-xl divide-y divide-border shadow-sm overflow-hidden">
          
          {/* App Settings Link */}
          <button data-uxm-link="Patient Mobile Settings" className="w-full text-left p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <Icon icon="lucide:settings" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Settings &amp; Preferences</p>
                <p className="text-[10px] text-muted-foreground">Notifications, biometrics, language, HIPAA settings</p>
              </div>
            </div>
            <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground" />
          </button>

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

  {/* Sticky Bottom Navigation Bar */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
    {/* Home */}
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:house" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Home</span>
    </button>

    {/* Appointment */}
    <button data-uxm-link="Patient Mobile Appointment Booking" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:calendar" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Appointment</span>
    </button>

    {/* Feed */}
    <button data-uxm-link="Patient Mobile Feed Digest" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer" data-uxm-link-frame="6b23ea22f1617fd132f2c4aa">
      <Icon icon="lucide:newspaper" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Feed</span>
    </button>

    {/* Medicine */}
    <button data-uxm-link="Patient Mobile Medicine Store" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:pill" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Medicine</span>
    </button>

    {/* Profile (Active) */}
    <button data-uxm-link="Patient Mobile Profile" className="flex flex-col items-center flex-1 py-1 text-primary cursor-pointer">
      <Icon icon="lucide:user" className="text-xl mb-0.5" />
      <span className="text-[9px] font-bold">Profile</span>
    </button>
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
