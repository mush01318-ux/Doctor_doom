import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import type { Lang } from '../i18n';

// Visual coach-mark guide over the actual app screens. Each step navigates
// to a screen, spotlights the element tagged data-guide="<id>" (scrolling it
// into view) and explains what to fill/add there. A step whose target never
// appears is skipped automatically. Text is rendered directly in EN/HI, so
// the root is marked data-no-i18n (see applyTranslations in i18n.ts).
export const GUIDE_PENDING_KEY = 'careflow_guide_pending';
export const GUIDE_EVENT = 'careflow-guide';

type Step = {
  screen: string;
  target: string;
  title: Record<Lang, string>;
  body: Record<Lang, string>;
};

const STEPS: Step[] = [
  {
    screen: 'profile', target: 'profile-allergies',
    title: { EN: 'Add your allergies', HI: 'अपनी एलर्जी जोड़ें' },
    body: {
      EN: 'Tap Active Allergies, type each allergy (e.g. Penicillin, Ibuprofen), pick its severity — Mild, Moderate or Severe — and tap Add. Your clinic team sees this before prescribing.',
      HI: 'सक्रिय एलर्जी पर टैप करें, हर एलर्जी लिखें (जैसे पेनिसिलिन, इबुप्रोफ़ेन), उसकी गंभीरता चुनें — हल्की, मध्यम या गंभीर — और जोड़ें पर टैप करें। दवा लिखने से पहले आपकी क्लिनिक टीम यह देखती है।',
    },
  },
  {
    screen: 'profile', target: 'profile-history',
    title: { EN: 'Add your medical history', HI: 'अपना चिकित्सा इतिहास जोड़ें' },
    body: {
      EN: 'Tap Medical History and add past conditions (e.g. Rheumatoid Arthritis, Knee Osteoarthritis) with a short detail such as the year. This helps your doctor plan safe treatment.',
      HI: 'चिकित्सा इतिहास पर टैप करें और पिछली स्थितियाँ (जैसे रूमेटॉइड गठिया, घुटने का ऑस्टियोआर्थराइटिस) वर्ष जैसे संक्षिप्त विवरण के साथ जोड़ें। इससे आपके डॉक्टर को सुरक्षित उपचार की योजना बनाने में मदद मिलती है।',
    },
  },
  {
    screen: 'appointments', target: 'appt-new',
    title: { EN: 'Book an appointment', HI: 'अपॉइंटमेंट बुक करें' },
    body: {
      EN: 'Tap New Appointment, choose a rheumatologist, orthopaedic surgeon or physiotherapist, date and time slot, fill in your name, phone number and reason for visit, then confirm. Your visit appears under My Appointments.',
      HI: 'नया अपॉइंटमेंट पर टैप करें, रुमेटोलॉजिस्ट, ऑर्थोपेडिक सर्जन या फ़िज़ियोथेरेपिस्ट, तारीख और समय चुनें, अपना नाम, फ़ोन नंबर और विज़िट का कारण भरें, फिर पुष्टि करें। आपकी विज़िट मेरे अपॉइंटमेंट में दिखेगी।',
    },
  },
  {
    screen: 'medicine', target: 'medicine-add-cart',
    title: { EN: 'Order medicines', HI: 'दवाएँ ऑर्डर करें' },
    body: {
      EN: 'In the Medicine Store, tap Add to Cart on the medicine you need. Items marked "Prescription required" are checked at checkout. Track the order from My Orders.',
      HI: 'दवा स्टोर में ज़रूरी दवा पर कार्ट में जोड़ें पर टैप करें। "प्रिस्क्रिप्शन आवश्यक" वाली दवाओं की जाँच चेकआउट पर होती है। मेरे ऑर्डर से ऑर्डर ट्रैक करें।',
    },
  },
  {
    screen: 'query', target: 'query-form',
    title: { EN: 'Raise a query with staff', HI: 'स्टाफ से प्रश्न पूछें' },
    body: {
      EN: 'Pick a category, write a short subject and describe your question, then tap Submit Query. Clinic staff reply in the thread below — no phone call needed.',
      HI: 'श्रेणी चुनें, संक्षिप्त विषय लिखें और अपना प्रश्न बताएँ, फिर प्रश्न भेजें पर टैप करें। क्लिनिक स्टाफ नीचे थ्रेड में उत्तर देते हैं — फ़ोन कॉल की ज़रूरत नहीं।',
    },
  },
  {
    screen: 'lecture', target: 'lecture-join',
    title: { EN: 'Join a live lecture', HI: 'लाइव व्याख्यान से जुड़ें' },
    body: {
      EN: 'When a session on arthritis, joint health or rehab is live, tap Join Live to watch and ask questions at the end. For upcoming sessions, tap Remind Me so you do not miss them.',
      HI: 'जब गठिया, जोड़ स्वास्थ्य या पुनर्वास पर सत्र लाइव हो, देखने और अंत में प्रश्न पूछने के लिए लाइव जुड़ें पर टैप करें। आगामी सत्रों के लिए मुझे याद दिलाएँ पर टैप करें ताकि आप उन्हें न चूकें।',
    },
  },
];

const LABELS: Record<Lang, { skip: string; back: string; next: string; done: string; of: string }> = {
  EN: { skip: 'Skip', back: 'Back', next: 'Next', done: 'Done', of: 'of' },
  HI: { skip: 'छोड़ें', back: 'वापस', next: 'आगे', done: 'समाप्त', of: '/' },
};

export default function CoachGuide({ lang, onNavigate, onClose }: {
  lang: Lang;
  onNavigate: (s: string) => void;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const dirRef = useRef(1);
  const step = STEPS[index];
  const labels = LABELS[lang];

  const go = (next: number) => {
    if (next < 0) return;
    if (next >= STEPS.length) { onClose(); return; }
    dirRef.current = next > index ? 1 : -1;
    setRect(null);
    setIndex(next);
  };

  // Navigate to the step's screen, then locate + spotlight its target.
  // Poll briefly for render; if it never appears, skip in travel direction.
  useEffect(() => {
    onNavigate(step.screen);
    let tries = 0;
    let timer = 0;
    const locate = () => {
      const el = document.querySelector<HTMLElement>(`[data-guide="${step.target}"]`);
      if (el && el.offsetParent !== null) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        timer = window.setTimeout(() => setRect(el.getBoundingClientRect()), 350);
        return;
      }
      if (++tries > 25) {
        const next = index + dirRef.current;
        if (next < 0 || next >= STEPS.length) onClose();
        else { setRect(null); setIndex(next); }
        return;
      }
      timer = window.setTimeout(locate, 120);
    };
    timer = window.setTimeout(locate, 60);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Keep the spotlight glued to the target on scroll/resize.
  useEffect(() => {
    if (!rect) return;
    const update = () => {
      const el = document.querySelector<HTMLElement>(`[data-guide="${step.target}"]`);
      if (el) setRect(el.getBoundingClientRect());
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [rect !== null, step.target]); // eslint-disable-line react-hooks/exhaustive-deps

  const pad = 6;
  return (
    <div data-no-i18n className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={step.title[lang]}>
      {/* Dim everything except the spotlighted target. Without a target yet,
          dim the whole screen; taps are blocked so the tour stays in control. */}
      {rect ? (
        <div className="absolute rounded-2xl border-2 border-primary pointer-events-none transition-all duration-300"
          style={{
            left: rect.left - pad, top: rect.top - pad,
            width: rect.width + pad * 2, height: rect.height + pad * 2,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.62)',
          }} />
      ) : (
        <div className="absolute inset-0 bg-slate-900/60" />
      )}
      {/* Tooltip card, fixed at the bottom of the app column. */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[398px] bg-card border border-border rounded-2xl shadow-2xl p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-heading font-bold text-foreground">{step.title[lang]}</h3>
          <button onClick={onClose} aria-label={labels.skip}
            className="text-[11px] font-bold text-primary hover:underline cursor-pointer shrink-0">{labels.skip}</button>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mt-1.5">{step.body[lang]}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-1.5" aria-label={`${index + 1} ${labels.of} ${STEPS.length}`}>
            {STEPS.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-primary' : 'w-1.5 bg-muted'}`} />
            ))}
            <span className="text-[10px] font-semibold text-muted-foreground ml-1">{index + 1} {labels.of} {STEPS.length}</span>
          </div>
          <div className="flex gap-2">
            {index > 0 && (
              <button onClick={() => go(index - 1)}
                className="bg-muted hover:bg-accent text-foreground text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition-all flex items-center gap-1">
                <Icon icon="lucide:arrow-left" className="text-xs" />{labels.back}
              </button>
            )}
            <button onClick={() => go(index + 1)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold px-4 py-2 rounded-xl cursor-pointer transition-all flex items-center gap-1">
              {index === STEPS.length - 1 ? labels.done : labels.next}
              <Icon icon="lucide:arrow-right" className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
