// Converted faithfully from the supplied sample UI (4-6c6d7296.html — Web Public Pricing & Insurance).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { LanguageToggle } from '../../components/WebExtras';

export default function WebPricing({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ insurer: "blue-shield", memberId: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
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
          <nav className="hidden lg:flex items-center gap-8"><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>Home</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Services</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Medical Team</a><a href="#" className="font-sans font-bold text-primary transition-colors hover:text-primary/80" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>Pricing &amp; Insurance</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Contact &amp; Support" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-contact'))(); }}>Contact &amp; Support</a></nav>
          {/* CTA Action Buttons */}
          <div className="flex items-center gap-4"><LanguageToggle toast={toast} /><button className="hidden md:inline-flex px-4 py-2.5 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all" data-uxm-link="Web Staff Reception Workspace" onClick={() => onNavigate('staff')}>Staff Portal</button><button className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/10 hover:opacity-95 hover:shadow-xl transition-all flex items-center gap-2" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}><Icon icon="lucide:user" className="text-lg" /> Patient Portal</button></div>
        </div>
      </header>
      {/* Pricing Hero */}
      <section className="py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20"><Icon icon="lucide:credit-card" className="text-sm text-primary" /> No Hidden Costs</div>
          <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">Transparent Clinical Pricing</h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">Choose a direct primary care membership that fits your lifestyle, or pay-as-you-go for individual clinical services. We partner with major insurance carriers to minimize your out-of-pocket expenses.</p>
        </div>
      </section>
      {/* Pricing Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Tier 1 */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-6">
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">Pay-As-You-Go</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Basic digital-only access</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-5xl font-heading font-extrabold text-foreground">$0</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Best for patients with existing comprehensive insurance who only need seasonal checkups or occasional clinical consultations.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Portal &amp; Health Feed Access</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Pay-per-visit Telehealth ($75/visit)</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Secure Digital Health Records</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-border font-sans font-bold text-foreground hover:bg-muted hover:border-muted-foreground/30 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Register Free Account</button>
            </div>
            {/* Tier 2 (Most Popular) */}
            <div className="bg-card rounded-2xl border-2 border-primary p-8 shadow-md relative flex flex-col gap-6 hover:shadow-xl hover:translate-y-[-4px] transition-all">
              <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-sans font-extrabold rounded-full uppercase tracking-wider shadow-md">Most Popular</span>
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">CareFlow Premium</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Direct primary care membership</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-5xl font-heading font-extrabold text-foreground">$49</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Our gold standard plan. Includes unlimited virtual urgent care, priority appointments, and enhanced wellness telemetry monitoring.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /><strong className="text-foreground">Unlimited</strong> Virtual Urgent Care</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Priority Same-Day Appointments</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Advanced Personal Telemetry Analysis</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Wearable &amp; Telemetry Integration</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-lg shadow-primary/20 hover:opacity-95 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Join Premium Plan</button>
            </div>
            {/* Tier 3 */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-6">
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">CareFlow Family</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Complete family wellness coverage</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-5xl font-heading font-extrabold text-foreground">$119</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Comprehensive clinical care for up to 4 family members, with dedicated pediatric specialists and annual in-person physicals.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Everything in Premium for 4 members</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Dedicated Pediatric Care Team</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> 4x Annual Biometric Screenings</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Priority Specialist Referrals</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-border font-sans font-bold text-foreground hover:bg-muted hover:border-muted-foreground/30 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Enroll Your Family</button>
            </div>
          </div>
        </div>
      </section>
      {/* Interactive Insurance Checker Section */}
      <section className="py-20 bg-muted/30 border-y border-border">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-card rounded-3xl border border-border shadow-2xl p-8 lg:p-12 relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-4 mb-10">
              <h2 className="text-3xl font-heading font-extrabold text-foreground">Insurance Coverage Checker</h2>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">We accept a wide range of insurance providers. Select your carrier below to verify your clinical coverage instantly.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Select Insurance Provider</label>
                <div className="relative">
                  <select className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-primary" value={fields.insurer} onChange={setField('insurer')}><option value="blue-shield">Blue Shield Premium (Recommended)</option><option value="aetna">Aetna Direct Choice</option><option value="cigna">Cigna Global Health</option><option value="united">UnitedHealthcare</option><option value="medicare">Medicare Advantage</option></select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:funnel" className="text-base" /></div>
                </div>
              </div>
              <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Patient ID / Policy Number</label><input type="text" placeholder="e.g. BSP-8924102" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.memberId} onChange={setField('memberId')} /></div>
            </div>
            <div className="mt-8 flex justify-center"><button className="px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-sans font-bold shadow-lg hover:opacity-95 transition-all flex items-center gap-2" onClick={() => { if (!fields.memberId.trim()) { toast('Enter your Member ID to verify coverage'); return; } toast('Coverage verified for ' + fields.memberId + ' (' + fields.insurer + ') — demo'); }}><Icon icon="lucide:shield" className="text-lg" /> Verify My Coverage</button></div>
            {/* Accepted Badges */}
            <div className="mt-10 pt-8 border-t border-border/60 text-center">
              <p className="text-xs font-sans text-muted-foreground font-bold uppercase tracking-wider mb-5">Proudly Partnering With</p>
              <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12 opacity-60"><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">Blue Shield</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">Aetna</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">Cigna</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">UnitedHealth</span></div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-4xl font-heading font-extrabold text-foreground text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">Can I use CareFlow if my insurance isn't listed?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Yes! You can register as a Pay-As-You-Go patient or join our direct primary care memberships. We will provide you with structured superbills to submit to your insurance for out-of-network reimbursement.</p>
            </div>
            {/* FAQ 2 (Replaced Prescription with Data Protection) */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">How does CareFlow protect my health data?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Data security is our highest priority. All patient records, messaging histories, and telemetry feeds are fully encrypted in transit and at rest. Our systems are fully certified HIPAA-compliant to guarantee your absolute privacy.</p>
            </div>
            {/* FAQ 3 */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">Are there any hidden fees or cancellation penalties?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Absolutely not. Our direct primary care memberships are billed month-to-month and can be canceled at any time with no penalties.</p>
            </div>
          </div>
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
