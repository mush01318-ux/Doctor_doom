// Converted faithfully from the supplied sample UI (1-88f95441.html — Web Public Home).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { Icon } from '@iconify/react';
import { LanguageToggle, GetAppButtons, useWebLang } from '../../components/WebExtras';
import InitialsAvatar from '../../components/InitialsAvatar';

export default function WebHome({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [lang] = useWebLang();
  const hi = lang === 'HI';
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer animate-fade-in" data-uxm-link="Web Public Home" onClick={() => onNavigate('web-home')}>
            <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20"><Icon icon="lucide:activity" className="text-primary-foreground text-2xl" /></div>
            <span className="font-heading font-extrabold text-2xl tracking-tight text-foreground">CareFlow</span>
          </div>
          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8"><a href="#" className="font-sans font-bold text-primary transition-colors hover:text-primary/80" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>{hi ? 'होम' : 'Home'}</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>{hi ? 'सेवाएँ' : 'Services'}</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>{hi ? 'चिकित्सा टीम' : 'Medical Team'}</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>{hi ? 'मूल्य और बीमा' : 'Pricing & Insurance'}</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Contact &amp; Support" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-contact'))(); }}>{hi ? 'संपर्क और सहायता' : 'Contact & Support'}</a></nav>
          {/* CTA Action Buttons */}
          <div className="flex items-center gap-4"><LanguageToggle toast={toast} /><button className="hidden md:inline-flex px-4 py-2.5 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all" data-uxm-link="Web Staff Reception Workspace" onClick={() => onNavigate('staff')}>Staff Portal</button><button className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/10 hover:opacity-95 hover:shadow-xl transition-all flex items-center gap-2" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}><Icon icon="lucide:user" className="text-lg" /> Patient Portal</button></div>
        </div>
      </header>
      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-accent/40 via-background to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/30 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          {/* Hero Content */}
          <div className="lg:col-span-6 flex flex-col gap-8 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase w-fit shadow-sm border border-accent/20"><Icon icon="lucide:zap" className="text-sm text-primary" /> Next-Gen Clinical Platform</div>
            <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-foreground leading-[1.1] tracking-tight text-balance">{hi ? 'आपका स्वास्थ्य। जुड़ा और सरल।' : 'Your Health. Connected & Simplified.'}</h1>
            <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">Welcome to CareFlow. Manage doctor appointments, track real-time activity metrics, coordinate clinical support, and access immediate clinical guidance—all through a single immersive portal.</p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2"><button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-xl shadow-primary/20 hover:opacity-95 hover:translate-y-[-1px] transition-all flex items-center justify-center gap-2" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>{hi ? 'अभी शुरू करें' : 'Get Started Now'} <Icon icon="lucide:arrow-right" className="text-lg" /></button><button className="px-8 py-4 rounded-xl border border-border bg-card font-sans font-bold text-foreground hover:bg-muted hover:border-muted-foreground/20 transition-all flex items-center justify-center gap-2" data-uxm-link="Web Public Services" onClick={() => onNavigate('web-services')}>{hi ? 'सेवाएँ देखें' : 'Explore Services'}</button></div>
            <GetAppButtons />
            {/* Simple trust badge */}
            <div className="flex items-center gap-4 mt-4 pt-8 border-t border-border/60">
              <div className="flex -space-x-3"><InitialsAvatar name="Alex Carter" className="w-11 h-11 rounded-full border-2 border-background shadow-sm" textClassName="text-sm" /><InitialsAvatar name="Sarah Jenkins" className="w-11 h-11 rounded-full border-2 border-background shadow-sm" textClassName="text-sm" /><InitialsAvatar name="Michael Chen" className="w-11 h-11 rounded-full border-2 border-background shadow-sm" textClassName="text-sm" /></div>
              <p className="text-sm font-sans text-foreground">Trusted by over <strong className="text-foreground font-bold">12,000+</strong> patients and board-certified clinicians.</p>
            </div>
          </div>
          {/* Hero Image / Visual */}
          <div className="lg:col-span-6 relative">
            <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl -z-10 transform rotate-3"></div>
            <div className="overflow-hidden rounded-3xl border border-border shadow-2xl bg-card transition-all hover:scale-[1.01]"><img src="https://uxmagic.blob.core.windows.net/public/agent-images/web-hero-1797773820064-m7kbv07uxoa.png" alt="Doctor consulting patient in bright modern office" className="w-full aspect-[4/3] object-cover" width="1536" height="1024" /></div>
            {/* Floating Telemetry Card Preview */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-5 border border-border shadow-2xl max-w-xs hidden sm:block hover:translate-y-[-2px] transition-all">
              <div className="flex items-center justify-between gap-4 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-tertiary/20 flex items-center justify-center text-tertiary"><Icon icon="lucide:activity" className="text-lg" /></div>
                  <span className="font-sans font-bold text-sm text-foreground">Live Telemetry</span>
                </div>
                <span className="text-xs font-sans text-muted-foreground">Just Now</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs"><span className="text-muted-foreground">Daily Steps</span><span className="font-bold text-foreground">8,432 / 10k</span></div>
                <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                  <div className="bg-tertiary h-full w-3/4 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Platform Stats */}
      <section className="py-12 border-y border-border bg-muted/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-1"><span className="text-3xl lg:text-4xl font-heading font-extrabold text-primary">99.8%</span><span className="text-sm font-sans text-muted-foreground font-semibold">Uptime Guarantee</span></div>
            <div className="flex flex-col gap-1"><span className="text-3xl lg:text-4xl font-heading font-extrabold text-secondary">24/7</span><span className="text-sm font-sans text-muted-foreground font-semibold">Clinical Availability</span></div>
            <div className="flex flex-col gap-1"><span className="text-3xl lg:text-4xl font-heading font-extrabold text-tertiary">15 Min</span><span className="text-sm font-sans text-muted-foreground font-semibold">Avg. Response Time</span></div>
            <div className="flex flex-col gap-1"><span className="text-3xl lg:text-4xl font-heading font-extrabold text-foreground">100%</span><span className="text-sm font-sans text-muted-foreground font-semibold">HIPAA Compliant</span></div>
          </div>
        </div>
      </section>
      {/* Core Platform Features */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-4 mb-20">
            <h2 className="text-3xl lg:text-5xl font-heading font-extrabold text-foreground tracking-tight text-balance">A Complete Ecosystem for Modern Care</h2>
            <p className="text-lg font-sans text-muted-foreground text-pretty">We bridge the gap between patients, medical practitioners, and administrators through real-time telemetry integration, personalized feeds, and seamless scheduling.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary"><Icon icon="lucide:layers" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Personalized Health Feed</h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-pretty text-sm">Say goodbye to static medical portals. Our interactive health feed displays steps, calories, active duration, custom clinic announcements, and tailored medical guidance.</p>
              <a href="#" className="inline-flex items-center gap-2 font-sans font-bold text-primary text-sm mt-auto hover:gap-3 transition-all" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Learn about health feeds <Icon icon="lucide:arrow-right" className="text-sm" /></a>
            </div>
            {/* Feature 2 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-secondary"><Icon icon="lucide:calendar" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">On-Demand Booking</h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-pretty text-sm">Instantly view doctor availability, schedule video consultations, or request walk-in check-ins directly from your computer or mobile device.</p>
              <a href="#" className="inline-flex items-center gap-2 font-sans font-bold text-primary text-sm mt-auto hover:gap-3 transition-all" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Meet our clinicians <Icon icon="lucide:arrow-right" className="text-sm" /></a>
            </div>
            {/* Feature 3 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-tertiary"><Icon icon="lucide:message-square" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Secure Clinical Chat</h3>
              <p className="font-sans text-muted-foreground leading-relaxed text-pretty text-sm">Connect directly with your clinical care team and support staff. Submit secure inquiries, request referrals, and ask follow-up questions from anywhere.</p>
              <a href="#" className="inline-flex items-center gap-2 font-sans font-bold text-primary text-sm mt-auto hover:gap-3 transition-all" data-uxm-link="Web Public Contact &amp; Support" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-contact'))(); }}>Contact support team <Icon icon="lucide:arrow-right" className="text-sm" /></a>
            </div>
          </div>
        </div>
      </section>
      {/* Interactive Telemetry Showcase */}
      <section className="py-20 lg:py-28 bg-muted/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Visual Mockup */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border shadow-2xl bg-card transition-all hover:scale-[1.01]"><img src="https://uxmagic.blob.core.windows.net/public/agent-images/web-telemetry-1797773839914-039l0rha7l1c.png" alt="Smartwatch displaying health metrics" className="w-full aspect-[4/3] object-cover" width="1536" height="1024" /></div>
          </div>
          {/* Core Copy */}
          <div className="lg:col-span-6 flex flex-col gap-8 text-left">
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-foreground tracking-tight">Immersive Patient Engagement</h2>
            <p className="font-sans text-muted-foreground text-lg leading-relaxed text-pretty">Our platform integrates with native mobile sensors and wearable devices to build a living health digest. Track active vitals, check clinical updates, and enjoy seamless communication with your medical team.</p>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-primary mt-1 shrink-0 shadow-sm"><Icon icon="lucide:check" className="text-sm" /></div>
                <div>
                  <h4 className="font-heading font-bold text-foreground text-base">Real-time Telemetry Tracking</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-0.5">Keep tabs on steps, active calories, and clinical telemetry values.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-primary mt-1 shrink-0 shadow-sm"><Icon icon="lucide:check" className="text-sm" /></div>
                <div>
                  <h4 className="font-heading font-bold text-foreground text-base">Dynamic Platform Promotions</h4>
                  <p className="font-sans text-sm text-muted-foreground mt-0.5">Receive updates about seasonal flu clinics, wellness seminars, and insurance changes.</p>
                </div>
              </div>
            </div>
            <div className="mt-4"><button className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-lg shadow-primary/15 hover:opacity-95 transition-all" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Try Mobile Demo</button></div>
          </div>
        </div>
      </section>
      {/* CTA Banner */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_var(--tw-gradient-stops))] from-primary via-primary to-secondary opacity-90 pointer-events-none"></div>
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col gap-6 items-center relative z-10">
          <h2 className="text-3xl lg:text-5xl font-heading font-extrabold leading-tight tracking-tight">Ready to Experience CareFlow?</h2>
          <p className="font-sans text-primary-foreground/90 text-lg lg:text-xl max-w-2xl text-pretty">Join thousands of patients taking control of their clinical journey. Book a physical or virtual appointment today.</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4"><button className="px-8 py-4 rounded-xl bg-card text-card-foreground font-sans font-bold shadow-xl hover:bg-muted hover:scale-[1.01] transition-all" data-uxm-link="Web Public Contact &amp; Support" onClick={() => onNavigate('web-contact')}>Book Appointment Now</button><button className="px-8 py-4 rounded-xl border border-primary-foreground/30 font-sans font-bold text-primary-foreground hover:bg-primary-foreground/10 hover:scale-[1.01] transition-all" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={() => onNavigate('web-pricing')}>View Pricing &amp; Plans</button></div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-foreground text-muted border-t border-border mt-auto py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md"><Icon icon="lucide:activity" className="text-primary-foreground text-xl" /></div>
              <span className="font-heading font-bold text-xl text-white">CareFlow</span>
            </div>
            <p className="text-sm font-sans text-muted-foreground text-pretty leading-relaxed">Comprehensive healthcare platform simplifying patient care, scheduling, and digital health records.</p>
            <GetAppButtons dark />
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">Public Portal</h4>
            <ul className="space-y-3 text-sm font-sans text-muted-foreground">
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>Home</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Services</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Medical Team</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>Pricing &amp; Insurance</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">Portals</h4>
            <ul className="space-y-3 text-sm font-sans text-muted-foreground">
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Patient Mobile Login Options" onClick={(e) => { e.preventDefault(); (() => onNavigate('app'))(); }}>Patient Mobile App</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Staff Reception Workspace" onClick={(e) => { e.preventDefault(); (() => onNavigate('staff'))(); }}>Clinical Staff Dashboard</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Admin KPI Dashboard" onClick={(e) => { e.preventDefault(); (() => onNavigate('admin'))(); }}>Admin KPI Console</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact &amp; Emergency</h4>
            <p className="text-sm font-sans text-muted-foreground mb-3 leading-relaxed">100 Medical Plaza, Suite 400<br />San Francisco, CA 94102</p>
            <p className="text-sm font-sans text-muted-foreground font-bold text-white">Emergency Hotline: 911</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-muted/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2025 CareFlow Inc. All rights reserved.</p>
          <p className="text-center sm:text-right text-pretty">Disclaimer: CareFlow does not provide direct medical advice. Always consult with a licensed physician in an emergency.</p>
        </div>
      </footer>
    </div>
  );
}
