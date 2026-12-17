/*
 * UXMAGIC AI — Generated React export
 *
 * Installation Steps:
 *   npm install react react-dom chart.js react-chartjs-2 @iconify/react
 *   npm install tailwindcss @tailwindcss/vite
 * (User must configure Vite + @tailwindcss/vite.)
 *
 * Import the companion stylesheet once from your app entry:
 *   import "./index.css";
 * It carries the theme tokens this component's classes depend on — without it
 * the screen renders unstyled. Fonts load from it too.
 *
 * Use npm packages only: React, Tailwind className strings, chart.js + react-chartjs-2 for charts, @iconify/react Icon component for icons (<iconify-icon> → <Icon icon="collection:name" />).
*/

import { useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

// Types
interface PatientQueueItem {
  id: string;
  name: string;
  doctor: string;
  specialty: string;
  timeSlot: string;
  paymentStatus: "Paid" | "Pending Checkout";
  paymentAmount: number;
  clinicalStatus: "Confirmed" | "Checked In" | "Completed";
}

interface AlertItem {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  actionText?: string;
}

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState("Dashboard & Analytics");

  // Search State for Queue Table
  const [searchQuery, setSearchQuery] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [showAllAlerts, setShowAllAlerts] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [emgName, setEmgName] = useState("");
  const [emgError, setEmgError] = useState("");
  const [sortBy, setSortBy] = useState("time");
  const [range, setRange] = useState("Today");
  const [duty, setDuty] = useState([
    { id: 1, initials: "PN", name: "Dr. Priya Nair", role: "Cardiology Lead", status: "On Duty" },
    { id: 2, initials: "AM", name: "Dr. Arjun Mehta", role: "Pediatric Specialist", status: "On Break" },
    { id: 3, initials: "SK", name: "Sneha Kulkarni", role: "Lead Receptionist", status: "On Duty" },
  ]);
  const [directory, setDirectory] = useState([
    { id: 1, name: "Aarav Sharma", detail: "PAT-9041 • Cardiology • +91 98765 43210" },
    { id: 2, name: "Meera Iyer", detail: "PAT-8821 • Pediatrics • +91 98120 33445" },
    { id: 3, name: "Rohan Mehta", detail: "PAT-1204 • Cardiology • +91 90040 22110" },
  ]);
  const [newPatient, setNewPatient] = useState("");
  const [rbac, setRbac] = useState([
    { id: 1, name: "Sneha Kulkarni — Reception", active: true },
    { id: 2, name: "Dr. Priya Nair — Doctor", active: true },
    { id: 3, name: "Imran Sheikh — Pharmacy", active: false },
  ]);
  const [catalogue, setCatalogue] = useState([
    { id: 1, name: "Atorvastatin 10mg", stock: 15, price: 320 },
    { id: 2, name: "Metformin 500mg", stock: 240, price: 180 },
    { id: 3, name: "Paracetamol 650mg", stock: 890, price: 45 },
  ]);
  const [orders, setOrders] = useState([
    { id: "CF-8924", patient: "Aarav Sharma", stage: "Dispatched", amount: 1250 },
    { id: "CF-8925", patient: "Meera Iyer", stage: "Packed", amount: 860 },
    { id: "CF-8926", patient: "Rohan Mehta", stage: "Placed", amount: 430 },
  ]);
  const [config, setConfig] = useState({ whatsapp: true, smsFallback: true, onlinePayments: true, maintenance: false });

  // Mock Data for Queue Table
  const [queueData, setQueueData] = useState<PatientQueueItem[]>([
    {
      id: "1",
      name: "Aarav Sharma",
      doctor: "Dr. Priya Nair",
      specialty: "Cardiology",
      timeSlot: "Tomorrow, 10:30 AM",
      paymentStatus: "Paid",
      paymentAmount: 500,
      clinicalStatus: "Confirmed",
    },
    {
      id: "2",
      name: "Meera Iyer",
      doctor: "Dr. Arjun Rao",
      specialty: "Pediatrics",
      timeSlot: "Today, 02:15 PM",
      paymentStatus: "Pending Checkout",
      paymentAmount: 400,
      clinicalStatus: "Checked In",
    },
    {
      id: "3",
      name: "Rohan Mehta",
      doctor: "Dr. Priya Nair",
      specialty: "Cardiology",
      timeSlot: "Today, 09:00 AM",
      paymentStatus: "Paid",
      paymentAmount: 500,
      clinicalStatus: "Completed",
    },
  ]);

  // Mock Data for Alerts
  const [alerts, setAlerts] = useState<AlertItem[]>([
    {
      id: "1",
      type: "critical",
      title: "Critical Stock Level: Atorvastatin 10mg",
      description: "Only 15 units remaining in the central pharmacy vault.",
      actionText: "Action Required",
    },
    {
      id: "2",
      type: "warning",
      title: "Dr. Priya Nair Appointment Delay",
      description: "Cardiac consultations running 15 mins behind schedule today.",
      actionText: "Staff Notified",
    },
    {
      id: "3",
      type: "info",
      title: "Server Backup Successful",
      description: "All patient clinical records securely archived to DPDP-compliant cloud vault.",
    },
  ]);

  // Filtered Queue Data
  const filteredQueue = useMemo(() => {
    const rows = queueData.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return [...rows].sort((a, b) =>
      sortBy === "name" ? a.name.localeCompare(b.name)
      : sortBy === "amount" ? b.paymentAmount - a.paymentAmount
      : a.timeSlot.localeCompare(b.timeSlot));
  }, [queueData, searchQuery, sortBy]);

  // Chart Data Configuration
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Online Booking",
        data: range === "Today" ? [32, 45, 42, 50, 48, 28] : range === "This Week" ? [210, 245, 232, 260, 248, 190] : [820, 905, 880, 940, 910, 760],
        borderColor: "#0284c7",
        backgroundColor: "rgba(2, 132, 199, 0.05)",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
      {
        label: "Walk-ins",
        data: range === "Today" ? [15, 20, 18, 25, 22, 12] : range === "This Week" ? [95, 110, 102, 125, 118, 80] : [380, 420, 405, 460, 440, 330],
        borderColor: "#0d9488",
        backgroundColor: "rgba(13, 148, 136, 0.05)",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        grid: {
          color: "#f1f5f9",
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
    },
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-row relative text-foreground font-sans overflow-hidden">
      {/* Left Sidebar Navigation */}
      <aside className="w-64 bg-card border-r border-border flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="p-5 border-b border-border flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
              <Icon icon="lucide:activity" className="text-xl" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">ClinicCare Pro</h2>
              <p className="text-[10px] text-muted-foreground">Clinic Admin Portal</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { name: "Dashboard & Analytics", icon: "lucide:layout-dashboard" },
              { name: "Patient Directory", icon: "lucide:user" },
              { name: "Staff Accounts & RBAC", icon: "lucide:shield" },
              { name: "Medicine Catalogue CMS", icon: "lucide:shopping-cart" },
              { name: "Order Fulfillment Board", icon: "lucide:file" },
              { name: "System Configuration", icon: "lucide:settings" },
            ].map((tab) => {
              const isActive = activeTab === tab.name;
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon icon={tab.icon} className="text-base" />
                  <span className={isActive ? "text-accent-foreground" : ""}>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer / Admin Profile */}
        <div className="p-4 border-t border-border bg-muted/30">
          <div className="flex items-center gap-3 mb-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-extrabold text-[#0284c7]">KR</span>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Chief Admin Dr. Kavita Rao</h4>
              <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
            </div>
          </div>
          <button onClick={() => setStatusMessage("Logged out (demo) — use top navigation Login to sign in again.")} className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all">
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
            <h1 className="font-heading font-bold text-xl text-foreground">{activeTab === "Dashboard & Analytics" ? "Operational Analytics & KPI Dashboard" : activeTab}</h1>
            <p className="text-xs text-muted-foreground">Real-time clinic metrics, staff performance, and system alerts.</p>
          </div>

          {/* Actions & Date Filter */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border">
              <Icon icon="lucide:calendar" className="text-muted-foreground text-sm" />
              <select value={range} onChange={(e) => { setRange(e.target.value); setStatusMessage(`Showing ${e.target.value} metrics.`); }} className="bg-transparent text-xs font-medium focus:outline-none cursor-pointer">
                <option>Today</option><option>This Week</option><option>This Month</option>
              </select><span className="text-xs text-muted-foreground">15 Dec 2026</span>
            </div>
            <button onClick={() => setShowEmergency((v) => !v)} className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm">
              <Icon icon="lucide:plus" className="text-sm" />
              <span>Schedule Emergency Slot</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">
          {statusMessage && <div className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground">{statusMessage}</div>}
          {showEmergency && (
            <form className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-wrap gap-2 items-center" onSubmit={(e) => {
              e.preventDefault();
              if (emgName.trim().length < 3) { setEmgError("Enter patient name for the emergency slot."); return; }
              setEmgError("");
              setQueueData([{ id: String(Date.now()), name: emgName.trim(), doctor: "Dr. Priya Nair", specialty: "Cardiology", timeSlot: "Today, Emergency", paymentStatus: "Pending Checkout", paymentAmount: 500, clinicalStatus: "Checked In" }, ...queueData]);
              setStatusMessage(`Emergency slot created for ${emgName.trim()} — added to live queue.`);
              setEmgName(""); setShowEmergency(false); setActiveTab("Dashboard & Analytics");
            }}>
              <input value={emgName} onChange={(e) => setEmgName(e.target.value)} placeholder="Emergency patient name" className="bg-muted text-xs px-3 py-2 rounded-lg flex-1" />
              <button type="submit" className="px-3.5 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg cursor-pointer">Create Emergency Slot</button>
              <button type="button" onClick={() => setShowEmergency(false)} className="px-3 py-2 bg-muted text-xs font-semibold rounded-lg cursor-pointer">Cancel</button>
              {emgError && <p className="w-full text-xs font-semibold text-destructive">{emgError}</p>}
            </form>
          )}
          {activeTab === "Patient Directory" && (
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-sm">Patient Directory</h3>
              {directory.filter((d) => d.name.toLowerCase().includes(searchQuery.toLowerCase())).map((d) => (
                <div key={d.id} className="flex justify-between text-xs border-b border-border pb-2">
                  <span><strong>{d.name}</strong> — {d.detail}</span>
                  <button className="font-bold text-primary cursor-pointer" onClick={() => setStatusMessage(`Opened record for ${d.name} (demo).`)}>Open Record</button>
                </div>
              ))}
              <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (newPatient.trim().length < 3) { setStatusMessage("Enter a patient name to add."); return; } setDirectory([...directory, { id: Date.now(), name: newPatient.trim(), detail: `PAT-${Math.floor(1000 + Math.random() * 9000)} • New registration` }]); setStatusMessage(`${newPatient.trim()} added to directory.`); setNewPatient(""); }}>
                <input value={newPatient} onChange={(e) => setNewPatient(e.target.value)} placeholder="New patient name" className="bg-muted text-xs px-3 py-2 rounded-lg flex-1" />
                <button type="submit" className="px-3 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg cursor-pointer">Add Patient</button>
              </form>
              <p className="text-[11px] text-muted-foreground">Use the queue search box below to filter the directory too.</p>
            </div>
          )}
          {activeTab === "Staff Accounts & RBAC" && (
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-sm">Staff Accounts &amp; RBAC</h3>
              {rbac.map((r) => (
                <div key={r.id} className="flex justify-between text-xs border-b border-border pb-2">
                  <span>{r.name} — {r.active ? "Active" : "Inactive"}</span>
                  <button className="font-bold text-primary cursor-pointer" onClick={() => { setRbac(rbac.map((x) => x.id === r.id ? { ...x, active: !x.active } : x)); setStatusMessage(`${r.name} ${r.active ? "deactivated" : "activated"}.`); }}>{r.active ? "Deactivate" : "Activate"}</button>
                </div>
              ))}
            </div>
          )}
          {activeTab === "Medicine Catalogue CMS" && (
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-sm">Medicine Catalogue CMS</h3>
              {catalogue.map((c) => (
                <div key={c.id} className="flex justify-between items-center text-xs border-b border-border pb-2">
                  <span><strong>{c.name}</strong> — ₹{c.price} • Stock: {c.stock}{c.stock < 50 ? " ⚠ low" : ""}</span>
                  <span className="flex gap-1">
                    <button className="px-2 py-1 bg-muted rounded font-bold cursor-pointer" onClick={() => setCatalogue(catalogue.map((x) => x.id === c.id ? { ...x, stock: Math.max(0, x.stock - 10) } : x))}>−10</button>
                    <button className="px-2 py-1 bg-muted rounded font-bold cursor-pointer" onClick={() => { setCatalogue(catalogue.map((x) => x.id === c.id ? { ...x, stock: x.stock + 50 } : x)); setStatusMessage(`Restocked ${c.name} by 50 units.`); }}>Restock +50</button>
                  </span>
                </div>
              ))}
            </div>
          )}
          {activeTab === "Order Fulfillment Board" && (
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-sm">Order Fulfillment Board</h3>
              {orders.map((o) => (
                <div key={o.id} className="flex justify-between items-center text-xs border-b border-border pb-2">
                  <span><strong>#{o.id}</strong> — {o.patient} • ₹{o.amount.toLocaleString("en-IN")} • {o.stage}</span>
                  <button disabled={o.stage === "Delivered"} className="px-2 py-1 bg-muted rounded font-bold disabled:opacity-50 cursor-pointer" onClick={() => {
                    const stages = ["Placed", "Packed", "Dispatched", "On the Way", "Delivered"];
                    const next = stages[Math.min(stages.length - 1, stages.indexOf(o.stage) + 1)];
                    setOrders(orders.map((x) => x.id === o.id ? { ...x, stage: next } : x));
                    setStatusMessage(`Order #${o.id} → ${next}.`);
                  }}>{o.stage === "Delivered" ? "Delivered ✓" : "Advance Stage"}</button>
                </div>
              ))}
            </div>
          )}
          {activeTab === "System Configuration" && (
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-sm">System Configuration</h3>
              {([["whatsapp", "WhatsApp reminders"], ["smsFallback", "SMS fallback"], ["onlinePayments", "Online payments (gateway)"], ["maintenance", "Maintenance mode"]] as const).map(([key, label]) => (
                <label key={key} className="flex justify-between text-xs font-semibold border-b border-border pb-2">{label}
                  <input type="checkbox" checked={config[key]} onChange={(e) => { setConfig({ ...config, [key]: e.target.checked }); setStatusMessage(`${label} ${e.target.checked ? "enabled" : "disabled"}.`); }} />
                </label>
              ))}
              <button className="px-3 py-2 bg-primary text-primary-foreground text-xs font-semibold rounded-lg cursor-pointer" onClick={() => setStatusMessage("Configuration saved ✓ (demo, local state).")}>Save Configuration</button>
              <p className="text-[11px] text-muted-foreground">DPDP: patient data encrypted at rest; audit logs retained per policy.</p>
            </div>
          )}

          {/* Summary KPI Cards Grid (High Density) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Card 1: Today's Appointments */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Today's Appts</span>
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon icon="lucide:calendar" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">42</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
                  <Icon icon="lucide:arrow-right" className="text-xs rotate-[-45deg]" /> +12% vs yesterday
                </span>
              </div>
            </div>

            {/* Card 2: Upcoming Appointments */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Upcoming</span>
                <span className="w-7 h-7 rounded-lg bg-accent text-foreground flex items-center justify-center">
                  <Icon icon="lucide:clock" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">184</h3>
                <span className="text-[10px] text-muted-foreground mt-0.5 block">Next 7 days scheduled</span>
              </div>
            </div>

            {/* Card 3: Total Patients */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Total Patients</span>
                <span className="w-7 h-7 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                  <Icon icon="lucide:user" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">3,850</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
                  <Icon icon="lucide:arrow-right" className="text-xs rotate-[-45deg]" /> +4.2% active
                </span>
              </div>
            </div>

            {/* Card 4: New Registrations */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">New Signups</span>
                <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center">
                  <Icon icon="lucide:activity" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">18</h3>
                <span className="text-[10px] text-muted-foreground mt-0.5 block">Registered this week</span>
              </div>
            </div>

            {/* Card 5: Pending Medicine Orders */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Pending Orders</span>
                <span className="w-7 h-7 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                  <Icon icon="lucide:shopping-cart" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">24</h3>
                <span className="text-[10px] text-destructive font-semibold mt-0.5 block">8 SLA critical</span>
              </div>
            </div>

            {/* Card 6: Dispatched Orders */}
            <div className="bg-card p-4 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">Dispatched</span>
                <span className="w-7 h-7 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
                  <Icon icon="lucide:file" className="text-sm" />
                </span>
              </div>
              <div className="mt-2.5">
                <h3 className="font-heading font-bold text-2xl text-foreground">112</h3>
                <span className="text-[10px] text-tertiary font-semibold flex items-center gap-0.5 mt-0.5">
                  <Icon icon="lucide:arrow-right" className="text-xs rotate-[-45deg]" /> 98.4% fulfilled
                </span>
              </div>
            </div>
          </div>

          {/* Dashboard Visual Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Core Operations Chart (2/3 width) */}
            <div className="lg:col-span-2 bg-card p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground">Clinic Patient Volume &amp; Appointments</h3>
                  <p className="text-xs text-muted-foreground">Comparative daily summary of walk-ins vs online bookings.</p>
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block"></span> Online Booking
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-foreground">
                    <span className="w-2.5 h-2.5 rounded-full bg-secondary inline-block"></span> Walk-ins
                  </span>
                </div>
              </div>

              {/* Chart Canvas Section */}
              <div className="h-64 relative">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Operational Alerts Feed */}
            <div className="bg-card p-5 rounded-xl border border-border shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-sm text-foreground">Operational Alerts</h3>
                  <span className="bg-destructive/10 text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">{alerts.length} Alerts</span>
                </div>

                <div className="space-y-3">
                  {(showAllAlerts ? alerts : alerts.slice(0, 3)).map((alert) => (
                    <div
                      key={alert.id}
                      className={`flex gap-3 p-2.5 rounded-lg border ${
                        alert.type === "critical"
                          ? "bg-red-500/5 border-red-500/10"
                          : alert.type === "warning"
                          ? "bg-amber-500/5 border-amber-500/10"
                          : "bg-primary/5 border-primary/10"
                      }`}
                    >
                      <Icon
                        icon={
                          alert.type === "critical"
                            ? "lucide:circle-alert"
                            : alert.type === "warning"
                            ? "lucide:clock"
                            : "lucide:info"
                        }
                        className={`text-lg shrink-0 mt-0.5 ${
                          alert.type === "critical"
                            ? "text-destructive"
                            : alert.type === "warning"
                            ? "text-amber-600"
                            : "text-primary"
                        }`}
                      />
                      <div>
                        <h5 className="text-xs font-bold text-foreground">{alert.title}</h5>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{alert.description}</p>
                        <span className="flex gap-2 mt-1">
                          {alert.actionText && (
                            <button onClick={() => setStatusMessage(`Action taken: ${alert.title}.`)}
                              className={`text-[9px] font-bold underline cursor-pointer ${alert.type === "critical" ? "text-destructive" : "text-amber-600"}`}>
                              {alert.actionText}
                            </button>
                          )}
                          <button onClick={() => { setAlerts(alerts.filter((x) => x.id !== alert.id)); setStatusMessage("Alert dismissed."); }}
                            className="text-[9px] font-bold text-muted-foreground underline cursor-pointer">Dismiss</button>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={() => { if (!showAllAlerts && alerts.length <= 3) setAlerts([...alerts, { id: "4", type: "info", title: "Weekly DPDP Audit Export Ready", description: "Audit log export generated for compliance review." }, { id: "5", type: "warning", title: "Egress at 70% of Quota", description: "Report downloads trending high this month." }]); setShowAllAlerts(!showAllAlerts); }} className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all cursor-pointer">
                {showAllAlerts ? "Show Fewer Alerts" : "View All Alert Logs"}
              </button>
            </div>
          </div>


          {/* Occupancy + Staff Duty (sample layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card p-5 rounded-2xl border border-border shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-[15px]">Clinical Department Occupancy &amp; Capacity</h3>
                  <p className="text-xs text-muted-foreground">Real-time room allocation, bed occupancy, and clinical service throughput.</p>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700">● Live System Status</span>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ["Cardiology Consultations", 85, "#0284c7", "12 active patients · 2 triage beds on standby"],
                  ["Pediatrics Wing", 40, "#0d9488", "6 active patients · 9 open rooms"],
                  ["General Outpatient Desk", 95, "#10b981", "18 waiting in lobby · Urgent walk-ins incoming"],
                  ["Pharmacy Dispensation Line", 60, "#f59e0b", "14 prescription orders currently packaging"],
                ].map(([name, pct, color, note]) => (
                  <div key={name as string} className="rounded-2xl border border-border bg-slate-50/60 p-4">
                    <div className="flex justify-between text-xs font-bold"><span>{name}</span><span style={{ color: color as string }}>{pct}% Occupied</span></div>
                    <div className="mt-2 h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full" style={{ width: `${pct}%`, background: color as string }} /></div>
                    <p className="mt-2 text-[11px] text-muted-foreground">{note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
              <h3 className="font-heading font-bold text-[15px]">Staff Duty &amp; Shift Logs</h3>
              <p className="text-xs text-muted-foreground">Toggle staff shift status and track real-time clinical attendance.</p>
              <div className="mt-4 space-y-2.5">
                {duty.map((d) => (
                  <div key={d.id} className="flex items-center gap-3 rounded-2xl border border-border bg-slate-50/60 px-3 py-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-xs font-extrabold text-[#0284c7]">{d.initials}</span>
                    <span className="flex-1 min-w-0"><span className="block truncate text-xs font-bold">{d.name}</span><span className="block text-[10px] text-muted-foreground">{d.role}</span></span>
                    <button onClick={() => { const next = d.status === "On Duty" ? "On Break" : "On Duty"; setDuty(duty.map((x) => x.id === d.id ? { ...x, status: next } : x)); setStatusMessage(`${d.name} is now ${next}.`); }}
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold cursor-pointer ${d.status === "On Duty" ? "bg-emerald-500 text-white" : "bg-amber-500 text-white"}`}>{d.status}</button>
                  </div>
                ))}
              </div>
              <button onClick={() => setActiveTab("Staff Accounts & RBAC")} className="mt-4 w-full rounded-xl bg-muted py-2.5 text-xs font-bold cursor-pointer hover:bg-accent">Manage Staff Roster</button>
            </div>
          </div>

          {/* Recent Appointments & Activity Table */}
          <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="font-heading font-bold text-sm text-foreground">Live Clinical Queue &amp; Payout Reconciliation</h3>
                <p className="text-xs text-muted-foreground">Real-time status of patients currently checking in or completing checkout.</p>
              </div>
              <div className="flex gap-2">
                <input
                  type="search"
                  placeholder="Search queue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-muted text-xs px-3 py-2 rounded-lg border border-transparent focus:border-primary focus:outline-none"
                />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-muted text-xs px-2 py-2 rounded-lg cursor-pointer">
                  <option value="time">Sort: Time</option><option value="name">Sort: Name</option><option value="amount">Sort: Amount</option>
                </select>
              </div>
            </div>
            <ul className="divide-y divide-border">
              {filteredQueue.length === 0 && <li className="px-5 py-6 text-xs text-muted-foreground text-center">No queue entries match your search.</li>}
              {filteredQueue.map((row) => (
                <li key={row.id} className="px-5 py-3 text-xs text-foreground flex flex-wrap items-center justify-between gap-2">
                  <span><strong>{row.name}</strong> — {row.doctor} ({row.specialty}) • {row.timeSlot}<br />
                    <span className="text-muted-foreground">{row.clinicalStatus} • {row.paymentStatus} • ₹{row.paymentAmount.toLocaleString("en-IN")}</span></span>
                  <span className="flex gap-1.5">
                    {row.clinicalStatus === "Confirmed" && <button className="px-2 py-1 bg-muted rounded font-bold cursor-pointer" onClick={() => { setQueueData(queueData.map((x) => x.id === row.id ? { ...x, clinicalStatus: "Checked In" } : x)); setStatusMessage(`${row.name} checked in.`); }}>Check In</button>}
                    {row.clinicalStatus === "Checked In" && <button className="px-2 py-1 bg-muted rounded font-bold cursor-pointer" onClick={() => { setQueueData(queueData.map((x) => x.id === row.id ? { ...x, clinicalStatus: "Completed" } : x)); setStatusMessage(`${row.name} consultation completed.`); }}>Complete</button>}
                    {row.paymentStatus === "Pending Checkout" && <button className="px-2 py-1 bg-muted rounded font-bold cursor-pointer" onClick={() => { setQueueData(queueData.map((x) => x.id === row.id ? { ...x, paymentStatus: "Paid" } : x)); setStatusMessage(`Payment of ₹${row.paymentAmount} collected from ${row.name}.`); }}>Collect ₹{row.paymentAmount}</button>}
                    <button className="px-2 py-1 bg-muted rounded font-bold text-destructive cursor-pointer" onClick={() => { setQueueData(queueData.filter((x) => x.id !== row.id)); setStatusMessage(`${row.name} removed from queue.`); }}>Remove</button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
