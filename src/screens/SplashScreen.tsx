import { Icon } from '@iconify/react';

interface SplashScreenProps {
  onGetStarted: () => void;
  onLogin?: () => void;
}

const FEATURES = [
  { icon: 'lucide:calendar-check', title: 'Instant slot booking', text: 'Real-time appointments with automated reminders — no phone calls, no waiting on hold.' },
  { icon: 'lucide:pill', title: 'Medicine orders', text: 'Upload your prescription, pay online or on delivery, track every stage to your door.' },
  { icon: 'lucide:folder-heart', title: 'My Care hub', text: 'Prescriptions, lab reports and treatment history in one secure place.' },
  { icon: 'lucide:video', title: 'Live lectures & health tips', text: 'Daily sessions from your clinic doctors, plus quizzes and a first-aid guide.' },
];

export default function SplashScreen({ onGetStarted, onLogin }: SplashScreenProps) {
  return (
    <div className="mx-auto flex min-h-[80vh] w-full max-w-md flex-col bg-background font-sans text-foreground">
      <header className="flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Icon icon="lucide:heart-pulse" className="text-lg" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-tight">
            ClinicCare <span className="text-primary">Pro</span>
          </span>
        </div>
        <span className="rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-accent-foreground">
          DPDP Compliant
        </span>
      </header>

      <section className="px-5 pt-8 text-center">
        <h1 className="font-heading text-3xl font-extrabold leading-tight">
          Your clinic,<br />
          <span className="text-primary">in your pocket.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
          Book appointments, order medicines and keep every prescription and
          report together — synced live with your clinic.
        </p>
      </section>

      <section className="px-5 pt-6">
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <span className="h-2 w-2 rounded-full bg-tertiary" />
              Live queue · Dr. Priya Nair
            </span>
            <span className="text-[11px] font-semibold text-muted-foreground">Token #14</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-muted px-2 py-2.5">
              <p className="font-heading text-sm font-bold">12 min</p>
              <p className="text-[10px] text-muted-foreground">Est. wait</p>
            </div>
            <div className="rounded-xl bg-muted px-2 py-2.5">
              <p className="font-heading text-sm font-bold">10:30 AM</p>
              <p className="text-[10px] text-muted-foreground">Next slot</p>
            </div>
            <div className="rounded-xl bg-muted px-2 py-2.5">
              <p className="font-heading text-sm font-bold">₹500</p>
              <p className="text-[10px] text-muted-foreground">Consult fee</p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 space-y-2.5 px-5 pt-5">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
              <Icon icon={f.icon} className="text-lg" />
            </span>
            <div>
              <h3 className="font-heading text-sm font-bold">{f.title}</h3>
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      <footer className="space-y-2.5 px-5 pb-6 pt-5">
        <button
          type="button"
          onClick={onGetStarted}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-md transition-all hover:bg-primary/90"
        >
          Get Started
          <Icon icon="lucide:arrow-right" className="text-base" />
        </button>
        <button
          type="button"
          onClick={onLogin ?? onGetStarted}
          className="w-full rounded-xl bg-muted py-3.5 text-sm font-bold text-foreground transition-all hover:bg-accent"
        >
          I already have an account
        </button>
        <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-muted-foreground">
          <Icon icon="lucide:shield-check" className="text-xs" />
          Secured by ClinicCare Clinical Systems · In an emergency, call 112
        </p>
      </footer>
    </div>
  );
}
