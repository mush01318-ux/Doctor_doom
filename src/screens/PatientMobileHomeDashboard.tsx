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

import { useState } from "react";
import { Icon } from "@iconify/react";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("home");
  const [notificationsCount, setNotificationsCount] = useState(1);
  const [statusMessage, setStatusMessage] = useState("");

  const handleNotificationClick = () => {
    setNotificationsCount(0);
    setStatusMessage("Notifications cleared.");
  };

  const handleQuickAction = (actionName: string) => {
    setStatusMessage(`Opening ${actionName}…`);
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      {statusMessage && (<div className="mx-5 mt-3 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground">{statusMessage}</div>)}
      {/* Scrollable Feed */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Mock Mobile Status Bar */}
        <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-5 pt-3 pb-2 bg-card sticky top-0 z-50">
          <span className="font-semibold">09:41</span>
          <div className="flex items-center gap-1.5">
            <Icon icon="lucide:signal" className="text-sm" />
            <Icon icon="lucide:wifi" className="text-sm" />
            <Icon icon="lucide:battery" className="text-sm" />
          </div>
        </div>

        {/* Patient Header */}
        <div className="bg-card px-5 pt-4 pb-5 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Aarav Sharma Profile"
                className="w-11 h-11 rounded-full border-2 border-primary object-cover"
              />
              <div>
                <p className="text-xs text-muted-foreground font-medium">Welcome back,</p>
                <h2 className="text-base font-heading font-bold text-foreground">Aarav Sharma</h2>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <button
                onClick={handleNotificationClick}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative hover:bg-accent hover:text-primary transition-colors cursor-pointer"
              >
                <Icon icon="lucide:bell" className="text-lg" />
                {notificationsCount > 0 && (
                  <span className="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
                )}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-4 relative">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-muted-foreground">
              <Icon icon="lucide:search" className="text-lg" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctors, medicines, guides..."
              className="w-full bg-muted border border-transparent focus:border-primary focus:bg-card rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium text-foreground placeholder-muted-foreground focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Active Banners (Dynamic Feed) */}
        <div className="px-5 mt-5 space-y-4">
          {/* Active Appointment Status Banner */}
          <div className="bg-accent text-accent-foreground p-4 rounded-xl border border-primary/20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 rounded-full -mr-4 -mt-4"></div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-accent-foreground flex items-center gap-1">
                <Icon icon="lucide:calendar-check" className="text-xs" />
                Upcoming Appointment
              </span>
              <span className="bg-primary text-primary-foreground text-[9px] font-bold px-2 py-0.5 rounded-full">Confirmed</span>
            </div>
            <h3 className="text-sm font-heading font-bold text-foreground">Dr. Priya Nair</h3>
            <p className="text-xs text-accent-foreground mt-0.5">Cardiology Clinic • Today, 2:30 PM</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => handleQuickAction("Appointment Details")}
                className="bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>View Details</span>
                <Icon icon="lucide:chevron-right" className="text-xs" />
              </button>
              <button
                onClick={() => handleQuickAction("Reschedule Appointment")}
                className="bg-card/85 hover:bg-card text-foreground border border-border text-xs font-medium py-1.5 px-3 rounded-lg transition-all cursor-pointer"
              >
                Reschedule
              </button>
            </div>
          </div>

          {/* Active Order Status Banner */}
          <div className="bg-card p-4 rounded-xl border border-border shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary flex items-center gap-1">
                <Icon icon="lucide:truck" className="text-xs" />
                Medicine Order Status
              </span>
              <span className="text-secondary font-semibold text-xs">Out for Delivery</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-xs font-bold text-foreground">Order #CF-8924</h4>
                <p className="text-[11px] text-muted-foreground mt-0.5">3 Prescribed Items • Total ₹1,250</p>
              </div>
              <button
                onClick={() => handleQuickAction("Live Tracking")}
                className="flex items-center gap-1 bg-secondary/10 text-secondary-foreground text-[10px] font-bold px-2 py-1 rounded-md cursor-pointer hover:bg-secondary/20 transition-colors"
              >
                <Icon icon="lucide:circle-check" className="text-xs" />
                Track Live
              </button>
            </div>
            {/* Simple progress stepper */}
            <div className="mt-3.5 flex items-center justify-between gap-1">
              <div className="h-1 flex-1 bg-secondary rounded-full"></div>
              <div className="h-1 flex-1 bg-secondary rounded-full"></div>
              <div className="h-1 flex-1 bg-secondary rounded-full"></div>
              <div className="h-1 flex-1 bg-secondary rounded-full"></div>
              <div className="h-1 flex-1 bg-muted rounded-full"></div>
            </div>
            <div className="flex justify-between text-[9px] text-muted-foreground mt-1.5 font-medium">
              <span>Placed</span>
              <span>Packed</span>
              <span>Dispatched</span>
              <span className="text-secondary font-bold">On the Way</span>
              <span>Delivered</span>
            </div>
          </div>
        </div>

        {/* Quick Action Tiles Grid */}
        <div className="px-5 mt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Quick Services</h3>
          <div className="grid grid-cols-3 gap-2.5">
            {/* Book Appointment */}
            <button
              onClick={() => handleQuickAction("Book Appointment")}
              className="bg-card hover:bg-accent/30 border border-primary/25 rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:calendar-plus" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Book Appointment</span>
            </button>

            {/* My Appointments */}
            <button
              onClick={() => handleQuickAction("My Appointments")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:calendar" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">My Appointments</span>
            </button>

            {/* Order Medicine */}
            <button
              onClick={() => handleQuickAction("Order Medicine")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:pill" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Order Medicine</span>
            </button>

            {/* My Orders */}
            <button
              onClick={() => handleQuickAction("My Orders")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:shopping-bag" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">My Orders</span>
            </button>

            {/* Live My Lecture */}
            <button
              onClick={() => handleQuickAction("Live Lecture")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:video" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Live Lecture</span>
            </button>

            {/* My Prescription */}
            <button
              onClick={() => handleQuickAction("Prescriptions")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:file-text" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Prescriptions</span>
            </button>

            {/* Daily Activity */}
            <button
              onClick={() => handleQuickAction("Daily Activity")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:activity" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Daily Activity</span>
            </button>

            {/* Health & Safety Guide */}
            <button
              onClick={() => handleQuickAction("Safety Guide")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:shield-alert" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Safety Guide</span>
            </button>

            {/* Useful Tools */}
            <button
              onClick={() => handleQuickAction("Useful Tools")}
              className="bg-card hover:bg-muted/50 border border-border rounded-xl p-3 flex flex-col items-center justify-center text-center shadow-sm transition-all group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-muted text-foreground flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
                <Icon icon="lucide:wrench" className="text-lg" />
              </div>
              <span className="text-[11px] font-semibold text-foreground leading-tight">Useful Tools</span>
            </button>
          </div>
        </div>

        {/* Today's Health Tip Card */}
        <div className="px-5 mt-6">
          <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1">
                <Icon icon="lucide:zap" className="text-xs" />
                Today's Health Tip
              </span>
              <span className="text-[10px] text-muted-foreground">Updated Daily</span>
            </div>
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <h4 className="text-xs font-bold text-foreground leading-tight">Stay Hydrated!</h4>
                <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                  Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.
                </p>
                <button
                  onClick={() => handleQuickAction("Full Hydration Guide")}
                  className="text-primary text-[10px] font-bold mt-2 flex items-center gap-0.5 hover:underline cursor-pointer"
                >
                  <span>Read Full Guide</span>
                  <Icon icon="lucide:arrow-right" className="text-xs" />
                </button>
              </div>
              <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 border border-border">
                <img
                  src="https://uxmagic.blob.core.windows.net/public/agent-images/wellness-tip-1797293780814-ph4xsyf8bxo.png"
                  alt="Hydration wellness tip"
                  className="w-full h-full object-cover"
                  width="1024"
                  height="1024"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Clinical Disclaimer */}
        <div className="px-5 mt-6 mb-4 text-center">
          <div className="bg-muted/50 rounded-lg p-3 border border-border/50">
            <p className="text-[9px] text-muted-foreground leading-relaxed">
              ClinicCare Pro is a secure clinical companion. This dashboard is designed for patient engagement. In case of emergency, please call 112 immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Navigation Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
        {/* Home (Active) */}
        <button
          onClick={() => setActiveTab("home")}
          className={`flex flex-col items-center flex-1 py-1 transition-colors cursor-pointer ${
            activeTab === "home" ? "text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        >
          <Icon icon="lucide:house" className="text-xl mb-0.5" />
          <span className={`text-[9px] ${activeTab === "home" ? "font-bold" : "font-semibold"}`}>Home</span>
        </button>

        {/* Appointment */}
        <button
          onClick={() => setActiveTab("appointment")}
          className={`flex flex-col items-center flex-1 py-1 transition-colors cursor-pointer ${
            activeTab === "appointment" ? "text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        >
          <Icon icon="lucide:calendar" className="text-xl mb-0.5" />
          <span className={`text-[9px] ${activeTab === "appointment" ? "font-bold" : "font-semibold"}`}>Appointment</span>
        </button>

        {/* Medicines */}
        <button
          onClick={() => setActiveTab("medicines")}
          className={`flex flex-col items-center flex-1 py-1 transition-colors cursor-pointer ${
            activeTab === "medicines" ? "text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        >
          <Icon icon="lucide:pill" className="text-xl mb-0.5" />
          <span className={`text-[9px] ${activeTab === "medicines" ? "font-bold" : "font-semibold"}`}>Medicines</span>
        </button>

        {/* My Orders */}
        <button
          onClick={() => setActiveTab("orders")}
          className={`flex flex-col items-center flex-1 py-1 transition-colors cursor-pointer ${
            activeTab === "orders" ? "text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        >
          <Icon icon="lucide:shopping-bag" className="text-xl mb-0.5" />
          <span className={`text-[9px] ${activeTab === "orders" ? "font-bold" : "font-semibold"}`}>My Orders</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab("profile")}
          className={`flex flex-col items-center flex-1 py-1 transition-colors cursor-pointer ${
            activeTab === "profile" ? "text-primary" : "text-muted-foreground hover:text-primary"
          }`}
        >
          <Icon icon="lucide:user" className="text-xl mb-0.5" />
          <span className={`text-[9px] ${activeTab === "profile" ? "font-bold" : "font-semibold"}`}>Profile</span>
        </button>
      </div>
    </div>
  );
}