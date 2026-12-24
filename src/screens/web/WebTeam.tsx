// Converted faithfully from the supplied sample UI (6-47f7518c.html — Web Public Medical Team).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { Icon } from '@iconify/react';
import { GetAppButtons, ScrollHint } from '../../components/WebExtras';
import WebHeader from '../../components/WebHeader';
import InitialsAvatar from '../../components/InitialsAvatar';

export default function WebTeam({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  return (
    <div className="web-page min-h-screen w-full bg-background flex flex-col relative">
      <WebHeader active="web-team" onNavigate={onNavigate} toast={toast} />

      {/* Medical Team Hero */}
      <section className="py-12 sm:py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20 shadow-sm">
            <Icon icon="lucide:award" className="text-sm text-primary" />
            Rheumatology &amp; Orthopaedics Specialists
          </div>
          <h1 className="web-h1 font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">
            Meet Our Joint &amp; Bone Specialists
          </h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">
            Rheumatologists, orthopaedic surgeons, sports and spine specialists and physiotherapists — one team looking after your joints, bones and movement.
          </p>
        </div>
              <ScrollHint />
      </section>

      {/* Group Showcase Image */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-border shadow-2xl relative aspect-[4/3] sm:aspect-[21/9] group">
            <img src="https://uxmagic.blob.core.windows.net/public/agent-images/web-team-1797773859730-0q8xyainuj5f.png" alt="CareFlow rheumatology and orthopaedics team" className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.01]" width="1536" height="1024" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent flex items-end p-5 sm:p-8 lg:p-12">
              <div className="text-left text-white max-w-xl flex flex-col gap-2">
                <h2 className="text-2xl lg:text-3xl font-heading font-extrabold text-white text-muted-foreground">Restoring Movement, Together</h2>
                <p className="text-sm text-slate-200 font-sans leading-relaxed text-pretty text-muted-foreground">
                  Every specialist at CareFlow is thoroughly vetted and experienced in arthritis, joint replacement, sports injury, spine care and rehabilitation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Individual Doctor Profiles */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
            <h2 className="web-h2-sm font-heading font-extrabold text-foreground tracking-tight">Our Specialist Team</h2>
            <p className="text-muted-foreground font-sans text-base">Available for in-person and virtual consultations, booked through the app or this website.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {/* Doctor Card 1 */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <InitialsAvatar name="Dr. Sarah Jenkins" className="w-full h-full" textClassName="text-6xl" />
                <span className="absolute top-3 right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-sans font-bold rounded-lg shadow-md">Head of Rheumatology</span>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Dr. Sarah Jenkins, MD</h3>
                  <p className="text-xs font-sans text-primary font-bold uppercase tracking-wider">Rheumatology &amp; Autoimmune Disease</p>
                </div>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed text-pretty">
                  Over 15 years treating rheumatoid arthritis, lupus and gout. Leads our DMARD and biologic therapy programme.
                </p>
                <div className="border-t border-border/60 pt-4 mt-auto flex items-center justify-between">
                  <span className="text-xs font-sans text-muted-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:clock" className="text-sm text-primary" />
                    Mon - Thu
                  </span>
                  <button className="text-xs font-sans font-bold text-primary hover:underline flex items-center gap-1" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>
                    Schedule <Icon icon="lucide:arrow-right" className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            {/* Doctor Card 2 */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <InitialsAvatar name="Dr. Alexander Mercer" className="w-full h-full" textClassName="text-6xl" />
                <span className="absolute top-3 right-3 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-sans font-bold rounded-lg shadow-md">Head of Orthopaedics</span>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Dr. Alexander Mercer, MD</h3>
                  <p className="text-xs font-sans text-secondary font-bold uppercase tracking-wider">Orthopaedics &amp; Joint Replacement</p>
                </div>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed text-pretty">
                  Specialist in knee and hip replacement, fracture care and complex joint reconstruction.
                </p>
                <div className="border-t border-border/60 pt-4 mt-auto flex items-center justify-between">
                  <span className="text-xs font-sans text-muted-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:clock" className="text-sm text-secondary" />
                    Mon - Fri
                  </span>
                  <button className="text-xs font-sans font-bold text-primary hover:underline flex items-center gap-1" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>
                    Schedule <Icon icon="lucide:arrow-right" className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            {/* Doctor Card 3 */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <InitialsAvatar name="Dr. Michael Chen" className="w-full h-full" textClassName="text-6xl" />
                <span className="absolute top-3 right-3 px-3 py-1 bg-tertiary text-tertiary-foreground text-xs font-sans font-bold rounded-lg shadow-md">Sports &amp; Spine Lead</span>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Dr. Michael Chen, MD</h3>
                  <p className="text-xs font-sans text-tertiary font-bold uppercase tracking-wider">Sports Injury &amp; Spine Care</p>
                </div>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed text-pretty">
                  Treats ACL and ligament injuries, slipped discs and chronic back and neck pain.
                </p>
                <div className="border-t border-border/60 pt-4 mt-auto flex items-center justify-between">
                  <span className="text-xs font-sans text-muted-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:clock" className="text-sm text-tertiary" />
                    Tue - Sat
                  </span>
                  <button className="text-xs font-sans font-bold text-primary hover:underline flex items-center gap-1" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>
                    Schedule <Icon icon="lucide:arrow-right" className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            {/* Doctor Card 4 */}
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden hover:shadow-xl hover:translate-y-[-4px] transition-all flex flex-col">
              <div className="aspect-square overflow-hidden bg-muted relative">
                <InitialsAvatar name="Dr. Emily Ross" className="w-full h-full" textClassName="text-6xl" />
                <span className="absolute top-3 right-3 px-3 py-1 bg-purple-600 text-white text-xs font-sans font-bold rounded-lg shadow-md">Head of Physiotherapy</span>
              </div>
              <div className="p-6 flex-1 flex flex-col gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">Dr. Emily Ross, PhD</h3>
                  <p className="text-xs font-sans text-purple-600 font-bold uppercase tracking-wider font-heading">Physiotherapy &amp; Rehabilitation</p>
                </div>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed text-pretty">
                  Expert in post-surgery rehabilitation, strength training and return-to-sport programmes.
                </p>
                <div className="border-t border-border/60 pt-4 mt-auto flex items-center justify-between">
                  <span className="text-xs font-sans text-muted-foreground flex items-center gap-1.5">
                    <Icon icon="lucide:clock" className="text-sm text-purple-600" />
                    Wed - Sat
                  </span>
                  <button className="text-xs font-sans font-bold text-primary hover:underline flex items-center gap-1" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>
                    Schedule <Icon icon="lucide:arrow-right" className="text-xs" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20 bg-muted/40 border-t border-border text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-6 items-center">
          <h2 className="web-h2-sm font-heading font-extrabold text-foreground tracking-tight">Want to Consult a Joint or Bone Specialist?</h2>
          <p className="font-sans text-muted-foreground max-w-xl text-pretty leading-relaxed text-base">
            Tell us about your joint pain, stiffness, injury or back problem. Submit a query via our contact form, book an appointment on this website, or get the app to schedule a secure video consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button className="px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-lg shadow-primary/15 hover:opacity-95 transition-all" data-uxm-link="Web Public Contact &amp; Support" onClick={() => onNavigate('web-contact')}>
              Request Referral
            </button>
            <button className="px-8 py-3.5 rounded-xl border border-border bg-card font-sans font-bold text-foreground hover:bg-muted transition-all" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}>
              Log In as Patient
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-muted border-t border-border mt-auto py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-md">
                <Icon icon="lucide:activity" className="text-primary-foreground text-xl" />
              </div>
              <span className="font-heading font-bold text-xl text-white">CareFlow</span>
            </div>
            <p className="text-sm font-sans text-muted-foreground text-pretty leading-relaxed">
              CareFlow Rheumatology &amp; Orthopaedics Centre — specialist care for joints, bones, spine and movement.
            </p>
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
