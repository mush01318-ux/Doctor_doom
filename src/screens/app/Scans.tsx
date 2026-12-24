import { useState } from 'react';
import { Icon } from '@iconify/react';
import { physiotherapyImage } from '../../assets/userImages';
import DigiLockerImport from '../../components/DigiLockerImport';

type Scan = {
  id: string; title: string; modality: 'X-Ray' | 'CT' | 'MRI' | 'Ultrasound' | 'DEXA';
  bodyPart: string; date: string; status: 'Verified' | 'Pending review';
  radiologist: string; impression: string; findings: string[];
};
const SCANS: Scan[] = [
  { id: 'IMG-1038', title: 'Knee X-Ray — Right (AP & Lateral)', modality: 'X-Ray', bodyPart: 'Right knee', date: '10 Oct 2026', status: 'Verified',
    radiologist: 'Dr. Marcus Vance — Orthopaedics', impression: 'Grade 3 osteoarthritis. Physiotherapy, weight management, review for injection options.',
    findings: ['Moderate medial joint space narrowing', 'Osteophytes present', 'Varus alignment 4°'] },
  { id: 'IMG-1045', title: 'DEXA Bone Density Scan', modality: 'DEXA', bodyPart: 'Spine & hip', date: '18 Dec 2026', status: 'Pending review',
    radiologist: 'Dr. Marcus Vance — Orthopaedics', impression: 'Osteopenia range. Doctor review pending.',
    findings: ['Lumbar spine T-score -1.8', 'Femoral neck T-score -1.4'] },
  { id: 'IMG-1033', title: 'MRI Lumbar Spine', modality: 'MRI', bodyPart: 'Lower back', date: '02 Nov 2026', status: 'Verified',
    radiologist: 'Dr. Sarah Jenkins — Rheumatology', impression: 'No sacroiliitis; mild L4-L5 disc bulge without nerve compression.',
    findings: ['Sacroiliac joints normal', 'L4-L5 mild disc bulge', 'No bone marrow oedema'] },
  { id: 'IMG-1027', title: 'Ultrasound — Shoulder', modality: 'Ultrasound', bodyPart: 'Left shoulder', date: '21 Oct 2026', status: 'Verified',
    radiologist: 'Dr. Emily Ross — Physiotherapy', impression: 'Mild rotator-cuff tendinopathy; rehab programme advised.',
    findings: ['Supraspinatus tendinopathy', 'No full-thickness tear', 'Small subacromial fluid'] },
];

export default function Scans({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [selected, setSelected] = useState<Scan | null>(null);
  const [uploaded, setUploaded] = useState('');
  const [zoom, setZoom] = useState(false);
  if (selected) return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans text-foreground">
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 px-4 sm:px-5 pt-4 box-border">
        <button onClick={() => { setSelected(null); setZoom(false); }} className="flex items-center gap-1 text-xs font-bold text-primary cursor-pointer mb-3">
          <Icon icon="lucide:chevron-left" className="text-base" /> X-Ray &amp; Scan Reports
        </button>
        <div className="bg-card border border-border rounded-2xl p-4 sm:p-5 shadow-sm box-border">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-base font-heading font-bold break-words">{selected.title}</h1>
              <p className="text-[11px] text-muted-foreground mt-1 break-words">{selected.id} • {selected.modality} • {selected.bodyPart} • {selected.date}</p>
              <p className="text-[11px] text-muted-foreground break-words">{selected.radiologist}</p>
            </div>
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${selected.status === 'Verified' ? 'bg-tertiary/10 text-tertiary' : 'bg-yellow-500/10 text-yellow-600'}`}>{selected.status}</span>
          </div>
          <button type="button" onClick={() => setZoom(!zoom)} aria-label="Scan image viewer"
            className="mt-4 w-full box-border bg-slate-950 rounded-2xl overflow-hidden border border-border cursor-pointer">
            <img src={physiotherapyImage} alt={`${selected.title} scan image (demo placeholder)`}
              className={`w-full object-contain transition-transform ${zoom ? 'scale-150' : ''}`} />
            <span className="block text-[10px] text-slate-300 py-2 px-3 text-left">Demo image placeholder — tap to {zoom ? 'reset' : 'zoom'}. Original DICOM/report opens from clinic system.</span>
          </button>
          <h2 className="text-xs font-bold mt-4">Impression</h2>
          <p className="text-xs text-muted-foreground mt-1 bg-muted/40 border border-border rounded-xl p-3 break-words">{selected.impression}</p>
          <h2 className="text-xs font-bold mt-4">Findings</h2>
          <ul className="mt-1 space-y-1.5">
            {selected.findings.map(f => <li key={f} className="text-xs text-muted-foreground break-words">• {f}</li>)}
          </ul>
          <div className="flex flex-wrap gap-2 mt-4">
            <button onClick={() => toast('Scan report download started (demo)')}
              className="flex-1 min-w-[120px] bg-primary text-primary-foreground text-xs font-bold px-4 py-3 rounded-xl cursor-pointer flex items-center justify-center gap-1.5">
              <Icon icon="lucide:download" className="text-sm" /> Download
            </button>
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href)?.catch(() => undefined); toast('Scan report link copied (demo)'); }}
              className="flex-1 min-w-[120px] border border-border text-xs font-bold px-4 py-3 rounded-xl cursor-pointer flex items-center justify-center gap-1.5">
              <Icon icon="lucide:share-2" className="text-sm" /> Share
            </button>
          </div>
          <label className="mt-4 flex items-center gap-2 text-xs font-semibold cursor-pointer border border-dashed border-border rounded-2xl px-4 py-3.5 bg-card box-border">
            <Icon icon="lucide:file-up" className="text-lg shrink-0" />
            <span className="truncate">{uploaded || 'Upload a scan / validating document'}</span>
            <input type="file" accept=".pdf,image/*,.dcm" className="hidden" aria-label="Upload scan document"
              onChange={(e) => { const n = e.target.files?.[0]?.name || ''; setUploaded(n); if (n) toast('Document uploaded — pending staff verification'); }} />
          </label>
          <p className="text-[11px] text-muted-foreground mt-3">Use this report as a validating document for allergy / medical-history changes from your Profile.</p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen w-full bg-background flex flex-col font-sans text-foreground">
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 px-4 sm:px-5 pt-4 box-border">
        <button onClick={() => onNavigate('profile')} className="flex items-center gap-1 text-xs font-bold text-primary cursor-pointer mb-3">
          <Icon icon="lucide:chevron-left" className="text-base" /> My Profile
        </button>
        <h1 className="text-lg font-heading font-bold">X-Ray &amp; Scan Reports</h1>
        <p className="text-xs text-muted-foreground mt-1 mb-4">Your X-ray, CT, MRI and ultrasound reports with radiologist impression.</p>
        <div className="space-y-3">
          {SCANS.map(r => (
            <button key={r.id} onClick={() => setSelected(r)}
              className="w-full box-border text-left bg-card border border-border rounded-2xl p-4 shadow-sm hover:bg-muted/20 transition-colors cursor-pointer">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon icon="lucide:scan" className="text-lg" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold break-words">{r.title}</p>
                    <p className="text-[11px] text-muted-foreground break-words">{r.modality} • {r.bodyPart} • {r.date} • {r.id}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 ${r.status === 'Verified' ? 'bg-tertiary/10 text-tertiary' : 'bg-yellow-500/10 text-yellow-600'}`}>{r.status}</span>
              </div>
            </button>
          ))}
        </div>
        <label className="mt-5 flex items-center gap-2 text-xs font-semibold cursor-pointer border border-dashed border-border rounded-2xl px-4 py-4 bg-card box-border">
          <Icon icon="lucide:file-up" className="text-lg shrink-0" />
          <span className="truncate">{uploaded || 'Upload a scan / validating document'}</span>
          <input type="file" accept=".pdf,image/*,.dcm" className="hidden" aria-label="Upload scan document"
            onChange={(e) => { const n = e.target.files?.[0]?.name || ''; setUploaded(n); if (n) toast('Document uploaded — pending staff verification'); }} />
        </label>
        <div className="mt-2"><DigiLockerImport toast={toast} onImport={(n)=>setUploaded(n)} /></div>
      </div>
    </div>
  );
}
