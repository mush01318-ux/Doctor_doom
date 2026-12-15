/*
 * UXMAGIC AI — Generated React export
 *
 * Installation Steps:
 *   npm install react react-dom @iconify/react
 *   npm install tailwindcss @tailwindcss/vite
 * (User must configure Vite + @tailwindcss/vite.)
 *
 * Import the companion stylesheet once from your app entry:
 *   import "./index.css";
 * It carries the theme tokens this component's classes depend on — without it
 * the screen renders unstyled. Fonts load from it too.
 *
 * Use npm packages only: React, Tailwind className strings, @iconify/react Icon component for icons (<iconify-icon> → <Icon icon="collection:name" />).
*/

import { useState } from 'react';
import { Icon } from '@iconify/react';

interface Patient {
  id: string;
  qNo: string;
  name: string;
  patId: string;
  gender: string;
  age: number;
  clinician: string;
  specialty: string;
  time: string;
  status: 'Checked In' | 'Scheduled' | 'In 15 Mins' | 'In 45 Mins' | 'Absent' | 'Completed';
  priority: 'Routine' | 'Urgent' | 'Stat';
}

export default function App() {
  // Initial Patient Queue State
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: '1',
      qNo: '#C-04',
      name: 'Aarav Sharma',
      patId: 'PAT-9041',
      gender: 'Male',
      age: 34,
      clinician: 'Dr. Priya Nair',
      specialty: 'Cardiology',
      time: '10:30 AM',
      status: 'Checked In',
      priority: 'Routine',
    },
    {
      id: '2',
      qNo: '#C-05',
      name: 'Meera Iyer',
      patId: 'PAT-8821',
      gender: 'Female',
      age: 29,
      clinician: 'Dr. Arjun Rao',
      specialty: 'Pediatrics',
      time: '11:00 AM',
      status: 'In 15 Mins',
      priority: 'Routine',
    },
    {
      id: '3',
      qNo: '#C-06',
      name: 'Rohan Mehta',
      patId: 'PAT-1204',
      gender: 'Male',
      age: 45,
      clinician: 'Dr. Priya Nair',
      specialty: 'Cardiology',
      time: '11:30 AM',
      status: 'In 45 Mins',
      priority: 'Routine',
    },
  ]);

  // Filter State
  const [specialtyFilter, setSpecialtyFilter] = useState<string>('All Specialities');

  // Form State
  const [formName, setFormName] = useState('');
  const [formError, setFormError] = useState('');
  const [formDob, setFormDob] = useState('');
  const [formGender, setFormGender] = useState('Select');
  const [formPhone, setFormPhone] = useState('');
  const [formClinician, setFormClinician] = useState('Select Clinician');
  const [formPriority, setFormPriority] = useState<'Routine' | 'Urgent' | 'Stat'>('Routine');

  // Active Sidebar Tab State
  const [activeTab, setActiveTab] = useState('reception');
  const [statusMessage, setStatusMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('time');
  const [orders, setOrders] = useState([
    { id: 'CF-8924', patient: 'Aarav Sharma', stage: 'Dispatched', amount: 1250 },
    { id: 'CF-8925', patient: 'Meera Iyer', stage: 'Packed', amount: 860 },
    { id: 'CF-8926', patient: 'Rohan Mehta', stage: 'Placed', amount: 430 },
  ]);
  const [inbox, setInbox] = useState([
    { id: 1, from: 'Aarav Sharma', text: 'Can I reschedule to tomorrow?', reply: '', resolved: false },
    { id: 2, from: 'Neha Gupta', text: 'Is my report ready?', reply: '', resolved: false },
  ]);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [drafts, setDrafts] = useState<{ id: number; title: string; status: string }[]>([
    { id: 1, title: 'Monsoon health tips', status: 'Draft' },
  ]);

  // Handle Check-In Toggle
  const handleCheckIn = (id: string) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'Checked In' } : p)));
    setStatusMessage('Patient checked in.');
  };
  const handleComplete = (id: string) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'Completed' } : p)));
    setCompletedCount((c) => c + 1);
    setStatusMessage('Consultation completed.');
  };
  const handleReschedule = (id: string) => {
    setPatients((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      const later: Record<string, string> = { '10:30 AM': '11:30 AM', '11:00 AM': '12:00 PM', '11:30 AM': '12:30 PM' };
      return { ...p, time: later[p.time] ?? '01:00 PM', status: 'Scheduled' };
    }));
    setStatusMessage('Appointment rescheduled one hour later; patient notified (demo).');
  };

  // Handle Mark Absent
  const handleMarkAbsent = (id: string) => {
    setPatients((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'Absent' } : p)));
    setStatusMessage('Patient marked absent.');
  };

  // Handle Remove Patient
  const handleRemovePatient = (id: string) => {
    setPatients((prev) => prev.filter((p) => p.id !== id));
    setStatusMessage('Patient removed from queue.');
  };

  // Handle Walk-In Registration Submit
  const handleRegisterWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (formName.trim().length < 3) { setFormError('Enter the patient full name.'); return; }
    if (formClinician === 'Select Clinician') { setFormError('Assign a clinician.'); return; }
    if (formGender === 'Select') { setFormError('Select gender.'); return; }
    if (!/^[6-9]\d{9}$/.test(formPhone.replace(/\D/g, '').slice(-10))) { setFormError('Enter a valid 10-digit Indian mobile number.'); return; }
    if (formDob && new Date(formDob) > new Date()) { setFormError('Date of birth cannot be in the future.'); return; }
    setFormError('');

    // Extract specialty from clinician selection
    let specialty = 'General Medicine';
    if (formClinician.includes('Cardiology')) specialty = 'Cardiology';
    if (formClinician.includes('Pediatrics')) specialty = 'Pediatrics';

    // Calculate age roughly if DOB is provided
    let calculatedAge = 30;
    if (formDob) {
      const birthYear = new Date(formDob).getFullYear();
      const currentYear = new Date().getFullYear();
      calculatedAge = currentYear - birthYear;
    }

    const newPatient: Patient = {
      id: Date.now().toString(),
      qNo: `#W-${Math.floor(10 + Math.random() * 90)}`,
      name: formName,
      patId: `PAT-${Math.floor(1000 + Math.random() * 9000)}`,
      gender: formGender !== 'Select' ? formGender : 'Other',
      age: calculatedAge,
      clinician: formClinician.split(' (')[0],
      specialty: specialty,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'In 15 Mins',
      priority: formPriority,
    };

    setPatients((prev) => [...prev, newPatient]);
    setStatusMessage(`Walk-in registered: ${formName.trim()} added to queue (${newPatient.qNo}).`);

    // Reset Form
    setFormName('');
    setFormDob('');
    setFormGender('Select');
    setFormPhone('');
    setFormClinician('Select Clinician');
    setFormPriority('Routine');
  };

  // Filtered Patients List
  const filteredPatients = patients
    .filter((p) => specialtyFilter === 'All Specialities' || p.specialty.toLowerCase() === specialtyFilter.toLowerCase())
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.patId.toLowerCase().includes(searchQuery.toLowerCase()) || p.qNo.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'priority') { const rank = { Stat: 0, Urgent: 1, Routine: 2 }; return rank[a.priority] - rank[b.priority]; }
      return a.time.localeCompare(b.time);
    });

  // Live Stats Counters
  const checkedInCount = patients.filter((p) => p.status === 'Checked In').length;
  const waitingCount = patients.filter((p) => p.status !== 'Checked In' && p.status !== 'Absent' && p.status !== 'Completed').length;
  const [completedCount, setCompletedCount] = useState(26);

  return (
    <div className="min-h-screen w-full bg-background flex flex-row relative text-foreground font-sans overflow-hidden">
      
      {/* Left Sidebar Navigation (Staff Role) */}
      <aside className="w-64 bg-card border-r border-border flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground">
              <Icon icon="lucide:activity" className="text-xl" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">ClinicCare Staff</h2>
              <p className="text-[10px] text-muted-foreground">Reception &amp; Support Portal</p>
            </div>
          </div>

          {/* Navigation Links (Permission-Driven: Admin modules hidden) */}
          <nav className="p-4 space-y-1">
            <button
              onClick={() => setActiveTab('reception')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'reception'
                  ? 'bg-accent text-secondary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon icon="lucide:list" className="text-base" />
              <span className={activeTab === 'reception' ? 'text-accent-foreground' : ''}>Reception Queue</span>
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'orders'
                  ? 'bg-accent text-secondary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon icon="lucide:shopping-cart" className="text-base" />
              <span className={activeTab === 'orders' ? 'text-accent-foreground' : ''}>Order Fulfillment View</span>
            </button>
            <button
              onClick={() => setActiveTab('inbox')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'inbox'
                  ? 'bg-accent text-secondary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon icon="lucide:message-circle" className="text-base" />
              <span className={activeTab === 'inbox' ? 'text-accent-foreground' : ''}>Patient Query Inbox</span>
            </button>
            <button
              onClick={() => setActiveTab('drafts')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'drafts'
                  ? 'bg-accent text-secondary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon icon="lucide:file" className="text-base" />
              <span className={activeTab === 'drafts' ? 'text-accent-foreground' : ''}>Draft Content Submission</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer / Staff Profile */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center gap-3 mb-3">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Staff Profile"
              className="w-9 h-9 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Sneha Kulkarni</h4>
              <p className="text-[10px] text-muted-foreground truncate">Lead Receptionist</p>
            </div>
          </div>
          <button onClick={() => setStatusMessage('Logged out (demo) — use top navigation Login to sign in again.')} className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all">
            <Icon icon="lucide:log-out" className="text-sm" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 bg-background flex flex-col overflow-y-auto">
        {/* Top Workspace Header */}
        <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div>
            <h1 className="font-heading font-bold text-lg text-foreground">{activeTab === 'reception' ? 'Reception Desk Queue Workspace' : activeTab === 'orders' ? 'Order Fulfillment View' : activeTab === 'inbox' ? 'Patient Query Inbox' : 'Draft Content Submission'}</h1>
            <p className="text-xs text-muted-foreground">Manage today's active consultations, walk-ins, and check-in workflows.</p>
          </div>

          {/* Live Stats Counters */}
          <div className="flex items-center gap-4">
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Checked In</p>
              <p className="text-sm font-bold text-primary">{checkedInCount} Patients</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Waiting Room</p>
              <p className="text-sm font-bold text-amber-600">{waitingCount} Patients</p>
            </div>
            <div className="text-center bg-muted/50 px-3 py-1.5 rounded-lg border border-border">
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-wider">Completed Today</p>
              <p className="text-sm font-bold text-tertiary">{completedCount} Patients</p>
            </div>
          </div>
        </header>


        {statusMessage && <div className="mx-6 mt-4 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground">{statusMessage}</div>}
        {activeTab === 'orders' && (
          <div className="p-6"><div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-3">
            <h3 className="font-heading font-bold text-sm">Medicine Orders — Packing &amp; Dispatch</h3>
            {orders.map((o) => (
              <div key={o.id} className="flex justify-between items-center text-xs border-b border-border pb-2">
                <span><strong>#{o.id}</strong> — {o.patient} • ₹{o.amount.toLocaleString('en-IN')} • {o.stage}</span>
                <button disabled={o.stage === 'Delivered'} className="px-2 py-1 bg-muted rounded font-bold disabled:opacity-50 cursor-pointer" onClick={() => {
                  const stages = ['Placed', 'Packed', 'Dispatched', 'On the Way', 'Delivered'];
                  const next = stages[Math.min(stages.length - 1, stages.indexOf(o.stage) + 1)];
                  setOrders(orders.map((x) => x.id === o.id ? { ...x, stage: next } : x));
                  setStatusMessage(`Order #${o.id} → ${next}.`);
                }}>{o.stage === 'Delivered' ? 'Delivered ✓' : 'Advance Stage'}</button>
              </div>
            ))}
          </div></div>
        )}
        {activeTab === 'inbox' && (
          <div className="p-6"><div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4">
            <h3 className="font-heading font-bold text-sm">Patient Query Inbox</h3>
            {inbox.map((m) => (
              <div key={m.id} className="border-b border-border pb-3 space-y-2">
                <p className="text-xs"><strong>{m.from}:</strong> {m.text} {m.resolved && <span className="font-bold text-tertiary">• Resolved ✓</span>}</p>
                <div className="flex gap-2">
                  <input value={m.reply} disabled={m.resolved} placeholder="Type a reply…" className="bg-muted text-xs px-3 py-2 rounded-lg flex-1"
                    onChange={(e) => setInbox(inbox.map((x) => x.id === m.id ? { ...x, reply: e.target.value } : x))} />
                  <button disabled={m.resolved || !m.reply.trim()} className="px-3 py-2 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg disabled:opacity-50 cursor-pointer"
                    onClick={() => { setInbox(inbox.map((x) => x.id === m.id ? { ...x, resolved: true } : x)); setStatusMessage(`Reply sent to ${m.from} and query resolved.`); }}>Send &amp; Resolve</button>
                </div>
              </div>
            ))}
          </div></div>
        )}
        {activeTab === 'drafts' && (
          <div className="p-6"><div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-3">
            <h3 className="font-heading font-bold text-sm">Draft Content Submission</h3>
            <form className="space-y-2" onSubmit={(e) => {
              e.preventDefault();
              if (draftTitle.trim().length < 4 || draftBody.trim().length < 10) { setStatusMessage('Add a title (4+ chars) and body (10+ chars).'); return; }
              setDrafts([...drafts, { id: Date.now(), title: draftTitle.trim(), status: 'Submitted for review' }]);
              setStatusMessage(`Draft “${draftTitle.trim()}” submitted for admin review.`);
              setDraftTitle(''); setDraftBody('');
            }}>
              <input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} placeholder="Draft title (e.g. Diabetes care tips)" className="w-full bg-muted text-xs px-3 py-2 rounded-lg" />
              <textarea value={draftBody} onChange={(e) => setDraftBody(e.target.value)} placeholder="Draft content…" rows={4} className="w-full bg-muted text-xs px-3 py-2 rounded-lg" />
              <div className="flex gap-2">
                <button type="button" className="px-3 py-2 bg-muted text-xs font-bold rounded-lg cursor-pointer" onClick={() => { if (draftTitle.trim().length < 4) { setStatusMessage('Add a title before saving a draft.'); return; } setDrafts([...drafts, { id: Date.now(), title: draftTitle.trim(), status: 'Draft' }]); setStatusMessage('Draft saved locally.'); setDraftTitle(''); setDraftBody(''); }}>Save Draft</button>
                <button type="submit" className="px-3 py-2 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg cursor-pointer">Submit for Review</button>
              </div>
            </form>
            {drafts.map((d) => (
              <div key={d.id} className="flex justify-between text-xs border-b border-border pb-2">
                <span><strong>{d.title}</strong> — {d.status}</span>
                <button className="font-bold text-destructive cursor-pointer" onClick={() => { setDrafts(drafts.filter((x) => x.id !== d.id)); setStatusMessage('Draft deleted.'); }}>Delete</button>
              </div>
            ))}
          </div></div>
        )}

        {/* Workspace Split Layout */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Daily Appointment Queue (2/3 width) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between flex-wrap gap-3">
                <h3 className="font-heading font-bold text-sm text-foreground">Active Patient Queue</h3>
                <div className="flex items-center gap-2 flex-wrap">
                  <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search name / ID / Q-No…"
                    className="bg-muted text-xs px-2.5 py-1.5 rounded-lg border border-transparent focus:border-primary focus:outline-none" />
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-muted text-xs px-2.5 py-1.5 rounded-lg cursor-pointer">
                    <option value="time">Sort: Time</option><option value="name">Sort: Name</option><option value="priority">Sort: Priority</option>
                  </select>
                  <span className="text-xs text-muted-foreground">Filter Specialty:</span>
                  <select
                    value={specialtyFilter}
                    onChange={(e) => setSpecialtyFilter(e.target.value)}
                    className="bg-muted text-xs px-2.5 py-1.5 rounded-lg border border-transparent focus:border-primary focus:outline-none transition-all"
                  >
                    <option value="All Specialities">All Specialities</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="General Medicine">General Medicine</option>
                  </select>
                </div>
              </div>

              {/* Queue Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/50 text-[10px] font-bold text-muted-foreground uppercase tracking-wider border-b border-border">
                      <th className="py-3 px-4">Q-No</th>
                      <th className="py-3 px-4">Patient Details</th>
                      <th className="py-3 px-4">Clinician</th>
                      <th className="py-3 px-4">Time</th>
                      <th className="py-3 px-4">Attendance Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-xs">
                    {filteredPatients.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-muted-foreground">
                          No patients in queue for this specialty.
                        </td>
                      </tr>
                    ) : (
                      filteredPatients.map((patient) => (
                        <tr key={patient.id} className="hover:bg-muted/20">
                          <td className="py-4 px-4 font-mono font-bold text-primary">
                            {patient.qNo}
                            {patient.priority !== 'Routine' && (
                              <span className={`ml-1.5 px-1 py-0.5 text-[8px] rounded font-sans font-bold ${
                                patient.priority === 'Stat' ? 'bg-destructive text-destructive-foreground' : 'bg-amber-500/20 text-amber-600'
                              }`}>
                                {patient.priority}
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-semibold text-foreground">{patient.name}</p>
                            <p className="text-[10px] text-muted-foreground">
                              ID: {patient.patId} · {patient.gender}, {patient.age}
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-medium text-foreground">{patient.clinician}</p>
                            <p className={`text-[10px] font-semibold ${
                              patient.specialty === 'Cardiology' ? 'text-primary' : 'text-secondary'
                            }`}>
                              {patient.specialty}
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-medium text-foreground">{patient.time}</p>
                            <p className="text-[10px] text-muted-foreground">{patient.status}</p>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1.5">
                              {patient.status === 'Completed' ? (
                                <span className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-bold">Completed ✓</span>
                              ) : patient.status === 'Checked In' ? (
                                <button onClick={() => handleComplete(patient.id)} className="px-2.5 py-1 rounded bg-tertiary text-tertiary-foreground text-[10px] font-bold cursor-pointer" title="Mark consultation complete">
                                  Checked In — Complete
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleCheckIn(patient.id)}
                                  className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-tertiary hover:text-tertiary-foreground transition-all cursor-pointer"
                                >
                                  Check In
                                </button>
                              )}
                              {patient.status === 'Absent' ? (
                                <span className="px-2.5 py-1 rounded bg-destructive/10 text-destructive text-[10px] font-bold">
                                  Absent
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleMarkAbsent(patient.id)}
                                  className="px-2.5 py-1 rounded bg-muted text-muted-foreground text-[10px] font-medium hover:bg-accent hover:text-foreground transition-all cursor-pointer"
                                >
                                  Mark Absent
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button onClick={() => handleReschedule(patient.id)} className="px-2 py-1 bg-muted hover:bg-accent text-foreground text-[10px] font-bold rounded transition-all cursor-pointer">
                                Reschedule
                              </button>
                              <button
                                onClick={() => handleRemovePatient(patient.id)}
                                className="p-1 rounded hover:bg-destructive/10 text-destructive cursor-pointer"
                                title="Remove Patient"
                              >
                                <Icon icon="lucide:circle-x" className="text-sm" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Quick Patient Registration & Walk-In Intake Form (1/3 width) */}
          <div className="bg-card rounded-xl border border-border shadow-sm p-5 space-y-4 h-fit">
            <div>
              <h3 className="font-heading font-bold text-sm text-foreground">Quick Walk-In Registration</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Quickly register and queue a walk-in patient immediately.</p>
            </div>

            <form onSubmit={handleRegisterWalkIn} className="space-y-3">
              {formError && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive">{formError}</p>}
              <div>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Patient Name</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="First &amp; Last Name"
                  className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={formDob}
                    onChange={(e) => setFormDob(e.target.value)}
                    className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Gender</label>
                  <select
                    value={formGender}
                    onChange={(e) => setFormGender(e.target.value)}
                    className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all"
                  >
                    <option value="Select">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Mobile Phone Number</label>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Assign Clinician &amp; Specialty</label>
                <select
                  value={formClinician}
                  onChange={(e) => setFormClinician(e.target.value)}
                  className="w-full bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:bg-card focus:outline-none transition-all"
                  required
                >
                  <option value="Select Clinician">Select Clinician</option>
                  <option value="Dr. Priya Nair (Cardiology)">Dr. Priya Nair (Cardiology)</option>
                  <option value="Dr. Arjun Rao (Pediatrics)">Dr. Arjun Rao (Pediatrics)</option>
                  <option value="Dr. Meera Iyer (General Medicine)">Dr. Meera Iyer (General Medicine)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Queue Priority</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormPriority('Routine')}
                    className={`py-1.5 rounded-lg border text-center text-xs transition-all cursor-pointer ${
                      formPriority === 'Routine'
                        ? 'bg-accent border-primary text-foreground font-semibold'
                        : 'border-border bg-card text-muted-foreground hover:bg-accent'
                    }`}
                  >
                    Routine
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormPriority('Urgent')}
                    className={`py-1.5 rounded-lg border text-center text-xs transition-all cursor-pointer ${
                      formPriority === 'Urgent'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-600 font-semibold'
                        : 'border-border bg-card text-muted-foreground hover:bg-amber-500/10'
                    }`}
                  >
                    Urgent
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormPriority('Stat')}
                    className={`py-1.5 rounded-lg border text-center text-xs transition-all cursor-pointer ${
                      formPriority === 'Stat'
                        ? 'bg-red-500/20 border-red-500 text-red-500 font-semibold'
                        : 'border-border bg-card text-muted-foreground hover:bg-red-500/10'
                    }`}
                  >
                    Stat / Emerg
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 bg-secondary text-secondary-foreground text-xs font-bold rounded-lg hover:bg-secondary/90 text-center transition-all shadow-sm cursor-pointer"
                >
                  Register &amp; Add to Queue
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}