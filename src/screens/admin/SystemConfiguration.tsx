// System Configuration — Admin (full) and Staff (limited) portals.
// Local/demo state only; real values come from backend app_settings
// (owner-only writes, audited) once the alp backend is wired.
import { useState } from 'react';
import { Icon } from '@iconify/react';
import { AdminNav, StaffNav } from './PortalNav';
import { isHelpAgentEnabled, setHelpAgentEnabled } from '../../config/features';

type Props = { onNavigate: (s: string) => void; toast: (m: string) => void; portal?: 'admin' | 'staff' };

function Toggle({ on, onClick, disabled }: { on: boolean; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={on} disabled={disabled} onClick={onClick}
      className={`w-11 h-6 rounded-full relative transition-all shrink-0 ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'} ${on ? 'bg-primary' : 'bg-muted border border-border'}`}>
      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
}

function Row({ icon, title, sub, children }: { icon: string; title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3.5 border-b border-border/60 last:border-0">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0"><Icon icon={icon} className="text-base" /></span>
        <div className="min-w-0">
          <p className="text-xs font-bold text-foreground">{title}</p>
          <p className="text-[11px] text-muted-foreground">{sub}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-card rounded-xl border border-border shadow-sm p-4 sm:p-5">
      <h3 className="font-heading font-bold text-sm text-foreground mb-1">{title}</h3>
      {children}
    </section>
  );
}

export default function SystemConfiguration({ onNavigate, toast, portal = 'admin' }: Props) {
  const isAdmin = portal === 'admin';
  const [t, setT] = useState<Record<string, boolean>>({
    pharmacy: true, checkoutFreeze: false, cod: true,
    whatsappOtp: true, whatsappOrderConfirmation: true, reminders: true, orderUpdates: true,
    queueAlerts: true, fulfillmentAlerts: true, inboxAlerts: true, autoPrintLabels: false,
    helpAgent: isHelpAgentEnabled(),
  });
  const flip = (k: string, label: string) => () => {
    setT(s => ({ ...s, [k]: !s[k] }));
    toast(`${label} ${t[k] ? 'disabled' : 'enabled'} (demo — saved locally)`);
  };
  const adminOnly = () => toast('Admin only — system configuration is managed by the clinic administrator');
  const [fields, setFields] = useState({ clinicName: 'CareFlow Rheumatology & Orthopaedics Centre', slotMinutes: '15', paymentHold: '15', reservationGradeA: '5', reservationOther: '10' });
  const setF = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setFields(f => ({ ...f, [k]: e.target.value }));
  const inputCls = 'w-20 sm:w-24 px-2.5 py-2 min-h-10 bg-muted border border-border rounded-lg text-xs font-semibold text-foreground text-right';
  const accent = isAdmin ? 'bg-primary' : 'bg-secondary';
  const accentFg = isAdmin ? 'text-primary-foreground' : 'text-secondary-foreground';

  return (
    <div className="min-h-screen md:h-screen w-full bg-background flex flex-col md:flex-row relative text-foreground font-sans md:overflow-hidden">
      <aside className="w-full md:w-56 lg:w-64 bg-card border-b md:border-b-0 md:border-r border-border flex flex-col justify-between md:shrink-0">
        <div>
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg ${accent} flex items-center justify-center ${accentFg}`}><Icon icon="lucide:activity" className="text-xl" /></div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">{isAdmin ? 'CareFlow Pro' : 'CareFlow Staff'}</h2>
              <p className="text-[10px] text-muted-foreground">{isAdmin ? 'Clinic Admin Portal' : 'Staff Portal'}</p>
            </div>
          </div>
          {isAdmin
            ? <AdminNav active="admin-config" onNavigate={onNavigate} toast={toast} />
            : <StaffNav active="staff-config" onNavigate={onNavigate} toast={toast} />}
        </div>
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="hidden md:flex items-center gap-3 mb-3">
            <div className={`w-9 h-9 rounded-full ${isAdmin ? 'bg-primary/10 border-primary/20' : 'bg-secondary/10 border-secondary/20'} border flex items-center justify-center font-bold text-xs`}>{isAdmin ? 'DC' : 'SJ'}</div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">{isAdmin ? 'Dr. Carter' : 'Sarah Jenkins'}</h4>
              <p className="text-[10px] text-muted-foreground truncate">{isAdmin ? 'Super Administrator' : 'Lead Receptionist'}</p>
            </div>
          </div>
          <button className="w-full py-2 min-h-10 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer" onClick={() => onNavigate(isAdmin ? 'admin-logout' : 'staff-logout')}><Icon icon="lucide:log-out" className="text-sm" /><span>Logout Session</span></button>
        </div>
      </aside>
      <main className="flex-1 min-w-0 w-full min-h-0 bg-background flex flex-col md:overflow-y-auto">
        <header className="bg-card border-b border-border px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">System Configuration</h1>
            <p className="text-xs text-muted-foreground">{isAdmin
              ? 'Clinic settings, pharmacy switches, scheduling and notifications. Pay at clinic / COD only.'
              : 'Your workspace preferences. Clinic-wide settings are managed by the administrator.'}</p>
          </div>
          <button className={`px-3.5 py-2 min-h-10 ${accent} ${accentFg} text-xs font-semibold rounded-lg hover:opacity-90 flex items-center gap-2 transition-all shadow-sm cursor-pointer`}
            onClick={() => toast('Configuration saved (demo — local state only)')}><Icon icon="lucide:check" className="text-sm" /><span>Save Changes</span></button>
        </header>
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-3xl">
          {isAdmin ? (<>
            <Card title="Clinic Settings">
              <Row icon="lucide:building" title="Clinic Name" sub="Shown on the public website and patient app">
                <input aria-label="Clinic name" className={`${inputCls} w-36 sm:w-44 text-left`} value={fields.clinicName} onChange={setF('clinicName')} />
              </Row>
              <Row icon="lucide:clock" title="Appointment Slot Length" sub="Minutes per consultation slot">
                <span className="flex items-center gap-1.5"><input aria-label="Slot length minutes" type="number" min="5" max="60" className={inputCls} value={fields.slotMinutes} onChange={setF('slotMinutes')} /><span className="text-[11px] text-muted-foreground">min</span></span>
              </Row>
              <Row icon="lucide:banknote" title="Consultation Payment" sub="Pay at clinic only — no online payment / payment gateway">
                <span className="text-[11px] font-bold text-primary">Pay at Clinic</span>
              </Row>
            </Card>
            <Card title="Pharmacy & Checkout Switches">
              <Row icon="lucide:pill" title="Pharmacy Enabled" sub="Master switch for medicine ordering">
                <Toggle on={t.pharmacy} onClick={flip('pharmacy', 'Pharmacy')} />
              </Row>
              <Row icon="lucide:snowflake" title="Checkout Freeze" sub="Pause new checkouts; clinic bookings continue">
                <Toggle on={t.checkoutFreeze} onClick={flip('checkoutFreeze', 'Checkout freeze')} />
              </Row>
              <Row icon="lucide:banknote" title="Cash on Delivery" sub="Allow COD for medicine orders">
                <Toggle on={t.cod} onClick={flip('cod', 'Cash on delivery')} />
              </Row>
              <Row icon="lucide:timer" title="Stock Reservation — Grade A" sub="Checkout hold for critical / prescription items">
                <span className="flex items-center gap-1.5"><input aria-label="Grade A reservation minutes" type="number" min="1" max="30" className={inputCls} value={fields.reservationGradeA} onChange={setF('reservationGradeA')} /><span className="text-[11px] text-muted-foreground">min</span></span>
              </Row>
              <Row icon="lucide:timer" title="Stock Reservation — Other Items" sub="Checkout hold for regular items">
                <span className="flex items-center gap-1.5"><input aria-label="Other reservation minutes" type="number" min="1" max="30" className={inputCls} value={fields.reservationOther} onChange={setF('reservationOther')} /><span className="text-[11px] text-muted-foreground">min</span></span>
              </Row>
            </Card>
            <Card title="Website Features">
              <Row icon="lucide:headset" title="Help agent (website)" sub="Floating 'Can I help you?' button on the public website">
                <Toggle on={t.helpAgent} onClick={() => { const next = !t.helpAgent; setT(s => ({ ...s, helpAgent: next })); setHelpAgentEnabled(next); toast(`Help agent (website) ${next ? 'enabled' : 'disabled'} (demo — localStorage; backend app_settings later)`); }} />
              </Row>
            </Card>
            <Card title="Notifications & Authentication">
              <Row icon="lucide:message-circle" title="WhatsApp OTP Login" sub="Only patient login channel — custom auth, WhatsApp OTP only">
                <Toggle on={t.whatsappOtp} onClick={flip('whatsappOtp', 'WhatsApp OTP')} />
              </Row>
              <Row icon="lucide:bell" title="Appointment Reminders" sub="App push notifications only — no WhatsApp/SMS">
                <Toggle on={t.reminders} onClick={flip('reminders', 'Appointment reminders')} />
              </Row>
              <Row icon="lucide:message-circle" title="WhatsApp Order Confirmation" sub="Order confirmation on WhatsApp — with OTP, the only WhatsApp notifications">
                <Toggle on={t.whatsappOrderConfirmation} onClick={flip('whatsappOrderConfirmation', 'WhatsApp order confirmation')} />
              </Row>
              <Row icon="lucide:package" title="Order Status Updates" sub="App push notifications only — no WhatsApp/SMS">
                <Toggle on={t.orderUpdates} onClick={flip('orderUpdates', 'Order updates')} />
              </Row>
              <p className="text-[11px] text-muted-foreground pt-2">All other notifications (reminders, order status, alerts) are app push only.</p>
            </Card>
          </>) : (<>
            <Card title="Workspace Preferences">
              <Row icon="lucide:bell" title="Reception Queue Alerts" sub="In-portal / app push alert when a patient checks in">
                <Toggle on={t.queueAlerts} onClick={flip('queueAlerts', 'Queue alerts')} />
              </Row>
              <Row icon="lucide:package" title="Fulfillment Alerts" sub="In-portal / app push alert when a new order needs packing">
                <Toggle on={t.fulfillmentAlerts} onClick={flip('fulfillmentAlerts', 'Fulfillment alerts')} />
              </Row>
              <Row icon="lucide:message-circle" title="Inbox Alerts" sub="In-portal / app push alert on new patient queries">
                <Toggle on={t.inboxAlerts} onClick={flip('inboxAlerts', 'Inbox alerts')} />
              </Row>
              <Row icon="lucide:printer" title="Auto-print Shipping Labels" sub="Print label when an order is dispatched">
                <Toggle on={t.autoPrintLabels} onClick={flip('autoPrintLabels', 'Auto-print labels')} />
              </Row>
            </Card>
            <Card title="Clinic Configuration (Read-only)">
              <Row icon="lucide:banknote" title="Consultation Payment" sub="Pay at clinic only — no online payment">
                <span className="text-[11px] font-bold text-primary">Pay at Clinic</span>
              </Row>
              <Row icon="lucide:pill" title="Pharmacy / COD Switches" sub="Managed by administrator">
                <button className="text-[11px] font-bold text-muted-foreground cursor-pointer hover:text-foreground" onClick={adminOnly}>Admin only</button>
              </Row>
              <Row icon="lucide:headset" title="Help agent (website)" sub="Managed by administrator">
                <button className="text-[11px] font-bold text-muted-foreground cursor-pointer hover:text-foreground" onClick={adminOnly}>Admin only</button>
              </Row>
              <Row icon="lucide:bell" title="Notifications" sub="App push only; WhatsApp only for OTP & order confirmation">
                <button className="text-[11px] font-bold text-muted-foreground cursor-pointer hover:text-foreground" onClick={adminOnly}>Admin only</button>
              </Row>
              <Row icon="lucide:clock" title="Slot Settings" sub="Managed by administrator">
                <button className="text-[11px] font-bold text-muted-foreground cursor-pointer hover:text-foreground" onClick={adminOnly}>Admin only</button>
              </Row>
            </Card>
          </>)}
        </div>
      </main>
    </div>
  );
}
