import { Icon } from '@iconify/react';
import { useScreenInteractions, type ScreenKey } from './interactions';

// Converted faithfully from the supplied updated sample UI (6-e0de9488.html).
export default function DailyDigest({ onNavigate }: { onNavigate: (s: ScreenKey) => void }) {
  const { toast, handleClick, handleInput, handleChange } = useScreenInteractions(onNavigate);
  return (
    <div onClick={handleClick} onInput={handleInput} onChange={handleChange}>
<div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
  {/* Scrollable Feed */}
  <div className="flex-1 overflow-y-auto pb-24 scroll-smooth">
    {/* Mock Mobile Status Bar */}
    <div className="w-full flex justify-between items-center text-xs text-muted-foreground font-sans px-5 pt-3 pb-2 bg-card sticky top-0 z-50">
      <span className="font-semibold">09:41</span>
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-muted px-2 py-0.5 rounded-full text-[10px] font-semibold text-foreground border border-border cursor-pointer hover:bg-accent transition-all">
          <Icon icon="lucide:globe" className="text-xs" />
          <span>EN</span>
          <Icon icon="lucide:chevron-down" className="text-[8px]" />
        </div>
        <div className="flex items-center gap-1.5">
          <Icon icon="lucide:signal" className="text-sm" />
          <Icon icon="lucide:wifi" className="text-sm" />
          <Icon icon="lucide:battery" className="text-sm" />
        </div>
      </div>
    </div>

    {/* Feed Header */}
    <div className="bg-card px-5 pt-4 pb-5 border-b border-border shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-heading font-bold text-foreground">Daily Digest</h1>
          <p className="text-xs text-muted-foreground">Your personalized wellness &amp; clinical feed</p>
        </div>
        <div className="relative w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground cursor-pointer hover:bg-accent hover:text-primary transition-all">
          <Icon icon="lucide:bell" className="text-lg" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full"></span>
        </div>
      </div>
    </div>

    {/* Daily Activity Section */}
    <div className="px-5 mt-5">
      <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-sm font-heading font-bold text-foreground">Daily Activity</h2>
            <p className="text-[11px] text-muted-foreground">Vitals synced 5 mins ago</p>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
            <Icon icon="lucide:circle-check" className="text-xs" />
            On Track
          </span>
        </div>

        {/* Metric Rings Layout */}
        <div className="grid grid-cols-12 gap-4 items-center">
          {/* Left: Big Step Radial SVG */}
          <div className="col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-28 h-28 flex items-center justify-center">
              {/* SVG Radial Progress */}
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                {/* Background circle */}
                <path className="text-muted/60" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                {/* Foreground circle */}
                <path className="text-primary transition-all duration-500" strokeWidth="3" strokeDasharray="84, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
              </svg>
              {/* Center Text */}
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-lg font-heading font-extrabold text-foreground">8,420</span>
                <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wider">Steps</span>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground mt-2 font-medium">Goal: 10,000 steps</span>
          </div>

          {/* Right: Detailed Metrics List */}
          <div className="col-span-7 space-y-3">
            {/* Calories */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Icon icon="lucide:zap" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Calories</p>
                  <p className="text-xs font-bold text-foreground">450 <span className="text-[9px] font-normal text-muted-foreground">kcal</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-orange-600">75%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 600</p>
              </div>
            </div>

            {/* Distance */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
                  <Icon icon="lucide:map-pin" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Distance</p>
                  <p className="text-xs font-bold text-foreground">5.8 <span className="text-[9px] font-normal text-muted-foreground">km</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-teal-600">72%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 8.0</p>
              </div>
            </div>

            {/* Active Time */}
            <div className="flex items-center justify-between p-2 bg-muted/40 rounded-xl border border-border/40">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                  <Icon icon="lucide:clock" className="text-sm" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground font-medium">Active Time</p>
                  <p className="text-xs font-bold text-foreground">45 <span className="text-[9px] font-normal text-muted-foreground">mins</span></p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-sky-600">90%</p>
                <p className="text-[9px] text-muted-foreground">Goal: 50</p>
              </div>
            </div>
          </div>
        </div>

        {/* Down Arrow Hover Scroll Indicator */}
        <div className="mt-5 pt-3 border-t border-border/60 flex flex-col items-center justify-center text-center group cursor-pointer">
          <p className="text-[10px] text-muted-foreground font-medium group-hover:text-primary transition-colors">Scroll down for clinical posts &amp; promotions</p>
          <div className="mt-1 animate-bounce text-muted-foreground group-hover:text-primary transition-colors">
            <Icon icon="lucide:chevron-down" className="text-sm" />
          </div>
        </div>
      </div>
    </div>

    {/* Platform Promotions */}
    <div className="px-5 mt-6">
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Special Promotions</h3>
      <div className="bg-gradient-to-r from-teal-600 to-teal-800 text-white rounded-2xl p-4 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-card/10 rounded-full -mr-8 -mt-8"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-block bg-teal-500/30 text-teal-100 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Exclusive Offer</div>
          <h4 className="text-sm font-heading font-bold text-white leading-tight">Free Virtual Nutrition Consultation</h4>
          <p className="text-[11px] text-teal-100 leading-relaxed">
            Claim your complimentary 1-on-1 nutrition assessment with our clinical experts this week.
          </p>
          <div className="pt-1 flex items-center justify-between">
            <span className="text-xs font-bold bg-card text-teal-800 px-3 py-1.5 rounded-lg shadow-sm">Claim Voucher</span>
            <span className="text-[10px] text-teal-200">Expires in 3 days</span>
          </div>
        </div>
      </div>
    </div>

    {/* Platform Feeds & Posts */}
    <div className="px-5 mt-6 space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Latest Updates &amp; Articles</h3>

      {/* Post 1 */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 transition-all">
        <div className="aspect-video w-full relative bg-muted">
          <img src="https://uxmagic.blob.core.windows.net/public/agent-images/wellness-post-1-1797663224105-kmls3w069kn.png" alt="Wellness physical therapy session" className="w-full h-full object-cover" width="1536" height="1024" />
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">Clinical Insights</span>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="font-semibold text-foreground">Dr. Sarah Jenkins</span>
            <span>•</span>
            <span>Today</span>
          </div>
          <h4 className="text-sm font-heading font-bold text-foreground leading-tight">Managing Cardiovascular Health Through Daily Activity</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Regular physical exercise is clinical therapy. Taking at least 8,000 steps a day helps reduce arterial stiffness and stabilizes healthy blood pressure levels.
          </p>
          <div className="pt-2 flex items-center justify-between border-t border-muted">
            <button className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
              <span>Read Full Article</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
            <div className="flex items-center gap-3 text-muted-foreground text-xs">
              <button className="flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer">
                <Icon icon="lucide:heart" className="text-sm" />
                <span>42</span>
              </button>
              <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                <Icon icon="lucide:share-2" className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Post 2 */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 transition-all">
        <div className="aspect-video w-full relative bg-muted">
          <img src="https://uxmagic.blob.core.windows.net/public/agent-images/promotion-post-2-1797663264890-wruqhcdp9do.png" alt="Healthy salad bowl on kitchen counter" className="w-full h-full object-cover" width="1536" height="1024" />
          <span className="absolute top-3 left-3 bg-secondary text-secondary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">Nutrition Tips</span>
        </div>
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="font-semibold text-foreground">Nutritionist Team</span>
            <span>•</span>
            <span>Yesterday</span>
          </div>
          <h4 className="text-sm font-heading font-bold text-foreground leading-tight">The Power of Whole Foods: Building Balanced Meals</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            A balanced meal is essential for sustainable metabolic recovery. Learn how to incorporate essential fatty acids, clean proteins, and complex carbohydrates into your daily diet easily.
          </p>
          <div className="pt-2 flex items-center justify-between border-t border-muted">
            <button className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
              <span>Read Full Article</span>
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
            <div className="flex items-center gap-3 text-muted-foreground text-xs">
              <button className="flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer">
                <Icon icon="lucide:heart" className="text-sm" />
                <span>108</span>
              </button>
              <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer">
                <Icon icon="lucide:share-2" className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Sticky Bottom Navigation Bar */}
  <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border py-2 px-4 flex justify-between items-center z-40 shadow-lg">
    {/* Home */}
    <button data-uxm-link="Patient Mobile Home Dashboard" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:house" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Home</span>
    </button>

    {/* Appointment */}
    <button data-uxm-link="Patient Mobile Appointment Booking" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:calendar" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Appointment</span>
    </button>

    {/* Feed / Digest (Active) */}
    <button data-uxm-link="Patient Mobile Feed Digest" className="flex flex-col items-center flex-1 py-1 text-primary cursor-pointer">
      <Icon icon="lucide:newspaper" className="text-xl mb-0.5" />
      <span className="text-[9px] font-bold">Feed</span>
    </button>

    {/* My Orders */}
    <button data-uxm-link="Patient Mobile My Orders" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:shopping-bag" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">My Orders</span>
    </button>

    {/* Profile */}
    <button data-uxm-link="Patient Mobile Profile" className="flex flex-col items-center flex-1 py-1 text-muted-foreground hover:text-primary transition-colors cursor-pointer">
      <Icon icon="lucide:user" className="text-xl mb-0.5" />
      <span className="text-[9px] font-semibold">Profile</span>
    </button>
  </div>
</div>
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
