// Converted faithfully from the supplied sample UI (2-751c4bc5.html — Web Public Services).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { Icon } from '@iconify/react';
import { GetAppButtons, ScrollHint } from '../../components/WebExtras';
import WebHeader from '../../components/WebHeader';

export default function WebServices({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  return (
    <div className="web-page min-h-screen w-full bg-background flex flex-col relative">
      <WebHeader active="web-services" onNavigate={onNavigate} toast={toast} />
      {/* Services Hero */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20"><Icon icon="lucide:shield" className="text-sm text-primary" /> Joint, Bone &amp; Spine Care</div>
          <h1 className="web-h1 font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">Rheumatology &amp; Orthopaedics Services</h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">From arthritis and autoimmune disease to joint replacement, sports injuries, spine care and physiotherapy — one specialist centre for everything that helps you move.</p>
        </div>
              <ScrollHint />
      </section>
      {/* Services Grid */}
      <section className="py-10 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {/* Service Card 1 */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-primary shadow-sm"><Icon icon="lucide:smartphone" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Rheumatology &amp; Arthritis Care</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Diagnosis and long-term management of rheumatoid arthritis, lupus, gout, ankylosing spondylitis and other autoimmune joint diseases.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-primary text-sm" /> Rheumatoid arthritis, lupus &amp; gout</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-primary text-sm" /> DMARD &amp; biologic therapy guidance</li>
              </ul>
            </div>
            {/* Service Card 2 */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-secondary shadow-sm"><Icon icon="lucide:user" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Orthopaedics &amp; Bone Health</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Care for fractures, osteoporosis, deformities and chronic bone and joint pain — with honest advice on when surgery helps and when it does not.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-secondary text-sm" /> Fracture &amp; osteoporosis care</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-secondary text-sm" /> Bone-density &amp; vitamin D guidance</li>
              </ul>
            </div>
            {/* Service Card 3 */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-tertiary shadow-sm"><Icon icon="lucide:message-circle" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Joint Replacement Surgery</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Knee, hip and shoulder replacement for worn-out, painful joints, with careful assessment, modern implants and structured recovery.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-tertiary text-sm" /> Knee, hip &amp; shoulder replacement</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-tertiary text-sm" /> Pre-surgery assessment &amp; planning</li>
              </ul>
            </div>
            {/* Service Card 4 (Replaced Pharmacy with Diagnostic Labs) */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shadow-sm"><Icon icon="lucide:file-text" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Sports Injury &amp; Arthroscopy</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Treatment for ligament, meniscus, tendon and cartilage injuries, including arthroscopic (keyhole) surgery when needed.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-purple-600 text-sm" /> ACL, meniscus &amp; ligament injuries</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-purple-600 text-sm" /> Return-to-sport rehab plans</li>
              </ul>
            </div>
            {/* Service Card 5 */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-sm"><Icon icon="lucide:activity" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Spine Care</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Care for neck and back pain, slipped discs, sciatica and spondylosis — starting with medicines, physio and posture correction.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-amber-600 text-sm" /> Slipped disc &amp; sciatica care</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-amber-600 text-sm" /> Posture &amp; ergonomics guidance</li>
              </ul>
            </div>
            {/* Service Card 6 */}
            <div className="p-5 sm:p-8 rounded-2xl border border-border bg-card shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col gap-5">
              <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-destructive shadow-sm"><Icon icon="lucide:shield" className="text-2xl" /></div>
              <h3 className="text-xl font-heading font-bold text-foreground">Physiotherapy &amp; Rehabilitation</h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed text-pretty">Post-surgery rehabilitation, guided strengthening and mobility training that gets you walking, climbing and playing again.</p>
              <ul className="space-y-2 mt-2 text-xs font-sans text-muted-foreground">
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-destructive text-sm" /> Post-surgery rehabilitation</li>
                <li className="flex items-center gap-2"><Icon icon="lucide:check" className="text-destructive text-sm" /> Strength, balance &amp; mobility training</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Joint Health Record Section */}
      <section className="py-12 sm:py-20 lg:py-24 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h2 className="web-h2-sm font-heading font-extrabold text-foreground leading-tight text-balance">Your Joint Health Record, In One Place</h2>
            <p className="font-sans text-muted-foreground text-lg leading-relaxed text-pretty">Your X-rays, lab reports, prescriptions and physio plan stay together in the CareFlow app. When you log pain scores or rehab exercises, our rheumatologists, surgeons and physiotherapists see the same record and can adjust your treatment.</p>
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-card rounded-xl border border-border shadow-sm">
                <span className="text-3xl font-heading font-extrabold text-primary">100%</span>
                <p className="text-xs font-sans text-muted-foreground mt-1 font-semibold uppercase tracking-wider">Secure Digital Records</p>
              </div>
              <div className="p-5 bg-card rounded-xl border border-border shadow-sm">
                <span className="text-3xl font-heading font-extrabold text-secondary">Same-Day</span>
                <p className="text-xs font-sans text-muted-foreground mt-1 font-semibold uppercase tracking-wider">Appointment Availability</p>
              </div>
            </div>
          </div>
          {/* Right Mockup Card: Mobility Progress */}
          <div className="lg:col-span-6">
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              <div className="bg-muted px-6 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-400"></span><span className="w-3 h-3 rounded-full bg-yellow-400"></span><span className="w-3 h-3 rounded-full bg-green-400"></span><span className="text-xs font-sans text-muted-foreground font-semibold ml-2">Joint &amp; Mobility Progress</span></div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-sans font-bold uppercase tracking-wider">ON TRACK</span>
              </div>
              <div className="p-6 space-y-4">
                {/* Mobility Item 1 */}
                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center text-destructive"><Icon icon="lucide:heart" className="text-xl" /></div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">Knee Pain Score</h4>
                      <p className="text-xs font-sans text-muted-foreground">Reported by you in the app</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-bold text-sm text-foreground">3 / 10</span>
                    <p className="text-[10px] font-sans text-emerald-600 font-semibold">Improving</p>
                  </div>
                </div>
                {/* Mobility Item 2 */}
                <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-secondary"><Icon icon="lucide:activity" className="text-xl" /></div>
                    <div>
                      <h4 className="font-heading font-bold text-sm text-foreground">Rehab Exercise Streak</h4>
                      <p className="text-xs font-sans text-muted-foreground">Physio sessions this week</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-bold text-sm text-foreground">5 Sessions</span>
                    <p className="text-[10px] font-sans text-primary">On track with rehab plan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="py-10 sm:py-16 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,_var(--tw-gradient-stops))] from-primary via-primary to-secondary opacity-90 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-6 items-center relative z-10">
          <h2 className="web-h2-sm font-heading font-extrabold tracking-tight">Not Sure Which Specialist You Need?</h2>
          <p className="font-sans text-primary-foreground/90 max-w-xl text-pretty leading-relaxed">Tell us where it hurts and our team will route you to a rheumatologist, orthopaedic surgeon, spine specialist or physiotherapist.</p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2"><button className="px-8 py-3.5 rounded-xl bg-card text-card-foreground font-sans font-bold shadow-md hover:bg-muted transition-all" data-uxm-link="Web Public Contact &amp; Support" onClick={() => onNavigate('web-contact')}>Contact Clinic Support</button><button className="px-8 py-3.5 rounded-xl border border-primary-foreground/30 font-sans font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-all" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>Get the App</button></div>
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
