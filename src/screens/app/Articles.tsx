// Latest Updates & Articles — sample list screen (EN/HI). Opened from the
// Daily Activity feed heading / View All; cards open ArticleDetail.
import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { physiotherapyImage, healthyBowlImage, consultationImage, medicalTeamImage } from '../../assets/userImages';
import LikeButton from '../../components/LikeButton';

export type Article = { id: string; tag: string; tagHi: string; author: string; when: string; whenHi: string;
  title: string; titleHi: string; excerpt: string; excerptHi: string; body: string[]; bodyHi: string[];
  image: string; likes: number; mins: number };
export const ARTICLES: Article[] = [
  { id: 'article-1', tag: 'Joint Health', tagHi: 'जोड़ स्वास्थ्य', author: 'Dr. Sarah Jenkins', when: 'Today', whenHi: 'आज', title: 'Managing Joint Pain Through Daily Activity', titleHi: 'रोज़ की गतिविधि से जोड़ दर्द का प्रबंधन', excerpt: 'Gentle daily movement is therapy for stiff joints. Walking, cycling and your physio exercises keep cartilage nourished, muscles strong and pain scores lower.', excerptHi: 'हल्की रोज़ की गतिविधि अकड़े जोड़ों की चिकित्सा है। चलना, साइकिल चलाना और आपके फिज़ियो व्यायाम उपास्थि को पोषित, मांसपेशियों को मज़बूत और दर्द को कम रखते हैं।', body: ['Stiff joints ease with regular, gentle loading. Pace activity through the day, warm up before walks, and favour low-impact options such as cycling or pool exercises on sore days.', 'Track morning stiffness and pain scores in the app. A steady routine for four to six weeks usually shows measurable change — review your targets at your next rheumatology visit.'], bodyHi: ['अकड़े जोड़ नियमित, हल्के भार से ढीले होते हैं। दिन भर गतिविधि बाँटें, चलने से पहले वार्म-अप करें और दर्द वाले दिनों साइकिल या पूल व्यायाम जैसे कम-प्रभाव विकल्प चुनें।', 'ऐप में सुबह की अकड़न और दर्द स्कोर दर्ज करें। चार से छह हफ़्ते की स्थिर दिनचर्या आमतौर पर मापने योग्य बदलाव दिखाती है — अगली रुमेटोलॉजी विज़िट पर लक्ष्य समीक्षा करें।'], image: physiotherapyImage, likes: 42, mins: 4 },
  { id: 'article-2', tag: 'Bone Health Tips', tagHi: 'हड्डी स्वास्थ्य सुझाव', author: 'Physiotherapy Team', when: 'Yesterday', whenHi: 'कल', title: 'Calcium, Vitamin D and Strong Bones', titleHi: 'कैल्शियम, विटामिन D और मज़बूत हड्डियाँ', excerpt: 'Strong bones need calcium, protein and vitamin D. Learn simple Indian meals — ragi, leafy greens, curd and pulses — that support bone density and joint recovery.', excerptHi: 'मज़बूत हड्डियों को कैल्शियम, प्रोटीन और विटामिन D चाहिए। सरल भारतीय भोजन सीखें — रागी, हरी पत्तेदार सब्ज़ियाँ, दही और दालें — जो हड्डी घनत्व और जोड़ रिकवरी में सहायक हैं।', body: ['Aim for calcium at two to three meals a day: ragi, curd, paneer, sesame and leafy greens are reliable sources. Vitamin D from morning sunlight and prescribed supplements helps absorption.', 'Weight-bearing exercise — walking, stair climbing and resistance bands — signals bone to stay dense. Ask before starting if you have a recent fracture or severe osteoporosis.'], bodyHi: ['दिन में दो से तीन भोजन में कैल्शियम लें: रागी, दही, पनीर, तिल और हरी पत्तेदार सब्ज़ियाँ विश्वसनीय स्रोत हैं। सुबह की धूप और निर्धारित सप्लीमेंट से विटामिन D अवशोषण में मदद करता है।', 'वज़न उठाने वाला व्यायाम — चलना, सीढ़ियाँ चढ़ना और रेज़िस्टेंस बैंड — हड्डी को घना रहने का संकेत देता है। हालिया फ्रैक्चर या गंभीर ऑस्टियोपोरोसिस हो तो शुरू करने से पहले पूछें।'], image: healthyBowlImage, likes: 108, mins: 5 },
  { id: 'article-3', tag: 'Rheumatology', tagHi: 'रुमेटोलॉजी', author: 'Dr. Sarah Jenkins', when: '2 days ago', whenHi: '2 दिन पहले', title: 'Morning Stiffness: A Gentle Start to the Day', titleHi: 'सुबह की अकड़न: दिन की हल्की शुरुआत', excerpt: 'Long morning stiffness is a clue, not just ageing. Warmth, range-of-motion drills and pacing can shorten stiff mornings.', excerptHi: 'लंबी सुबह की अकड़न एक संकेत है, केवल उम्र नहीं। गर्माहट, गति-सीमा अभ्यास और गति-नियोजन अकड़ी सुबह छोटी कर सकते हैं।', body: ['Note how long stiffness lasts after waking — more than thirty minutes is worth reporting, as it helps distinguish inflammatory from mechanical pain.', 'Start with warm water over hands, gentle finger and wrist circles, then a short walk. Keep medicines and a water bottle by the bed so the routine is easy.'], bodyHi: ['जागने के बाद अकड़न कितनी देर रहती है नोट करें — तीस मिनट से अधिक बताना चाहिए, क्योंकि यह सूजनजन्य और यांत्रिक दर्द में अंतर करने में मदद करता है।', 'हाथों पर गुनगुना पानी, हल्के उंगली और कलाई घेरे, फिर छोटी सैर से शुरू करें। दवाएँ और पानी की बोतल बिस्तर के पास रखें ताकि दिनचर्या आसान हो।'], image: consultationImage, likes: 36, mins: 3 },
  { id: 'article-4', tag: 'Orthopaedics', tagHi: 'ऑर्थोपेडिक्स', author: 'Marcus Vance', when: '3 days ago', whenHi: '3 दिन पहले', title: 'Protecting Your Knees: Strength Before Surgery', titleHi: 'घुटनों की रक्षा: सर्जरी से पहले मज़बूती', excerpt: 'Quadriceps and hip strength offload the knee joint. A six-week strength block often delays — or avoids — surgery.', excerptHi: 'क्वाड्रिसेप्स और कूल्हे की मज़बूती घुटने के जोड़ का भार घटाती है। छह हफ़्ते का शक्ति कार्यक्रम अक्सर सर्जरी टालता — या टाल देता है।', body: ['Strong thigh and hip muscles absorb load that would otherwise pass through damaged cartilage. Sit-to-stands, step-ups and straight-leg raises are the foundation.', 'Progress load slowly and keep pain during exercise at or below three out of ten. Swelling that lasts into the next day means the dose was too high.'], bodyHi: ['मज़बूत जाँघ और कूल्हे की मांसपेशियाँ वह भार सोखती हैं जो अन्यथा क्षतिग्रस्त उपास्थि से गुज़रता। बैठकर उठना, स्टेप-अप और सीधा पैर उठाना आधार हैं।', 'भार धीरे बढ़ाएँ और व्यायाम के दौरान दर्द दस में तीन या उससे कम रखें। अगले दिन तक रहने वाली सूजन का अर्थ है खुराक अधिक थी।'], image: medicalTeamImage, likes: 57, mins: 4 },
];
export function useArticleLang(): boolean {
  const [hi, setHi] = useState(() => localStorage.getItem('careflow_web_lang') === 'HI');
  useEffect(() => {
    const on = () => setHi(localStorage.getItem('careflow_web_lang') === 'HI');
    window.addEventListener('careflow-lang', on);
    return () => window.removeEventListener('careflow-lang', on);
  }, []);
  return hi;
}
export function openArticle(onNavigate: (s: string) => void, id: string) {
  localStorage.setItem('careflow-article', id);
  onNavigate('article');
}

export default function Articles({ onNavigate, toast }: { onNavigate: (s: string) => void; toast: (m: string) => void }) {
  const hi = useArticleLang();
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(ARTICLES.map(a => a.tag)))];
  const shown = ARTICLES.filter(a => cat === 'All' || a.tag === cat);
  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <div className="bg-card px-5 h-[68px] box-border border-b border-border shadow-sm flex items-center gap-3 shrink-0">
        <button aria-label="Back" onClick={() => onNavigate('digest')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent shrink-0">
          <Icon icon="lucide:chevron-left" className="text-lg" />
        </button>
        <div className="min-w-0">
          <h1 className="text-base font-heading font-bold text-foreground leading-tight">{hi ? 'नवीनतम अपडेट और लेख' : 'Latest Updates & Articles'}</h1>
          <p className="text-[11px] text-muted-foreground">{hi ? 'आपकी देखभाल टीम से नमूना लेख' : 'Sample articles from your care team'}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pb-24 px-5 pt-4 space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`text-[11px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap cursor-pointer transition-all border ${cat === c ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted text-muted-foreground border-transparent hover:bg-accent'}`}>
              {c === 'All' ? (hi ? 'सभी' : 'All') : (hi ? ARTICLES.find(a => a.tag === c)?.tagHi : c)}
            </button>
          ))}
        </div>
        {shown.map(a => (
          <article key={a.id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/40 transition-all">
            <button onClick={() => openArticle(onNavigate, a.id)} className="block w-full text-left cursor-pointer" aria-label={hi ? a.titleHi : a.title}>
              <div className="aspect-video w-full relative bg-muted">
                <img src={a.image} alt="" className="w-full h-full object-contain" width="1536" height="1024" />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">{hi ? a.tagHi : a.tag}</span>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="font-semibold text-foreground">{a.author}</span><span>•</span><span>{hi ? a.whenHi : a.when}</span>
                  <span>•</span><span>{a.mins} {hi ? 'मिनट पढ़ें' : 'min read'}</span>
                </div>
                <h2 className="text-sm font-heading font-bold text-foreground leading-tight">{hi ? a.titleHi : a.title}</h2>
                <p className="text-xs text-muted-foreground leading-relaxed">{hi ? a.excerptHi : a.excerpt}</p>
              </div>
            </button>
            <div className="px-4 pb-4 flex items-center justify-between border-t border-muted pt-2">
              <button onClick={() => openArticle(onNavigate, a.id)} className="text-primary text-[11px] font-bold flex items-center gap-1 hover:underline cursor-pointer">
                <span>{hi ? 'पूरा लेख पढ़ें' : 'Read Full Article'}</span><Icon icon="lucide:arrow-right" className="text-xs" />
              </button>
              <LikeButton id={'article-' + a.id} count={a.likes} toast={toast} />
            </div>
          </article>
        ))}
        {shown.length === 0 && <p className="text-xs text-muted-foreground text-center py-8">{hi ? 'इस श्रेणी में कोई लेख नहीं' : 'No articles in this category'}</p>}
      </div>
    </div>
  );
}
