import { useState } from 'react';
import { Icon } from '@iconify/react';
import { GUIDE_PENDING_KEY } from '../../components/CoachGuide';

// First-login onboarding guide: feature intro, profile capture, language and
// biometric choices. Local-state mock — profile data persists in
// localStorage and is reflected in Profile; backend profile sync later.
// Shown once after first OTP login (flag below); replayable from Settings.
export const ONBOARDED_KEY = 'careflow_onboarded';
export const PROFILE_KEY = 'careflow_profile';

const FEATURES = [
  { icon: 'lucide:calendar', title: 'Appointments', sub: 'Book rheumatology, orthopaedics and physio visits' },
  { icon: 'lucide:pill', title: 'Medicine Store', sub: 'Order joint medicines, calcium and vitamin D' },
  { icon: 'lucide:video', title: 'Live Lectures', sub: 'Join live sessions on arthritis and joint health' },
  { icon: 'lucide:message-circle', title: 'Raise Query with Staff', sub: 'Message the clinic support team' },
  { icon: 'lucide:newspaper', title: 'Feed', sub: 'Joint, bone and mobility tips and clinic updates' },
];
const BLOOD = ['O-Positive', 'O-Negative', 'A-Positive', 'A-Negative', 'B-Positive', 'B-Negative', 'AB-Positive', 'AB-Negative'];
const inputCls = 'mt-1 w-full bg-muted border border-border rounded-xl px-3 py-2.5 text-xs text-foreground outline-none focus:border-primary';
const labelCls = 'text-[11px] font-bold text-foreground';

export default function Onboarding({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Alex Carter');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [blood, setBlood] = useState('O-Positive');
  const [allergies, setAllergies] = useState('');
  const [history, setHistory] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [lang, setLang] = useState<'EN' | 'HI'>(() => localStorage.getItem('careflow_web_lang') === 'HI' ? 'HI' : 'EN');
  const [biometric, setBiometric] = useState(() => localStorage.getItem('careflow_biometric_enabled') !== 'false');
  const steps = 4;

  const chooseLang = (n: 'EN' | 'HI') => {
    setLang(n);
    localStorage.setItem('careflow_web_lang', n);
    window.dispatchEvent(new Event('careflow-lang'));
  };
  const finish = (save: boolean) => {
    if (save) {
      localStorage.setItem(PROFILE_KEY, JSON.stringify({
        name: name.trim() || 'Alex Carter', dob, gender, bloodGroup: blood,
        allergies: allergies.split(',').map(s => s.trim()).filter(Boolean),
        medicalHistory: history.split(',').map(s => s.trim()).filter(Boolean),
        emergencyName: emergencyName.trim(), emergencyPhone: emergencyPhone.trim(),
      }));
      localStorage.setItem('careflow_biometric_enabled', String(biometric));
    }
    localStorage.setItem(ONBOARDED_KEY, '1');
    // Profile-fill wizard done -> visual coach-mark guide over the real screens.
    localStorage.setItem(GUIDE_PENDING_KEY, '1');
    toast(save ? 'Profile saved — welcome to CareFlow' : 'Welcome to CareFlow');
    onNavigate('home');
  };

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground p-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-muted-foreground">Step {step + 1} of {steps}</span>
        <button onClick={() => finish(false)} className="text-xs font-bold text-primary hover:underline cursor-pointer">Skip</button>
      </div>
      <div className="flex items-center justify-center gap-2 mt-4" aria-label="Onboarding progress">
        {Array.from({ length: steps }).map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-primary' : 'w-2 bg-muted'}`}></span>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto mt-6">
        {step === 0 && (
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Welcome to CareFlow</h1>
            <p className="text-sm text-muted-foreground mt-2">Your rheumatology and orthopaedics care, joint medicines, X-ray reports and rehab plan in one place. Here is what you can do:</p>
            <div className="mt-5 space-y-3">
              {FEATURES.map(f => (
                <div key={f.title} className="bg-card border border-border rounded-xl p-3.5 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon icon={f.icon} className="text-lg" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">{f.title}</p>
                    <p className="text-[11px] text-muted-foreground">{f.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Your Preferences</h1>
            <p className="text-sm text-muted-foreground mt-2">Choose your language and how you unlock the app.</p>
            <div className="mt-5 space-y-4">
              <div>
                <p className={labelCls}>App Language</p>
                <div className="flex gap-2 mt-2">
                  {(['EN', 'HI'] as const).map(n => (
                    <button key={n} onClick={() => chooseLang(n)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border cursor-pointer transition-all ${lang === n ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border'}`}>
                      {n === 'EN' ? 'English' : 'हिन्दी'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="bg-card border border-border rounded-xl p-3.5 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-foreground">Face ID / Fingerprint</p>
                  <p className="text-[10px] text-muted-foreground">{biometric ? 'Use biometrics to unlock the app' : 'Off: opens with existing session, no biometric gate'}</p>
                </div>
                <button type="button" role="switch" aria-checked={biometric} aria-label="Face ID / Fingerprint"
                  onClick={() => setBiometric(!biometric)}
                  className={`w-9 h-5.5 ${biometric ? 'bg-primary justify-end' : 'bg-muted justify-start'} rounded-full relative p-0.5 cursor-pointer flex items-center transition-all shrink-0`}>
                  <div className="w-4.5 h-4.5 bg-card rounded-full shadow-sm"></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Your Profile</h1>
            <p className="text-sm text-muted-foreground mt-2">This helps your clinic team care for you. You can update it later.</p>
            <div className="mt-5 space-y-3">
              <div><label className={labelCls} htmlFor="ob-name">Full Name</label>
                <input id="ob-name" value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" aria-label="Full Name" className={inputCls} /></div>
              <div><label className={labelCls} htmlFor="ob-dob">Date of Birth</label>
                <input id="ob-dob" type="date" value={dob} onChange={e => setDob(e.target.value)} aria-label="Date of Birth" className={inputCls} /></div>
              <div><label className={labelCls} htmlFor="ob-gender">Gender</label>
                <select id="ob-gender" value={gender} onChange={e => setGender(e.target.value)} aria-label="Gender" className={`${inputCls} cursor-pointer font-semibold`}>
                  <option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option>
                </select></div>
              <div><label className={labelCls} htmlFor="ob-blood">Blood Group</label>
                <select id="ob-blood" value={blood} onChange={e => setBlood(e.target.value)} aria-label="Blood Group" className={`${inputCls} cursor-pointer font-semibold`}>
                  {BLOOD.map(b => <option key={b}>{b}</option>)}
                </select></div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Health & Emergency</h1>
            <p className="text-sm text-muted-foreground mt-2">Allergies and history appear in your Profile. Separate entries with commas.</p>
            <div className="mt-5 space-y-3">
              <div><label className={labelCls} htmlFor="ob-allergies">Allergies</label>
                <input id="ob-allergies" value={allergies} onChange={e => setAllergies(e.target.value)} placeholder="e.g. Penicillin, Ibuprofen" aria-label="Allergies" className={inputCls} /></div>
              <div><label className={labelCls} htmlFor="ob-history">Medical History</label>
                <input id="ob-history" value={history} onChange={e => setHistory(e.target.value)} placeholder="e.g. Rheumatoid Arthritis, Knee Osteoarthritis" aria-label="Medical History" className={inputCls} /></div>
              <div><label className={labelCls} htmlFor="ob-em-name">Emergency Contact Name</label>
                <input id="ob-em-name" value={emergencyName} onChange={e => setEmergencyName(e.target.value)} placeholder="Emergency Contact Name" aria-label="Emergency Contact Name" className={inputCls} /></div>
              <div><label className={labelCls} htmlFor="ob-em-phone">Emergency Contact Phone</label>
                <input id="ob-em-phone" type="tel" value={emergencyPhone} onChange={e => setEmergencyPhone(e.target.value)} placeholder="Emergency Contact Phone" aria-label="Emergency Contact Phone" className={inputCls} /></div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-6">
        {step > 0 && (
          <button onClick={() => setStep(step - 1)}
            className="flex-1 bg-muted hover:bg-accent text-foreground text-xs font-bold py-3 rounded-xl cursor-pointer transition-all">Back</button>
        )}
        {step < steps - 1
          ? <button onClick={() => setStep(step + 1)}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-3 rounded-xl cursor-pointer transition-all">Next</button>
          : <button onClick={() => finish(true)}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-3 rounded-xl cursor-pointer transition-all">Finish</button>}
      </div>
    </div>
  );
}
