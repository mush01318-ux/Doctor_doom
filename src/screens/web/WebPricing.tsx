// Converted faithfully from the supplied sample UI (4-6c6d7296.html — Web Public Pricing & Insurance).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { GetAppButtons, ScrollHint } from '../../components/WebExtras';
import WebHeader from '../../components/WebHeader';

export default function WebPricing({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ insurer: "star-health", memberId: "" });
  const setField = (k: string) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));
  return (
    <div className="web-page min-h-screen w-full bg-background flex flex-col relative">
      <WebHeader active="web-pricing" onNavigate={onNavigate} toast={toast} />
      {/* Pricing Hero */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20"><Icon icon="lucide:credit-card" className="text-sm text-primary" /> No Hidden Costs</div>
          <h1 className="web-h1 font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">Transparent Joint-Care Pricing</h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">Choose a joint-care membership that fits your treatment, or pay as you go for consultations and physiotherapy. We work with major Indian health insurers to reduce your out-of-pocket expenses.</p>
        </div>
              <ScrollHint />
      </section>
      {/* Pricing Cards Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-stretch">
            {/* Tier 1 */}
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-8 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-6">
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">Joint Check-Up</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Pay-as-you-go joint &amp; bone care</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-4xl sm:text-5xl font-heading font-extrabold text-foreground">₹0</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Best for an occasional joint pain review, a second opinion on surgery, or a one-off physiotherapy assessment.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> App &amp; Rehab Plan Access</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Pay-per-visit Teleconsultation (₹499/visit)</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Secure Reports &amp; Prescriptions</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-border font-sans font-bold text-foreground hover:bg-muted hover:border-muted-foreground/30 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Register Free Account</button>
            </div>
            {/* Tier 2 (Most Popular) */}
            <div className="bg-card rounded-2xl border-2 border-primary p-5 sm:p-8 shadow-md relative flex flex-col gap-6 hover:shadow-xl hover:translate-y-[-4px] transition-all">
              <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-sans font-extrabold rounded-full uppercase tracking-wider shadow-md">Most Popular</span>
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">CareFlow JointCare Plus</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Rheumatology &amp; orthopaedics membership</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-4xl sm:text-5xl font-heading font-extrabold text-foreground">₹499</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Our most chosen plan for arthritis and joint care. Includes unlimited virtual follow-ups, priority appointments and a guided physiotherapy programme.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /><strong className="text-foreground">Unlimited</strong> Virtual Follow-Ups</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Priority Same-Day Appointments</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Guided Physio &amp; Rehab Programme</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Joint Pain &amp; Mobility Tracking</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-lg shadow-primary/20 hover:opacity-95 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Join JointCare Plus</button>
            </div>
            {/* Tier 3 */}
            <div className="bg-card rounded-2xl border border-border p-5 sm:p-8 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-6">
              <div>
                <h3 className="font-heading font-bold text-xl text-foreground">CareFlow Mobility Family</h3>
                <p className="text-sm font-sans text-muted-foreground mt-1">Joint &amp; bone care for the whole family</p>
                <div className="mt-4 flex items-baseline gap-1"><span className="text-4xl sm:text-5xl font-heading font-extrabold text-foreground">₹999</span><span className="text-sm font-sans text-muted-foreground">/ month</span></div>
              </div>
              <p className="text-xs font-sans text-muted-foreground leading-relaxed text-pretty">Joint, bone and spine care for up to 4 family members, with annual joint and bone health reviews and priority physiotherapy.</p>
              <ul className="space-y-4 font-sans text-sm text-muted-foreground border-t border-border/60 pt-6">
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Everything in JointCare Plus for 4 members</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Annual Joint &amp; Bone Health Reviews</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> 4x Physiotherapy Assessments</li>
                <li className="flex items-center gap-3"><Icon icon="lucide:check" className="text-primary text-lg" /> Priority Specialist Referrals</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-border font-sans font-bold text-foreground hover:bg-muted hover:border-muted-foreground/30 transition-all mt-auto" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Enroll Your Family</button>
            </div>
          </div>
        </div>
      </section>
      {/* Interactive Insurance Checker Section */}
      <section className="py-12 sm:py-20 bg-muted/30 border-y border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-card rounded-3xl border border-border shadow-2xl p-5 sm:p-8 lg:p-12 relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-4 mb-10">
              <h2 className="text-3xl font-heading font-extrabold text-foreground">Insurance Coverage Checker</h2>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">We accept a wide range of Indian health insurers. Select your insurer below to verify coverage for consultations, joint replacement surgery and physiotherapy.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Select Insurance Provider</label>
                <div className="relative">
                  <select className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-primary" value={fields.insurer} onChange={setField('insurer')}><option value="star-health">Star Health (Recommended)</option><option value="hdfc-ergo">HDFC ERGO</option><option value="icici-lombard">ICICI Lombard</option><option value="niva-bupa">Niva Bupa</option><option value="care-health">Care Health Insurance</option></select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-muted-foreground"><Icon icon="lucide:funnel" className="text-base" /></div>
                </div>
              </div>
              <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Patient ID / Policy Number</label><input type="text" placeholder="e.g. POL-8924102" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.memberId} onChange={setField('memberId')} /></div>
            </div>
            <div className="mt-8 flex justify-center"><button className="px-8 py-3.5 rounded-xl bg-secondary text-secondary-foreground font-sans font-bold shadow-lg hover:opacity-95 transition-all flex items-center gap-2" onClick={() => { if (!fields.memberId.trim()) { toast('Enter your Member ID to verify coverage'); return; } toast('Coverage verified for ' + fields.memberId + ' (' + fields.insurer + ') — demo'); }}><Icon icon="lucide:shield" className="text-lg" /> Verify My Coverage</button></div>
            {/* Accepted Badges */}
            <div className="mt-10 pt-8 border-t border-border/60 text-center">
              <p className="text-xs font-sans text-muted-foreground font-bold uppercase tracking-wider mb-5">Proudly Partnering With</p>
              <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12 opacity-60"><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">Star Health</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">HDFC ERGO</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">ICICI Lombard</span><span className="font-heading font-extrabold text-lg text-foreground tracking-tight">Niva Bupa</span></div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-12 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="web-h2-sm font-heading font-extrabold text-foreground text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {/* FAQ 1 */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">Can I use CareFlow if my insurance isn't listed?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Yes! You can start with a Joint Check-Up or join a joint-care membership. We will provide proper bills and treatment summaries you can submit to your insurer for reimbursement.</p>
            </div>
            {/* FAQ 2 (Replaced Prescription with Data Protection) */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">How does CareFlow protect my health data?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Data security is our highest priority. Your records, X-ray and lab reports, prescriptions and rehab plans are encrypted in transit and at rest, and access is limited to your treating team.</p>
            </div>
            {/* FAQ 3 */}
            <div className="p-6 bg-card rounded-2xl border border-border shadow-sm">
              <h4 className="font-heading font-bold text-foreground text-base mb-2">Are there any hidden fees or cancellation penalties?</h4>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">Absolutely not. Our joint-care memberships are billed month-to-month and can be cancelled at any time with no penalties. Surgery and physiotherapy packages are always quoted upfront.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-foreground text-muted border-t border-border mt-auto py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md"><Icon icon="lucide:activity" className="text-primary-foreground text-xl" /></div>
              <span className="font-heading font-bold text-xl text-white">CareFlow</span>
            </div>
            <p className="text-sm font-sans text-muted-foreground text-pretty leading-relaxed">CareFlow Rheumatology &amp; Orthopaedics Centre — specialist care for joints, bones, spine and movement.</p>
            <GetAppButtons dark />
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">Website</h4>
            <ul className="space-y-3 text-sm font-sans text-muted-foreground">
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>Home</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Services</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Medical Team</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>Pricing &amp; Insurance</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">App &amp; Portals</h4>
            <ul className="space-y-3 text-sm font-sans text-muted-foreground">
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Patient Mobile Login Options" onClick={(e) => { e.preventDefault(); (() => onNavigate('app'))(); }}>Get the App</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Staff Reception Workspace" onClick={(e) => { e.preventDefault(); (() => onNavigate('staff'))(); }}>Clinical Staff Dashboard</a></li>
              <li><a href="#" className="hover:text-primary hover:underline transition-colors" data-uxm-link="Web Admin KPI Dashboard" onClick={(e) => { e.preventDefault(); (() => onNavigate('admin'))(); }}>Admin KPI Console</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-5 text-sm uppercase tracking-wider">Contact &amp; Emergency</h4>
            <p className="text-sm font-sans text-muted-foreground mb-3 leading-relaxed">CareFlow Rheumatology &amp; Orthopaedics Centre, MG Road<br />Bengaluru, Karnataka 560001</p>
            <p className="text-sm font-sans text-muted-foreground font-bold text-white">Emergency Hotline: 108</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-muted/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2025 CareFlow Inc. All rights reserved.</p>
          <p className="text-center sm:text-right text-pretty">Disclaimer: CareFlow does not provide direct medical advice online. In an emergency, call 108 or consult a licensed doctor in person.</p>
        </div>
      </footer>
    </div>
  );
}
