import { Icon } from '@iconify/react';

interface SplashScreenProps {
  onGetStarted: () => void;
  onLogin?: () => void;
}

export default function SplashScreen({ onGetStarted, onLogin }: SplashScreenProps) {
  return (
    <div className="flex min-h-[calc(100vh-57px)] w-full flex-col bg-[#f8fafc] font-sans text-[#0f172a]">
      {/* Status bar, as in sample */}
      <div className="flex items-center justify-between px-6 pt-4 text-[13px] font-semibold text-slate-500">
        <span>09:41</span>
        <span className="flex items-center gap-1.5">
          <Icon icon="lucide:signal" className="text-sm" />
          <Icon icon="lucide:wifi" className="text-sm" />
          <Icon icon="lucide:battery-medium" className="text-base" />
        </span>
      </div>

      {/* Brand */}
      <div className="mt-14 flex items-center justify-center gap-2.5">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0284c7] text-white shadow-md shadow-sky-600/25">
          <Icon icon="lucide:activity" className="text-2xl" />
        </span>
        <span className="text-[28px] font-extrabold tracking-tight">
          ClinicCare <span className="text-[#0284c7]">Pro</span>
        </span>
      </div>

      {/* Illustration placeholder in sample position/style (offline SVG) */}
      <div className="relative mx-auto mt-8 flex h-[300px] w-[300px] items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-sky-100/70" />
        <div className="absolute bottom-8 h-24 w-[260px] rounded-[100%] bg-sky-200/50" />
        <svg viewBox="0 0 260 240" className="relative z-10 h-[250px] w-[250px]" role="img" aria-label="Doctor illustration">
          <circle cx="70" cy="70" r="16" fill="#7dd3fc" opacity=".8" />
          <path d="M62 70h6l3-7 4 12 3-5h6" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M42 118c-8-10-24-4-24 8 0 11 13 18 24 27 11-9 24-16 24-27 0-12-16-18-24-8z" fill="#38bdf8" opacity=".75" />
          <rect x="28" y="168" width="42" height="48" rx="6" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
          <path d="M36 182h26M36 192h26M36 202h16" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <rect x="92" y="182" width="12" height="42" rx="6" transform="rotate(28 98 203)" fill="#bae6fd" stroke="#7dd3fc" strokeWidth="2" />
          {/* doctor */}
          <path d="M150 226v-78c0-16 12-26 30-26s30 10 30 26v78z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M168 126l12 22 12-22v100h-24z" fill="#e0f2fe" />
          <path d="M176 140h8l-2 62h-4z" fill="#0369a1" />
          <circle cx="180" cy="92" r="27" fill="#f2c9a4" />
          <path d="M153 88c0-20 12-30 27-30s27 10 27 28c-8-12-16-15-27-15s-20 5-27 17z" fill="#4a3226" />
          <path d="M160 108c4 14 12 20 20 20s16-6 20-20c-6 5-13 7-20 7s-14-2-20-7z" fill="#4a3226" />
          <circle cx="170" cy="92" r="2.6" fill="#1e293b" /><circle cx="190" cy="92" r="2.6" fill="#1e293b" />
          <path d="M171 104c5 4 13 4 18 0" stroke="#9a3412" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M150 150c-14-4-24-16-26-32" stroke="#f2c9a4" strokeWidth="11" fill="none" strokeLinecap="round" />
          <path d="M210 152c14 4 22 14 24 28" stroke="#ffffff" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M164 128c0 22 6 34 16 34s16-12 16-34" stroke="#0d9488" strokeWidth="4" fill="none" />
          <circle cx="180" cy="168" r="7" fill="#0d9488" /><circle cx="180" cy="168" r="3" fill="#ccfbf1" />
          <rect x="196" y="168" width="42" height="54" rx="5" transform="rotate(-6 217 195)" fill="#f0f9ff" stroke="#0284c7" strokeWidth="3" />
          <path d="M204 184h28M204 195h28M204 206h18" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="absolute left-8 top-16 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sky-500 shadow-sm"><Icon icon="lucide:shield-plus" /></span>
        <span className="absolute right-7 top-24 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal-500 shadow-sm"><Icon icon="lucide:heart-pulse" /></span>
      </div>

      <section className="px-8 pt-4 text-center">
        <h1 className="text-[32px] font-extrabold leading-[1.15] tracking-tight">
          Your Trusted<br />Clinical Companion
        </h1>
        <p className="mx-auto mt-4 max-w-[320px] text-[15px] leading-relaxed text-slate-500">
          Book appointments, order prescriptions, track health metrics, and connect with your clinic seamlessly.
        </p>
      </section>

      <div className="mt-auto px-6 pb-7 pt-10">
        <div className="mb-7 flex justify-center"><span className="h-1.5 w-9 rounded-full bg-[#0284c7]" /></div>
        <button type="button" onClick={onGetStarted}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0284c7] py-4 text-[17px] font-bold text-white shadow-lg shadow-sky-600/25 transition hover:bg-sky-700">
          Get Started <Icon icon="lucide:arrow-right" className="text-lg" />
        </button>
        <button type="button" onClick={onLogin ?? onGetStarted}
          className="mt-3 w-full rounded-2xl py-2 text-sm font-semibold text-slate-500 transition hover:text-[#0284c7]">
          I already have an account
        </button>
        <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <Icon icon="lucide:shield-check" className="text-teal-600" />
          Secured by ClinicCare Clinical Systems · DPDP compliant
        </p>
      </div>
    </div>
  );
}
