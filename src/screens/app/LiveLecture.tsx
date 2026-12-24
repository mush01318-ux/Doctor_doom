import { useState } from 'react';
import { Icon } from '@iconify/react';

// Live Lecture: live + upcoming clinic lectures. Thumbnail is the standard
// project icon (lucide:video, same as the Home quick-service tile) rendered
// as inline SVG via Iconify — no external images. Demo join/remind only;
// streaming connects with the backend later.
const LECTURES = [
  { id: 'live-1', title: 'Managing Rheumatoid Arthritis Day to Day', speaker: 'Dr. Sarah Jenkins', when: 'Live now', live: true, detail: 'Rheumatology • 45 min • Q&A at the end' },
  { id: 'up-1', title: 'Knee Strengthening Exercises at Home', speaker: 'Dr. Emily Ross', when: 'Today, 5:00 PM', live: false, detail: 'Physiotherapy • 30 min' },
  { id: 'up-2', title: 'Preparing for Knee Replacement Surgery', speaker: 'Dr. Marcus Vance', when: 'Tomorrow, 11:00 AM', live: false, detail: 'Orthopaedics • 40 min' },
  { id: 'up-3', title: 'Understanding Your X-Ray & Lab Reports', speaker: 'Dr. Alexander Mercer', when: 'Fri, 4:00 PM', live: false, detail: 'Rheumatology & Orthopaedics • 35 min' },
];

export default function LiveLecture({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [reminded, setReminded] = useState<string[]>([]);
  const toggleRemind = (id: string, title: string) => {
    setReminded(r => r.includes(id) ? r.filter(x => x !== id) : [...r, id]);
    toast(reminded.includes(id) ? `Reminder removed for ${title}` : `Reminder set for ${title}`);
  };
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="bg-card px-5 py-4 border-b border-border shadow-sm flex items-center gap-3">
          <button onClick={() => onNavigate('home')} aria-label="Back"
            className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-primary transition-colors cursor-pointer shrink-0">
            <Icon icon="lucide:arrow-left" className="text-lg" />
          </button>
          <div>
            <h1 className="text-base font-heading font-bold text-foreground">Live Lecture</h1>
            <p className="text-[10px] text-muted-foreground">Live and upcoming sessions on arthritis, joint health and rehab</p>
          </div>
        </div>

        <div className="px-5 mt-6 space-y-3">
          {LECTURES.map(l => (
            <div key={l.id} className="bg-card border border-border rounded-xl p-3.5 shadow-sm flex gap-3">
              {/* Standard project SVG icon as thumbnail */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <Icon icon="lucide:video" className="text-3xl" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {l.live
                    ? <span className="bg-destructive text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1"><span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>LIVE</span>
                    : <span className="bg-accent text-accent-foreground text-[9px] font-bold px-1.5 py-0.5 rounded">Upcoming</span>}
                  <span className="text-[10px] text-muted-foreground font-semibold">{l.when}</span>
                </div>
                <h3 className="text-xs font-bold text-foreground mt-1 leading-tight">{l.title}</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">{l.speaker}</p>
                <p className="text-[10px] text-muted-foreground">{l.detail}</p>
                <div className="mt-2">
                  {l.live
                    ? <button data-guide="lecture-join" onClick={() => toast(`Joining “${l.title}” (demo stream)`)}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer">
                        <Icon icon="lucide:video" className="text-sm" /><span>Join Live</span>
                      </button>
                    : <button onClick={() => toggleRemind(l.id, l.title)}
                        className="bg-muted hover:bg-accent text-foreground text-xs font-semibold py-1.5 px-3 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer">
                        <Icon icon="lucide:bell" className="text-sm" /><span>{reminded.includes(l.id) ? 'Reminder Set ✓' : 'Remind Me'}</span>
                      </button>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 mt-6">
          <div className="bg-muted/40 border border-border rounded-xl p-4 flex gap-3 items-start">
            <Icon icon="lucide:info" className="text-tertiary text-lg shrink-0 mt-0.5" />
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Lectures are educational and do not replace personal medical advice. For urgent concerns, contact the clinic directly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
