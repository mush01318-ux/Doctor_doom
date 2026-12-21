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
    body: { EN: 'Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.',
            HI: 'रोज़ 8-10 गिलास पानी पीने से मानसिक क्षमता बढ़ती है, त्वचा स्वस्थ रहती है और रिकवरी तेज़ होती है।' } },
  { icon: 'lucide:footprints',
    title: { EN: 'Walk After Meals', HI: 'भोजन के बाद टहलें' },
    body: { EN: 'A gentle 10-minute walk after eating helps control blood sugar and improves digestion.',
            HI: 'भोजन के बाद 10 मिनट की हल्की सैर रक्त शर्करा नियंत्रित करने और पाचन सुधारने में मदद करती है।' } },
  { icon: 'lucide:moon',
    title: { EN: 'Sleep 7-8 Hours', HI: '7-8 घंटे सोएँ' },
    body: { EN: 'Consistent sleep strengthens immunity, memory and mood. Keep a fixed wake-up time, even on weekends.',
            HI: 'नियमित नींद रोग प्रतिरोधक क्षमता, स्मृति और मनोदशा को मज़बूत करती है। सप्ताहांत पर भी उठने का समय निश्चित रखें।' } },
  { icon: 'lucide:apple',
    title: { EN: 'Fill Half Your Plate with Vegetables', HI: 'आधी थाली सब्ज़ियों से भरें' },
    body: { EN: 'Colourful vegetables and fruit add fibre and vitamins that protect your heart and gut.',
            HI: 'रंग-बिरंगी सब्ज़ियाँ और फल फ़ाइबर व विटामिन देते हैं जो आपके हृदय और आंत की रक्षा करते हैं।' } },
  { icon: 'lucide:heart-pulse',
    title: { EN: 'Check Your Blood Pressure', HI: 'अपना रक्तचाप जाँचें' },
    body: { EN: 'High blood pressure often has no symptoms. Get it checked at every clinic visit, or monthly at home.',
            HI: 'उच्च रक्तचाप के अक्सर कोई लक्षण नहीं होते। हर क्लिनिक विज़िट पर, या घर पर मासिक, इसकी जाँच कराएँ।' } },
  { icon: 'lucide:pill',
    title: { EN: 'Take Medicines on Time', HI: 'दवाएँ समय पर लें' },
    body: { EN: 'Set a daily reminder and finish the full course, even if you feel better. Never share prescription medicines.',
            HI: 'रोज़ का अनुस्मारक लगाएँ और बेहतर महसूस होने पर भी पूरा कोर्स समाप्त करें। प्रिस्क्रिप्शन दवाएँ कभी साझा न करें।' } },
  { icon: 'lucide:sun',
    title: { EN: 'Get Morning Sunlight', HI: 'सुबह की धूप लें' },
    body: { EN: '15-20 minutes of morning sunlight supports vitamin D, bone health and a healthy sleep cycle.',
            HI: '15-20 मिनट की सुबह की धूप विटामिन D, हड्डियों के स्वास्थ्य और स्वस्थ नींद चक्र में सहायक है।' } },
  { icon: 'lucide:cigarette-off',
    title: { EN: 'Avoid Tobacco', HI: 'तंबाकू से बचें' },
    body: { EN: 'Quitting tobacco cuts your risk of heart and lung disease within weeks. Ask your clinic team for help quitting.',
            HI: 'तंबाकू छोड़ने से कुछ ही सप्ताहों में हृदय और फेफड़ों की बीमारी का जोखिम घटता है। छोड़ने में मदद के लिए क्लिनिक टीम से पूछें।' } },
  { icon: 'lucide:hand',
    title: { EN: 'Wash Hands Often', HI: 'हाथ बार-बार धोएँ' },
    body: { EN: 'Wash with soap for 20 seconds before eating and after returning home to stop infections spreading.',
            HI: 'संक्रमण फैलने से रोकने के लिए भोजन से पहले और घर लौटने के बाद 20 सेकंड तक साबुन से हाथ धोएँ।' } },
  { icon: 'lucide:activity',
    title: { EN: 'Move Every Hour', HI: 'हर घंटे चलें-फिरें' },
    body: { EN: 'Stand, stretch or walk for a few minutes every hour. Long sitting raises heart and diabetes risk.',
            HI: 'हर घंटे कुछ मिनट खड़े हों, स्ट्रेच करें या टहलें। लंबे समय तक बैठने से हृदय और मधुमेह का जोखिम बढ़ता है।' } },
  { icon: 'lucide:brain',
    title: { EN: 'Breathe to De-stress', HI: 'तनाव घटाने के लिए साँस लें' },
    body: { EN: 'Slow, deep breathing for two minutes calms your heart rate and clears your mind.',
            HI: 'दो मिनट धीमी, गहरी साँस लेने से हृदय गति शांत होती है और मन स्पष्ट होता है।' } },
  { icon: 'lucide:stethoscope',
    title: { EN: 'Do Not Skip Follow-ups', HI: 'फ़ॉलो-अप न छोड़ें' },
    body: { EN: 'Regular follow-up visits catch small problems early, when they are easiest to treat.',
            HI: 'नियमित फ़ॉलो-अप विज़िट छोटी समस्याओं को जल्दी पकड़ लेती हैं, जब उनका इलाज सबसे आसान होता है।' } },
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
