// Converted faithfully from the supplied sample UI (2-751c4bc5.html — Web Public Services).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { Icon } from '@iconify/react';
import { LanguageToggle } from '../../components/WebExtras';

export default function WebServices({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  void toast;
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" data-uxm-link="Web Public Home" onClick={() => onNavigate('web-home')}>
            <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20"><Icon icon="lucide:activity" className="text-primary-foreground text-2xl" /></div>
            <span className="font-heading font-extrabold text-2xl tracking-tight text-foreground">CareFlow</span>
          </div>
          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8"><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>Home</a><a href="#" className="font-sans font-bold text-primary transition-colors hover:text-primary/80" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Services</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Medical Team</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>Pricing &amp; Insurance</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Contact &amp; Support" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-contact'))(); }}>Contact &amp; Support</a></nav>
          {/* CTA Action Buttons */}
          <div className="flex items-center gap-4"><LanguageToggle toast={toast} /><button className="hidden md:inline-flex px-4 py-2.5 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all" data-uxm-link="Web Staff Reception Workspace" onClick={() => onNavigate('staff')}>Staff Portal</button><button className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/10 hover:opacity-95 hover:shadow-xl transition-all flex items-center gap-2" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}><Icon icon="lucide:user" className="text-lg" /> Patient Portal</button></div>
        </div>
      </header>
      {/* Services Hero */}
      <section className="py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20"><Icon icon="lucide:shield" className="text-sm text-primary" /> Comprehensive Care</div>
          <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">World-Class Medical Services</h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">From virtual urgent care to comprehensive clinical monitoring, we deliver exceptional care built around your life. Discover our clinical programs and digital health integrations.</p>
        </div>
      </section>
      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary shadow-sm"><Icon icon="lucide:smartphone" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">24/7 Virtual Urgent Care</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Connect instantly with a board-certified physician for non-emergency medical issues. No appointments required, average wait time is under 10 minutes.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-primary text-sm" /> Cold, flu, &amp; allergy treatment</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-primary text-sm" /> Immediate digital clinical summaries</li>
              </ul>
            </div>
            {/* Service Card 2 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-secondary shadow-sm"><Icon icon="lucide:user" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Family Medicine &amp; Primary Care</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Build a long-term wellness strategy with our compassionate primary care physicians. Annual physicals, screenings, and comprehensive health monitoring.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-secondary text-sm" /> Personalized care plans</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-secondary text-sm" /> Chronic illness management</li>
              </ul>
            </div>
            {/* Service Card 3 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-tertiary shadow-sm"><Icon icon="lucide:message-circle" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Mental Health &amp; Therapy</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Dedicated psychologist and psychiatrist counseling services. Completely confidential, secure sessions tailored to support your emotional well-being.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-tertiary text-sm" /> Anxiety &amp; stress management</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-tertiary text-sm" /> Cognitive behavioral therapy</li>
              </ul>
            </div>
            {/* Service Card 4 (Replaced Pharmacy with Diagnostic Labs) */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shadow-sm"><Icon icon="lucide:file-text" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Specialized Diagnostic Labs</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Order routine blood work, metabolic panels, and health screenings. Lab requisitions are handled digitally and results sync immediately to your patient portal.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-purple-600 text-sm" /> In-app lab result visualization</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-purple-600 text-sm" /> Direct physician commentary &amp; reviews</li>
              </ul>
            </div>
            {/* Service Card 5 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm"><Icon icon="lucide:activity" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Vitals &amp; Telemetry Monitoring</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Continuous health telemetry tracking including steps, active calories, and vitals. Synced automatically to your clinical health feed for doctor review.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-amber-600 text-sm" /> Smart wearable integration</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-amber-600 text-sm" /> Direct clinical data transmission</li>
              </ul>
            </div>
            {/* Service Card 6 */}
            <div className="p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-destructive shadow-sm"><Icon icon="lucide:shield" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Preventive Care &amp; Screenings</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Stay ahead of health concerns with routine biometric screening, vaccinations, and comprehensive lab panels supervised by our clinical reception team.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-destructive text-sm" /> Comprehensive blood panels</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-destructive text-sm" /> Custom lifestyle recommendations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* EHR & Telemetry Sync Section (Replaced Pharmacy CMS Section) */}
      <section className="py-20 lg:py-24 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-foreground leading-tight text-balance">Unified Health Records &amp; Telemetry Sync</h2>
            <p className="font-sans text-muted-foreground text-lg leading-relaxed text-pretty">Your public services are powered by secure, real-time clinical connections. When you track metrics on your mobile health feed or submit clinical queries, our back-office **Web Staff Workspace** instantly syncs your parameters so our medical directors have fully informed diagnostic context.</p>
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-card rounded-xl border border-border shadow-sm">
                <span className="text-3xl font-heading font-extrabold text-primary">100%</span>
                <p className="text-xs font-sans text-muted-foreground mt-1 font-semibold uppercase tracking-wider">HIPAA Compliant Cloud</p>
              </div>
              <div className="p-5 bg-card rounded-xl border border-border shadow-sm">
                <span className="text-3xl font-heading font-extrabold text-secondary">Real-Time</span>
                <p className="text-xs font-sans text-muted-foreground mt-1 font-semibold uppercase tracking-wider">Clinician Synchronization</p>
              </div>
            </div>
          </div>
          {/* Right Mockup Card (Replaced Pharmacy SKUs with Patient Vitals Mockup) */}
          <div className="lg:col-span-6">
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              <div className="bg-muted px-6 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-400"></span><span className="w-3 h-3 rounded-full bg-yellow-400"></span><span className="w-3 h-3 rounded-full bg-green-400"></span><span className="text-xs font-sans text-muted-foreground font-semibold ml-2">Secure EHR &amp; Vitals Sync</span></div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-sans font-bold uppercase tracking-wider">ACTIVE SYNC</span>
              </div>
              <div className="p-6 space-y-4">
                {/* Vitals Item 1 */}
                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center text-destructive"><Icon icon="lucide:heart" className="text-xl" /></div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">Resting Heart Rate</h4>
                      <p className="text-xs font-sans text-muted-foreground">Source: Smart Watch Sync</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-bold text-sm text-foreground">68 BPM</span>
                    <p className="text-[10px] font-sans text-emerald-600 font-semibold">Normal Range</p>
                  </div>
                </div>
                {/* Vitals Item 2 */}
                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-secondary"><Icon icon="lucide:activity" className="text-xl" /></div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">Daily Activity Metrics</h4>
                      <p className="text-xs font-sans text-muted-foreground">Steps, Calories, Distance</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-bold text-sm text-foreground">8,432 Steps</span>
                    <p className="text-[10px] font-sans text-primary">84% of Daily Goal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_var(--tw-gradient-stops))] from-primary via-primary to-secondary opacity-90 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6 items-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-heading font-extrabold tracking-tight">Need Custom Specialty Consultations?</h2>
          <p className="font-sans text-primary-foreground/90 max-w-xl text-pretty leading-relaxed">Our administrative receptionists are online and ready to route your requests to specialized cardiologists, dermatologists, or pediatricians.</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2"><button className="px-8 py-3.5 rounded-xl bg-card text-card-foreground font-sans font-bold shadow-md hover:bg-muted transition-all" data-uxm-link="Web Public Contact &amp; Support" onClick={() => onNavigate('web-contact')}>Contact Clinic Support</button><button className="px-8 py-3.5 rounded-xl border border-primary-foreground/30 font-sans font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-all" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Access Patient Portal</button></div>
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
