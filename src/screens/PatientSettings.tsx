import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (8.html).
export default function PatientSettings({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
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

    {/* Header */}
    <div className="bg-card px-5 py-4 border-b border-border shadow-sm flex items-center gap-3">
      <button data-uxm-link="Patient Mobile Profile" className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-accent transition-all">
        <Icon icon="lucide:arrow-left" className="text-base" />
      </button>
      <div className="flex-1">
        <h1 className="text-base font-heading font-bold text-foreground">Settings &amp; Preferences</h1>
        <p className="text-[10px] text-muted-foreground">Manage your notifications, security, and data preferences</p>
      </div>
      <button aria-label="Change language" className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all shrink-0">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </button>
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
          
          {/* Biometric Login */}
          <div className="p-3.5 flex items-center justify-between hover:bg-muted/10 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <Icon icon="lucide:lock" className="text-base" />
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Biometric Login</p>
                <p className="text-[10px] text-muted-foreground">Use Face ID / Touch ID at startup</p>
              </div>
            </div>
            <div className="w-9 h-5.5 bg-primary rounded-full relative p-0.5 cursor-pointer flex items-center justify-end transition-all">
              <div className="w-4.5 h-4.5 bg-card rounded-full shadow-sm"></div>
            </div>
          </div>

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
