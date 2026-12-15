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

  // Mock Data for Queue Table
  const [queueData] = useState<PatientQueueItem[]>([
    {
      id: "1",
      name: "Alexander Mercer",
      doctor: "Dr. Sarah Jenkins",
      specialty: "Cardiology",
      timeSlot: "Tomorrow, 10:30 AM",
      paymentStatus: "Paid",
      paymentAmount: 150.0,
      clinicalStatus: "Confirmed",
    },
    {
      id: "2",
      name: "Eleanor Vance",
      doctor: "Dr. Marcus Vance",
      specialty: "Pediatrics",
      timeSlot: "Today, 02:15 PM",
      paymentStatus: "Pending Checkout",
      paymentAmount: 120.0,
      clinicalStatus: "Checked In",
    },
    {
      id: "3",
      name: "Marcus Sterling",
      doctor: "Dr. Sarah Jenkins",
      specialty: "Cardiology",
      timeSlot: "Today, 09:00 AM",
      paymentStatus: "Paid",
      paymentAmount: 150.0,
      clinicalStatus: "Completed",
    },
  ]);

  // Mock Data for Alerts
  const [alerts] = useState<AlertItem[]>([
    {
      id: "1",
      type: "critical",
      title: "Critical Stock Level: Lipitor 10mg",
      description: "Only 15 units remaining in the central pharmacy vault.",
      actionText: "Action Required",
    },
    {
      id: "2",
      type: "warning",
      title: "Dr. Jenkins Appointment Delay",
      description: "Cardiac consultations running 15 mins behind schedule today.",
      actionText: "Staff Notified",
    },
    {
      id: "3",
      type: "info",
      title: "Server Backup Successful",
      description: "All patient clinical records securely archived to HIPAA cloud vault.",
    },
  ]);

  // Filtered Queue Data
  const filteredQueue = useMemo(() => {
    return queueData.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [queueData, searchQuery]);

  // Chart Data Configuration
  const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Online Booking",
        data: [32, 45, 42, 50, 48, 28],
        borderColor: "#0284c7",
        backgroundColor: "rgba(2, 132, 199, 0.05)",
        borderWidth: 2,
        tension: 0.3,
        fill: true,
      },
      {
        label: "Walk-ins",
        data: [15, 20, 18, 25, 22, 12],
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
              <h2 className="font-heading font-bold text-sm leading-tight text-foreground">CareFlow Pro</h2>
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
            <img
              src="https://randomuser.me/api/portraits/men/85.jpg"
              alt="Admin Profile"
              className="w-9 h-9 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-foreground truncate">Chief Admin Dr. Carter</h4>
              <p className="text-[10px] text-muted-foreground truncate">Super Administrator</p>
            </div>
          </div>
          <button className="w-full py-2 bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all">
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
            <h1 className="font-heading font-bold text-lg text-foreground">Operational Analytics &amp; KPI Dashboard</h1>
            <p className="text-xs text-muted-foreground">Real-time clinic metrics, staff performance, and system alerts.</p>
          </div>

          {/* Actions & Date Filter */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-lg border border-border">
              <Icon icon="lucide:calendar" className="text-muted-foreground text-sm" />
              <span className="text-xs font-medium text-foreground">Today, Oct 12, 2024</span>
            </div>
            <button className="px-3.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:bg-primary/90 flex items-center gap-2 transition-all shadow-sm">
              <Icon icon="lucide:plus" className="text-sm" />
              <span>Schedule Emergency Slot</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6 space-y-6">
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
                  <span className="bg-destructive/10 text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                    3 Critical
                  </span>
                </div>

                <div className="space-y-3">
                  {alerts.map((alert) => (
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
                        {alert.actionText && (
                          <span
                            className={`text-[9px] font-semibold mt-1 inline-block ${
                              alert.type === "critical" ? "text-destructive" : "text-amber-600"
                            }`}
                          >
                            {alert.actionText}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full mt-4 py-2 bg-muted hover:bg-accent text-foreground text-xs font-semibold rounded-lg text-center transition-all">
                View All Alert Logs
              </button>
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
                  type="text"
                  placeholder="Search queue..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <ul className="divide-y divide-border">
              {filteredQueue.map((row: any, i: number) => (
                <li key={i} className="px-5 py-3 text-xs text-foreground">{row.patient ?? row.name ?? JSON.stringify(row)}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
