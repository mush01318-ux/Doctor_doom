import { useState } from 'react';
import { Icon } from '@iconify/react';

type Report = {
  id: string; title: string; type: string; date: string; status: 'Verified' | 'Pending review';
  doctor: string; values: { name: string; value: string; range: string; flag?: 'High' | 'Low' | 'Normal' }[];
  note: string;
};
const REPORTS: Report[] = [
  { id: 'RPT-1042', title: 'Arthritis Panel (RF, Anti-CCP, ESR, CRP)', type: 'Lab Test', date: '10 Oct 2026', status: 'Verified',
    doctor: 'Dr. Sarah Jenkins — Rheumatology',
    values: [
      { name: 'Rheumatoid Factor (RF)', value: '68 IU/mL', range: '< 14 IU/mL', flag: 'High' },
      { name: 'Anti-CCP', value: '120 U/mL', range: '< 20 U/mL', flag: 'High' },
      { name: 'ESR', value: '42 mm/hr', range: '0–20 mm/hr', flag: 'High' },
      { name: 'CRP', value: '18 mg/L', range: '< 5 mg/L', flag: 'High' },
      { name: 'Haemoglobin', value: '13.1 g/dL', range: '13–17 g/dL', flag: 'Normal' },
    ],
    note: 'Inflammatory markers elevated; continue DMARD and review in 6 weeks.' },
  { id: 'RPT-1038', title: 'Knee X-Ray — Right (AP & Lateral)', type: 'Imaging', date: '10 Oct 2026', status: 'Verified',
    doctor: 'Dr. Marcus Vance — Orthopaedics',
    values: [
      { name: 'Joint space narrowing', value: 'Moderate (medial)', range: 'None–mild', flag: 'High' },
      { name: 'Osteophytes', value: 'Present', range: 'Absent', flag: 'High' },
      { name: 'Alignment', value: 'Varus 4°', range: 'Neutral ±2°', flag: 'High' },
    ],
    note: 'Grade 3 osteoarthritis. Physiotherapy, weight management, review for injection options.' },
  { id: 'RPT-1029', title: 'Vitamin D & Calcium Profile', type: 'Lab Test', date: '22 Sep 2026', status: 'Verified',
    doctor: 'Dr. Sarah Jenkins — Rheumatology',
    values: [
      { name: 'Vitamin D (25-OH)', value: '16 ng/mL', range: '30–100 ng/mL', flag: 'Low' },
      { name: 'Serum Calcium', value: '9.2 mg/dL', range: '8.5–10.5 mg/dL', flag: 'Normal' },
      { name: 'PTH', value: '58 pg/mL', range: '15–65 pg/mL', flag: 'Normal' },
    ],
    note: 'Vitamin D deficiency; supplementation started, recheck in 3 months.' },
  { id: 'RPT-1045', title: 'DEXA Bone Density Scan', type: 'Imaging', date: '18 Dec 2026', status: 'Pending review',
    doctor: 'Dr. Marcus Vance — Orthopaedics',
    values: [
      { name: 'Lumbar spine T-score', value: '-1.8', range: '> -1.0', flag: 'Low' },
      { name: 'Femoral neck T-score', value: '-1.4', range: '> -1.0', flag: 'Low' },
    ],
    note: 'Osteopenia range. Doctor review pending.' },
];

export default function Reports({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [selected, setSelected] = useState<Report | null>(null);
  const [uploaded, setUploaded] = useState('');
  if (selected) return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans text-foreground">
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        <button onClick={() => setSelected(null)} className="flex items-center gap-1 text-xs font-bold text-primary cursor-pointer mb-3">
          <Icon icon="lucide:chevron-left" className="text-base" /> Reports &amp; Lab Test Results
        </button>
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-base font-heading font-bold">{selected.title}</h1>
              <p className="text-[11px] text-muted-foreground mt-1">{selected.id} • {selected.type} • {selected.date}</p>
              <p className="text-[11px] text-muted-foreground">{selected.doctor}</p>
            </div>
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${selected.status === 'Verified' ? 'bg-tertiary/10 text-tertiary' : 'bg-yellow-500/10 text-yellow-600'}`}>{selected.status}</span>
          </div>
          <div className="mt-4 divide-y divide-border">
            {selected.values.map(v => (
              <div key={v.name} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                <span className="font-medium">{v.name}</span>
                <span className="text-right">
                  <span className="font-bold">{v.value}</span>
                  <span className="text-muted-foreground"> ({v.range})</span>
                  {v.flag && v.flag !== 'Normal' && <span className="ml-1.5 text-[10px] font-bold text-destructive">{v.flag}</span>}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4 bg-muted/40 border border-border rounded-xl p-3">{selected.note}</p>
          <div className="flex gap-2 mt-4">
            <button onClick={() => toast('Report download started (demo)')}
              className="flex-1 bg-primary text-primary-foreground text-xs font-bold px-4 py-3 rounded-xl cursor-pointer flex items-center justify-center gap-1.5">
              <Icon icon="lucide:download" className="text-sm" /> Download
            </button>
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href)?.catch(() => undefined); toast('Report link copied (demo)'); }}
              className="flex-1 border border-border text-xs font-bold px-4 py-3 rounded-xl cursor-pointer flex items-center justify-center gap-1.5">
              <Icon icon="lucide:share-2" className="text-sm" /> Share
            </button>
          </div>
          <p className="text-[11px] text-muted-foreground mt-3">Use this report as a validating document for allergy / medical-history changes from your Profile.</p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans text-foreground">
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4">
        <button onClick={() => onNavigate('profile')} className="flex items-center gap-1 text-xs font-bold text-primary cursor-pointer mb-3">
          <Icon icon="lucide:chevron-left" className="text-base" /> My Profile
        </button>
        <h1 className="text-lg font-heading font-bold">Reports &amp; Lab Test Results</h1>
        <p className="text-xs text-muted-foreground mt-1 mb-4">Your verified clinic reports. Attach them as validating documents when updating allergies or medical history.</p>
        <button onClick={() => onNavigate('scans')}
          className="w-full box-border text-left bg-card border border-border rounded-2xl p-4 shadow-sm mb-4 cursor-pointer flex items-center justify-between gap-3">
          <span className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0"><Icon icon="lucide:scan" className="text-lg" /></span>
            <span className="min-w-0"><span className="block text-sm font-bold">X-Ray &amp; Scan Reports</span>
            <span className="block text-[11px] text-muted-foreground">X-ray, CT, MRI and ultrasound</span></span>
          </span>
          <Icon icon="lucide:chevron-right" className="text-sm text-muted-foreground shrink-0" />
        </button>
        <div className="space-y-3">
          {REPORTS.map(r => (
            <button key={r.id} onClick={() => setSelected(r)}
              className="w-full text-left bg-card border border-border rounded-2xl p-4 shadow-sm hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon icon={r.type === 'Imaging' ? 'lucide:scan' : 'lucide:flask-conical'} className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">{r.title}</p>
                    <p className="text-[11px] text-muted-foreground">{r.type} • {r.date} • {r.id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${r.status === 'Verified' ? 'bg-tertiary/10 text-tertiary' : 'bg-yellow-500/10 text-yellow-600'}`}>{r.status}</span>
              </div>
            </button>
          ))}
        </div>
        <label className="mt-5 flex items-center gap-2 text-xs font-semibold cursor-pointer border border-dashed border-border rounded-2xl px-4 py-4 bg-card">
          <Icon icon="lucide:file-up" className="text-lg shrink-0" />
          <span className="truncate">{uploaded || 'Upload a report / validating document'}</span>
          <input type="file" accept=".pdf,image/*" className="hidden" aria-label="Upload report"
            onChange={(e) => { const n = e.target.files?.[0]?.name || ''; setUploaded(n); if (n) toast('Document uploaded — pending staff verification'); }} />
        </label>
      </div>
    </div>
  );
}
