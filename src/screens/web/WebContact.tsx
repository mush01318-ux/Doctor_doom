// Converted faithfully from the supplied sample UI (5-ecd9a080.html — Web Public Contact & Support).
// Content, branding and classes preserved exactly; controls wired locally (demo state, no backend).
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { Icon } from '@iconify/react';
import { LanguageToggle } from '../../components/WebExtras';

export default function WebContact({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [fields, setFields] = useState<Record<string, string>>({ firstName: "", lastName: "", email: "", subject: "", message: "" });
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
          <nav className="hidden lg:flex items-center gap-8"><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Home" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-home'))(); }}>Home</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Services" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-services'))(); }}>Services</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Medical Team" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-team'))(); }}>Medical Team</a><a href="#" className="font-sans font-semibold text-muted-foreground hover:text-primary transition-colors" data-uxm-link="Web Public Pricing &amp; Insurance" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-pricing'))(); }}>Pricing &amp; Insurance</a><a href="#" className="font-sans font-bold text-primary transition-colors hover:text-primary/80" data-uxm-link="Web Public Contact &amp; Support" onClick={(e) => { e.preventDefault(); (() => onNavigate('web-contact'))(); }}>Contact &amp; Support</a></nav>
          {/* CTA Action Buttons */}
          <div className="flex items-center gap-4"><LanguageToggle toast={toast} /><button className="hidden md:inline-flex px-4 py-2.5 rounded-xl border border-border font-sans font-semibold text-sm text-foreground hover:bg-muted transition-all" data-uxm-link="Web Staff Reception Workspace" onClick={() => onNavigate('staff')}>Staff Portal</button><button className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-sans font-bold text-sm shadow-lg shadow-primary/10 hover:opacity-95 hover:shadow-xl transition-all flex items-center gap-2" data-uxm-link="Patient Mobile Login Options" onClick={() => onNavigate('app')}><Icon icon="lucide:user" className="text-lg" /> Patient Portal</button></div>
        </div>
      </header>
      {/* Contact Hero */}
      <section className="py-20 bg-gradient-to-b from-accent/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col gap-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground font-sans font-bold text-xs tracking-wider uppercase mx-auto border border-accent/20 shadow-sm"><Icon icon="lucide:phone" className="text-sm text-primary" /> Always Here to Help</div>
          <h1 className="text-4xl lg:text-6xl font-heading font-extrabold text-foreground tracking-tight leading-tight text-balance">Get in Touch with Our Team</h1>
          <p className="text-lg lg:text-xl font-sans text-foreground leading-relaxed text-pretty">Have questions about scheduling, insurance verification, or clinical operations? Send us a message and our administrative staff will assist you immediately.</p>
        </div>
      </section>
      {/* Contact Section Split */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-card rounded-2xl border border-border p-8 shadow-sm hover:shadow-md transition-all">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-6">Send Us a Direct Message</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); if (!fields.firstName.trim() || !fields.email.trim() || !fields.message.trim()) { toast('Please complete First Name, Email Address and Message'); return; } toast('Support request submitted — we will reply to ' + fields.email); setFields({ firstName: '', lastName: '', email: '', subject: '', message: '' }); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">First Name</label><input type="text" placeholder="Alex" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.firstName} onChange={setField('firstName')} /></div>
                <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Last Name</label><input type="text" placeholder="Carter" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.lastName} onChange={setField('lastName')} /></div>
              </div>
              <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Email Address</label><input type="email" placeholder="alex.carter@example.com" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.email} onChange={setField('email')} /></div>
              <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Subject</label><input type="text" placeholder="How can we help you?" className="w-full h-12 px-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary" value={fields.subject} onChange={setField('subject')} /></div>
              <div className="flex flex-col gap-2"><label className="text-xs font-sans font-bold text-foreground uppercase tracking-wider">Message</label><textarea rows={5} placeholder="Type your message or clinical query here..." className="w-full p-4 rounded-xl border border-input bg-card font-sans text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" value={fields.message} onChange={setField('message')}></textarea></div>
              <button type="button" className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-sans font-bold shadow-lg shadow-primary/10 hover:opacity-95 transition-all flex items-center justify-center gap-2" onClick={() => { if (!fields.firstName.trim() || !fields.email.trim() || !fields.message.trim()) { toast('Please complete First Name, Email Address and Message'); return; } toast('Support request submitted — we will reply to ' + fields.email); setFields({ firstName: '', lastName: '', email: '', subject: '', message: '' }); }}><Icon icon="lucide:send" className="text-lg" /> Submit Support Request</button>
            </form>
          </div>
          {/* Right Column: Contact Details & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Contact Info Card */}
            <div className="bg-card rounded-2xl border border-border p-8 shadow-sm flex flex-col gap-6 hover:shadow-md transition-all">
              <h3 className="text-xl font-heading font-bold text-foreground">Clinic Contact Details</h3>
              <div className="space-y-5 font-sans text-sm text-muted-foreground">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0 mt-0.5"><Icon icon="lucide:map-pin" className="text-lg" /></div>
                  <div>
                    <strong className="text-foreground text-base block">Main Clinic Address</strong>
                    <p className="mt-1 leading-relaxed">100 Medical Plaza, Suite 400<br />San Francisco, CA 94102</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0 mt-0.5"><Icon icon="lucide:phone" className="text-lg" /></div>
                  <div>
                    <strong className="text-foreground text-base block">General Enquiries</strong>
                    <p className="mt-1 leading-relaxed">+1 (555) 019-2834</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-primary shrink-0 mt-0.5"><Icon icon="lucide:clock" className="text-lg" /></div>
                  <div>
                    <strong className="text-foreground text-base block">Operating Hours</strong>
                    <p className="mt-1 leading-relaxed">Monday - Saturday: 8:00 AM - 8:00 PM<br />Sunday: Closed (Virtual Urgent Care Only)</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Emergency Alert */}
            <div className="bg-rose-50 border border-destructive/20 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive shrink-0"><Icon icon="lucide:circle-alert" className="text-xl" /></div>
              <div className="text-left">
                <h4 className="font-heading font-bold text-destructive-text text-sm">Immediate Medical Emergency?</h4>
                <p className="font-sans text-xs text-muted-foreground mt-1 leading-relaxed">CareFlow public portals and messages are not monitored for life-threatening emergencies. If you are experiencing a medical emergency, please call <strong className="text-destructive-text">911</strong> immediately.</p>
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="bg-muted rounded-2xl border border-border overflow-hidden h-48 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-200 opacity-50 flex flex-col gap-1 items-center justify-center"><Icon icon="lucide:map-pin" className="text-primary text-3xl animate-bounce" /><span className="text-xs font-sans text-muted-foreground font-bold uppercase tracking-wider">San Francisco Medical Center</span></div>
            </div>
          </div>
        </div>
      </section>
      {/* Real-time Backoffice Connection Alert */}
      <section className="py-12 bg-muted/40 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-card border border-border rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-secondary shrink-0 animate-pulse"><Icon icon="lucide:refresh-cw" className="text-2xl" /></div>
              <div>
                <h4 className="font-heading font-bold text-foreground text-base">Direct Clinical Triage Connection</h4>
                <p className="font-sans text-sm text-muted-foreground mt-0.5 max-w-xl text-pretty leading-relaxed">All queries submitted through this public contact form are instantly routed to our **Web Staff Patient Query Inbox** where receptionists triage and response times average under 15 minutes.</p>
              </div>
            </div>
            <button className="px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-sans font-bold text-sm shadow-md hover:opacity-95 transition-all shrink-0" data-uxm-link="Web Staff Patient Query Inbox" onClick={() => onNavigate('staff')}>View Reception Inbox Demo</button>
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
