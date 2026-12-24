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
  { id: 'article-1', tag: 'Clinical Insights', tagHi: 'क्लिनिकल जानकारी', author: 'Dr. Sarah Jenkins', when: 'Today', whenHi: 'आज', title: 'Managing Cardiovascular Health Through Daily Activity', titleHi: 'रोज़ की गतिविधि से हृदय स्वास्थ्य का प्रबंधन', excerpt: 'Gentle daily movement keeps your heart strong. Walking, cycling and light strength work lower blood pressure and improve circulation.', excerptHi: 'हल्की रोज़ की गतिविधि आपके हृदय को मज़बूत रखती है। चलना, साइकिल चलाना और हल्का व्यायाम रक्तचाप घटाता है और रक्त संचार सुधारता है।', body: ['Your heart is a muscle, and like every muscle it responds to regular, moderate use. Aim for brisk walking most days, break long sitting spells every hour, and add two short strength sessions a week.', 'Start where you are: ten minutes after meals is a proven first step. Track your steps, note breathlessness or chest discomfort, and discuss any new symptoms with your doctor before increasing intensity.'], bodyHi: ['आपका हृदय एक मांसपेशी है और हर मांसपेशी की तरह नियमित, मध्यम उपयोग से मज़बूत होता है। अधिकांश दिनों तेज़ चलें, हर घंटे लंबे बैठने को तोड़ें और सप्ताह में दो छोटे शक्ति-व्यायाम जोड़ें।', 'जहाँ हैं वहीं से शुरू करें: भोजन के बाद दस मिनट चलना सिद्ध पहला कदम है। कदम गिनें, साँस फूलने या छाती में असुविधा पर ध्यान दें और तीव्रता बढ़ाने से पहले नए लक्षणों पर डॉक्टर से चर्चा करें।'], image: physiotherapyImage, likes: 42, mins: 4 },
  { id: 'article-2', tag: 'Nutrition Tips', tagHi: 'पोषण सुझाव', author: 'Nutritionist Team', when: 'Yesterday', whenHi: 'कल', title: 'The Power of Whole Foods: Building Balanced Meals', titleHi: 'साबुत आहार की शक्ति: संतुलित भोजन बनाना', excerpt: 'Whole foods give steady energy and better gut health. Learn simple Indian plate swaps — millets, dal, curd and leafy greens.', excerptHi: 'साबुत आहार स्थिर ऊर्जा और बेहतर आंत स्वास्थ्य देता है। सरल भारतीय थाली बदलाव सीखें — बाजरा, दाल, दही और हरी पत्तेदार सब्ज़ियाँ।', body: ['A balanced plate is half vegetables, a quarter protein and a quarter whole grains. Small swaps — brown rice or millets for polished rice, roasted chana for fried snacks — compound over weeks.', 'Protein at every meal protects muscle and keeps you full. Curd, paneer, eggs, dal and soya are easy anchors; pair them with seasonal fruit instead of packaged sweets.'], bodyHi: ['संतुलित थाली में आधी सब्ज़ियाँ, चौथाई प्रोटीन और चौथाई साबुत अनाज होता है। छोटे बदलाव — पॉलिश चावल की जगह ब्राउन राइस या बाजरा, तले नाश्ते की जगह भुना चना — हफ़्तों में बड़ा अंतर लाते हैं।', 'हर भोजन में प्रोटीन मांसपेशियों की रक्षा करता है और पेट भरा रखता है। दही, पनीर, अंडे, दाल और सोया आसान विकल्प हैं; पैकेट वाली मिठास की जगह मौसमी फल लें।'], image: healthyBowlImage, likes: 108, mins: 5 },
  { id: 'article-3', tag: 'Wellness', tagHi: 'कल्याण', author: 'Care Team', when: '2 days ago', whenHi: '2 दिन पहले', title: 'Sleep, Recovery and Your Heart', titleHi: 'नींद, रिकवरी और आपका हृदय', excerpt: 'Poor sleep raises blood pressure and cravings. A fixed wind-down routine can restore deep, restorative rest within two weeks.', excerptHi: 'खराब नींद रक्तचाप और भूख बढ़ाती है। निश्चित सोने-पूर्व दिनचर्या दो हफ़्तों में गहरी, ताज़गी भरी नींद लौटा सकती है।', body: ['Adults need seven to nine hours of sleep. Keep wake time fixed, dim screens an hour before bed, and keep the room cool and dark.', 'If you snore loudly or wake unrefreshed, tell your doctor — sleep apnoea is common, treatable, and closely linked to heart health.'], bodyHi: ['वयस्कों को सात से नौ घंटे नींद चाहिए। उठने का समय निश्चित रखें, सोने से एक घंटा पहले स्क्रीन मंद करें और कमरा ठंडा व अंधेरा रखें।', 'यदि आप ज़ोर से खर्राटे लेते हैं या तरोताज़ा नहीं उठते, तो डॉक्टर को बताएँ — स्लीप एपनिया सामान्य है, उपचार योग्य है और हृदय स्वास्थ्य से गहराई से जुड़ा है।'], image: consultationImage, likes: 36, mins: 3 },
  { id: 'article-4', tag: 'Clinical Insights', tagHi: 'क्लिनिकल जानकारी', author: 'Dr. Sarah Jenkins', when: '3 days ago', whenHi: '3 दिन पहले', title: 'Understanding Your Lab Reports', titleHi: 'अपनी लैब रिपोर्ट समझना', excerpt: 'Reference ranges, trends and red flags — how to read common blood tests without panic, and when to message the clinic.', excerptHi: 'संदर्भ सीमा, रुझान और चेतावनी संकेत — सामान्य रक्त परीक्षण बिना घबराए कैसे पढ़ें और कब क्लिनिक को संदेश भेजें।', body: ['A single value slightly outside the range is rarely an emergency. Doctors read trends across visits, your symptoms and medicines together.', 'Message the clinic promptly for chest pain, severe breathlessness, or values flagged critical. Bring previous reports to every visit so trends are visible.'], bodyHi: ['सीमा से थोड़ा बाहर एक मान शायद ही आपातकाल होता है। डॉक्टर विज़िटों के रुझान, आपके लक्षण और दवाएँ साथ पढ़ते हैं।', 'छाती दर्द, गंभीर साँस फूलने या क्रिटिकल चिह्नित मानों पर तुरंत क्लिनिक को संदेश भेजें। हर विज़िट पर पुरानी रिपोर्ट लाएँ ताकि रुझान दिखें।'], image: medicalTeamImage, likes: 57, mins: 4 },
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
