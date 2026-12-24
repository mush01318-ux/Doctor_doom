import { useState } from 'react';
import { Icon } from '@iconify/react';
import { useWebLang } from './WebExtras';

// Home health-tip carousel: 12 tips, EN/HI following the app language.
// ">" advances, shuffle jumps to a random tip, dots + counter show position.
// Rendered directly in the active language (data-no-i18n for the dictionary
// layer in i18n.ts); clicks stopPropagation so Home's generic handler and
// its toasts do not fire.
type Tip = { icon: string; title: { EN: string; HI: string }; body: { EN: string; HI: string } };

const TIPS: Tip[] = [
  { icon: 'lucide:droplets',
    title: { EN: 'Stay Hydrated!', HI: 'हाइड्रेटेड रहें!' },
    body: { EN: 'Drinking 8-10 glasses of water daily keeps joint cartilage cushioned and helps your medicines and recovery work better.',
            HI: 'रोज़ 8-10 गिलास पानी पीने से जोड़ों की कार्टिलेज सुरक्षित रहती है और दवाएँ व रिकवरी बेहतर काम करती हैं।' } },
  { icon: 'lucide:footprints',
    title: { EN: 'Gentle Walking for Stiff Joints', HI: 'अकड़े जोड़ों के लिए हल्की सैर' },
    body: { EN: 'A gentle 10-minute walk loosens morning stiffness and strengthens the muscles that support your knees and hips.',
            HI: '10 मिनट की हल्की सैर सुबह की अकड़न कम करती है और घुटनों व कूल्हों को सहारा देने वाली मांसपेशियों को मज़बूत करती है।' } },
  { icon: 'lucide:moon',
    title: { EN: 'Sleep to Ease Joint Pain', HI: 'जोड़ दर्द कम करने के लिए सोएँ' },
    body: { EN: 'Consistent sleep calms pain and inflammation. A pillow between the knees can make side-sleeping kinder to sore hips.',
            HI: 'नियमित नींद दर्द और सूजन को शांत करती है। घुटनों के बीच तकिया रखने से करवट सोना दर्दनाक कूल्हों के लिए आसान होता है।' } },
  { icon: 'lucide:apple',
    title: { EN: 'Eat for Strong Bones', HI: 'मज़बूत हड्डियों के लिए खाएँ' },
    body: { EN: 'Calcium and protein from ragi, leafy greens, curd, milk and pulses protect bone density and support joint repair.',
            HI: 'रागी, हरी पत्तेदार सब्ज़ियों, दही, दूध और दालों से कैल्शियम व प्रोटीन हड्डियों के घनत्व की रक्षा करता है और जोड़ों की मरम्मत में सहायक है।' } },
  { icon: 'lucide:heart-pulse',
    title: { EN: 'Track Your Joint Pain', HI: 'अपने जोड़ दर्द को दर्ज करें' },
    body: { EN: 'Note where it hurts, morning stiffness and what helps. Sharing this at follow-up helps your rheumatologist adjust treatment.',
            HI: 'दर्द कहाँ है, सुबह की अकड़न और किससे आराम मिलता है, यह दर्ज करें। फ़ॉलो-अप पर साझा करने से रुमेटोलॉजिस्ट उपचार समायोजित कर सकते हैं।' } },
  { icon: 'lucide:pill',
    title: { EN: 'Take Joint Medicines on Time', HI: 'जोड़ों की दवाएँ समय पर लें' },
    body: { EN: 'Take DMARDs, calcium and vitamin D exactly as prescribed, and NSAID painkillers with food. Never stop or share prescription medicines.',
            HI: 'DMARD, कैल्शियम और विटामिन D ठीक निर्धारित अनुसार लें, और NSAID दर्द निवारक भोजन के साथ लें। प्रिस्क्रिप्शन दवाएँ कभी बंद या साझा न करें।' } },
  { icon: 'lucide:sun',
    title: { EN: 'Get Morning Sunlight', HI: 'सुबह की धूप लें' },
    body: { EN: '15-20 minutes of morning sunlight supports vitamin D, bone strength and a healthy sleep cycle.',
            HI: '15-20 मिनट की सुबह की धूप विटामिन D, हड्डियों की मज़बूती और स्वस्थ नींद चक्र में सहायक है।' } },
  { icon: 'lucide:cigarette-off',
    title: { EN: 'Avoid Tobacco', HI: 'तंबाकू से बचें' },
    body: { EN: 'Smoking worsens rheumatoid arthritis, slows bone and fracture healing, and reduces how well joint medicines work.',
            HI: 'धूम्रपान रूमेटॉइड गठिया को बिगाड़ता है, हड्डी व फ्रैक्चर भरने को धीमा करता है और जोड़ों की दवाओं का असर घटाता है।' } },
  { icon: 'lucide:hand',
    title: { EN: 'Protect Your Joints', HI: 'अपने जोड़ों की रक्षा करें' },
    body: { EN: 'Use larger joints and both hands for carrying, avoid tight gripping, and take short breaks during repetitive hand work.',
            HI: 'सामान उठाने में बड़े जोड़ों और दोनों हाथों का उपयोग करें, कसकर पकड़ने से बचें और दोहराव वाले हाथ के काम में छोटे विराम लें।' } },
  { icon: 'lucide:activity',
    title: { EN: 'Move Every Hour', HI: 'हर घंटे चलें-फिरें' },
    body: { EN: 'Stand, stretch or walk for a few minutes every hour. Long sitting stiffens knees, hips and back and weakens supporting muscles.',
            HI: 'हर घंटे कुछ मिनट खड़े हों, स्ट्रेच करें या टहलें। लंबे समय तक बैठने से घुटने, कूल्हे और पीठ अकड़ते हैं और सहायक मांसपेशियाँ कमज़ोर होती हैं।' } },
  { icon: 'lucide:brain',
    title: { EN: 'Breathe Through Pain Flares', HI: 'दर्द बढ़ने पर साँस लें' },
    body: { EN: 'Slow, deep breathing for two minutes, pacing activity and resting a hot or cold pack on the joint can ease a pain flare.',
            HI: 'दो मिनट धीमी, गहरी साँस लेना, गतिविधि को संतुलित करना और जोड़ पर गर्म या ठंडा पैक रखना दर्द के उभार को कम कर सकता है।' } },
  { icon: 'lucide:stethoscope',
    title: { EN: 'Do Not Skip Follow-ups', HI: 'फ़ॉलो-अप न छोड़ें' },
    body: { EN: 'Regular rheumatology, orthopaedics and physiotherapy follow-ups catch joint damage, bone loss and medicine side-effects early.',
            HI: 'नियमित रुमेटोलॉजी, ऑर्थोपेडिक्स और फ़िज़ियोथेरेपी फ़ॉलो-अप जोड़ क्षति, हड्डी क्षय और दवाओं के दुष्प्रभाव जल्दी पकड़ लेते हैं।' } },
];

export default function HealthTips() {
  const [lang] = useWebLang();
  const [index, setIndex] = useState(0);
  const tip = TIPS[index];
  const next = () => setIndex(i => (i + 1) % TIPS.length);
  const prev = () => setIndex(i => (i - 1 + TIPS.length) % TIPS.length);
  const shuffle = () => setIndex(i => {
    let n = Math.floor(Math.random() * TIPS.length);
    if (n === i) n = (n + 1) % TIPS.length;
    return n;
  });
  const stop = (fn: () => void) => (e: React.MouseEvent) => { e.stopPropagation(); fn(); };

  return (
    <div data-no-i18n className="px-5 mt-6">
      <div className="bg-card border border-border rounded-xl p-4 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1">
            <Icon icon="lucide:zap" className="text-xs" />
            {lang === 'HI' ? 'आज का स्वास्थ्य सुझाव' : "Today's Health Tip"}
          </span>
          <span className="text-[10px] text-muted-foreground">{lang === 'HI' ? 'प्रतिदिन अपडेट' : 'Updated Daily'}</span>
        </div>
        <div className="flex gap-4 items-start">
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-foreground leading-tight">{tip.title[lang]}</h4>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{tip.body[lang]}</p>
          </div>
          <div className="w-20 h-20 rounded-lg shrink-0 bg-tertiary/10 border border-border flex items-center justify-center">
            <Icon icon={tip.icon} className="text-3xl text-tertiary" />
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            {TIPS.map((_, i) => (
              <button key={i} onClick={stop(() => setIndex(i))}
                aria-label={`${lang === 'HI' ? 'सुझाव' : 'Tip'} ${i + 1}`}
                className={`h-1.5 rounded-full cursor-pointer transition-all ${i === index ? 'w-4 bg-tertiary' : 'w-1.5 bg-muted hover:bg-accent'}`} />
            ))}
            <span className="text-[10px] font-semibold text-muted-foreground ml-1">{index + 1}/{TIPS.length}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button onClick={stop(shuffle)} aria-label={lang === 'HI' ? 'कोई और सुझाव' : 'Shuffle tip'}
              className="w-7 h-7 rounded-full bg-muted hover:bg-accent text-foreground flex items-center justify-center cursor-pointer transition-all">
              <Icon icon="lucide:shuffle" className="text-xs" />
            </button>
            <button onClick={stop(prev)} aria-label={lang === 'HI' ? 'पिछला सुझाव' : 'Previous tip'}
              className="w-7 h-7 rounded-full bg-muted hover:bg-accent text-foreground flex items-center justify-center cursor-pointer transition-all">
              <Icon icon="lucide:chevron-left" className="text-sm" />
            </button>
            <button onClick={stop(next)} aria-label={lang === 'HI' ? 'अगला सुझाव' : 'Next tip'}
              className="w-7 h-7 rounded-full bg-tertiary text-white hover:opacity-90 flex items-center justify-center cursor-pointer transition-all">
              <Icon icon="lucide:chevron-right" className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
