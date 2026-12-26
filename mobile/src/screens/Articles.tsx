// Latest Updates & Articles — sample list + detail screens (EN/HI).
// Opened from the Daily Activity feed; detail reads the selected id from
// module state set by the list / feed cards.
import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { physiotherapyImage, healthyBowlImage, consultationImage, medicalTeamImage } from '../assets/userImages';

export type Article = { id: string; tag: string; tagHi: string; author: string; when: string; whenHi: string;
  title: string; titleHi: string; excerpt: string; excerptHi: string; body: string[]; bodyHi: string[];
  image: string; likes: number; mins: number };
export const ARTICLES: Article[] = [
  { id: 'article-1', tag: 'Joint Health', tagHi: 'जोड़ स्वास्थ्य', author: 'Dr. Sarah Jenkins', when: 'Today', whenHi: 'आज', title: 'Managing Joint Pain Through Daily Activity', titleHi: 'रोज़ की गतिविधि से जोड़ दर्द का प्रबंधन', excerpt: 'Gentle daily movement is therapy for stiff joints. Walking, cycling and your physio exercises keep cartilage nourished, muscles strong and pain scores lower.', excerptHi: 'हल्की रोज़ की गतिविधि अकड़े जोड़ों की चिकित्सा है। चलना, साइकिल चलाना और आपके फिज़ियो व्यायाम उपास्थि को पोषित, मांसपेशियों को मज़बूत और दर्द को कम रखते हैं।', body: ['Stiff joints ease with regular, gentle loading. Pace activity through the day, warm up before walks, and favour low-impact options such as cycling or pool exercises on sore days.', 'Track morning stiffness and pain scores in the app. A steady routine for four to six weeks usually shows measurable change — review your targets at your next rheumatology visit.'], bodyHi: ['अकड़े जोड़ नियमित, हल्के भार से ढीले होते हैं। दिन भर गतिविधि बाँटें, चलने से पहले वार्म-अप करें और दर्द वाले दिनों साइकिल या पूल व्यायाम जैसे कम-प्रभाव विकल्प चुनें।', 'ऐप में सुबह की अकड़न और दर्द स्कोर दर्ज करें। चार से छह हफ़्ते की स्थिर दिनचर्या आमतौर पर मापने योग्य बदलाव दिखाती है — अगली रुमेटोलॉजी विज़िट पर लक्ष्य समीक्षा करें।'], image: physiotherapyImage, likes: 42, mins: 4 },
  { id: 'article-2', tag: 'Bone Health Tips', tagHi: 'हड्डी स्वास्थ्य सुझाव', author: 'Physiotherapy Team', when: 'Yesterday', whenHi: 'कल', title: 'Calcium, Vitamin D and Strong Bones', titleHi: 'कैल्शियम, विटामिन D और मज़बूत हड्डियाँ', excerpt: 'Strong bones need calcium, protein and vitamin D. Learn simple Indian meals — ragi, leafy greens, curd and pulses — that support bone density and joint recovery.', excerptHi: 'मज़बूत हड्डियों को कैल्शियम, प्रोटीन और विटामिन D चाहिए। सरल भारतीय भोजन सीखें — रागी, हरी पत्तेदार सब्ज़ियाँ, दही और दालें — जो हड्डी घनत्व और जोड़ रिकवरी में सहायक हैं।', body: ['Aim for calcium at two to three meals a day: ragi, curd, paneer, sesame and leafy greens are reliable sources. Vitamin D from morning sunlight and prescribed supplements helps absorption.', 'Weight-bearing exercise — walking, stair climbing and resistance bands — signals bone to stay dense. Ask before starting if you have a recent fracture or severe osteoporosis.'], bodyHi: ['दिन में दो से तीन भोजन में कैल्शियम लें: रागी, दही, पनीर, तिल और हरी पत्तेदार सब्ज़ियाँ विश्वसनीय स्रोत हैं। सुबह की धूप और निर्धारित सप्लीमेंट से विटामिन D अवशोषण में मदद करता है।', 'वज़न उठाने वाला व्यायाम — चलना, सीढ़ियाँ चढ़ना और रेज़िस्टेंस बैंड — हड्डी को घना रहने का संकेत देता है। हालिया फ्रैक्चर या गंभीर ऑस्टियोपोरोसिस हो तो शुरू करने से पहले पूछें।'], image: healthyBowlImage, likes: 108, mins: 5 },
  { id: 'article-3', tag: 'Rheumatology', tagHi: 'रुमेटोलॉजी', author: 'Dr. Sarah Jenkins', when: '2 days ago', whenHi: '2 दिन पहले', title: 'Morning Stiffness: A Gentle Start to the Day', titleHi: 'सुबह की अकड़न: दिन की हल्की शुरुआत', excerpt: 'Long morning stiffness is a clue, not just ageing. Warmth, range-of-motion drills and pacing can shorten stiff mornings.', excerptHi: 'लंबी सुबह की अकड़न एक संकेत है, केवल उम्र नहीं। गर्माहट, गति-सीमा अभ्यास और गति-नियोजन अकड़ी सुबह छोटी कर सकते हैं।', body: ['Note how long stiffness lasts after waking — more than thirty minutes is worth reporting, as it helps distinguish inflammatory from mechanical pain.', 'Start with warm water over hands, gentle finger and wrist circles, then a short walk. Keep medicines and a water bottle by the bed so the routine is easy.'], bodyHi: ['जागने के बाद अकड़न कितनी देर रहती है नोट करें — तीस मिनट से अधिक बताना चाहिए, क्योंकि यह सूजनजन्य और यांत्रिक दर्द में अंतर करने में मदद करता है।', 'हाथों पर गुनगुना पानी, हल्के उंगली और कलाई घेरे, फिर छोटी सैर से शुरू करें। दवाएँ और पानी की बोतल बिस्तर के पास रखें ताकि दिनचर्या आसान हो।'], image: consultationImage, likes: 36, mins: 3 },
  { id: 'article-4', tag: 'Orthopaedics', tagHi: 'ऑर्थोपेडिक्स', author: 'Marcus Vance', when: '3 days ago', whenHi: '3 दिन पहले', title: 'Protecting Your Knees: Strength Before Surgery', titleHi: 'घुटनों की रक्षा: सर्जरी से पहले मज़बूती', excerpt: 'Quadriceps and hip strength offload the knee joint. A six-week strength block often delays — or avoids — surgery.', excerptHi: 'क्वाड्रिसेप्स और कूल्हे की मज़बूती घुटने के जोड़ का भार घटाती है। छह हफ़्ते का शक्ति कार्यक्रम अक्सर सर्जरी टालता — या टाल देता है।', body: ['Strong thigh and hip muscles absorb load that would otherwise pass through damaged cartilage. Sit-to-stands, step-ups and straight-leg raises are the foundation.', 'Progress load slowly and keep pain during exercise at or below three out of ten. Swelling that lasts into the next day means the dose was too high.'], bodyHi: ['मज़बूत जाँघ और कूल्हे की मांसपेशियाँ वह भार सोखती हैं जो अन्यथा क्षतिग्रस्त उपास्थि से गुज़रता। बैठकर उठना, स्टेप-अप और सीधा पैर उठाना आधार हैं।', 'भार धीरे बढ़ाएँ और व्यायाम के दौरान दर्द दस में तीन या उससे कम रखें। अगले दिन तक रहने वाली सूजन का अर्थ है खुराक अधिक थी।'], image: medicalTeamImage, likes: 57, mins: 4 },
];
let selectedId = ARTICLES[0].id;
export function selectArticle(id: string) { selectedId = id; }

export default function Articles({ navigate }: { navigate: Navigate }) {
  const lang = useLang(); const hi = lang === 'HI';
  const toast = useToast();
  const [cat, setCat] = useState('All');
  const [liked, setLiked] = useState<string[]>([]);
  const cats = ['All', ...Array.from(new Set(ARTICLES.map(a => a.tag)))];
  const shown = ARTICLES.filter(a => cat === 'All' || a.tag === cat);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Latest Updates & Articles" sub={hi ? 'आपकी देखभाल टीम से नमूना लेख' : 'Sample articles from your care team'} onBack={() => navigate('digest')} />
    <Toast msg={toast.msg} />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {cats.map(c => <Pressable key={c} onPress={() => setCat(c)} accessibilityState={{ selected: cat === c }}
        style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1,
          borderColor: cat === c ? colors.primary : 'transparent', backgroundColor: cat === c ? colors.primary : colors.inputBg }}>
        <Text style={{ fontSize: 11, fontWeight: '700', color: cat === c ? '#fff' : colors.muted }}>
          {c === 'All' ? (hi ? 'सभी' : 'All') : (hi ? ARTICLES.find(a => a.tag === c)?.tagHi : c)}</Text></Pressable>)}
    </ScrollView>
    {shown.map(a => <Card key={a.id}>
      <Pressable onPress={() => { selectArticle(a.id); navigate('article'); }} accessibilityLabel={hi ? a.titleHi : a.title}>
        <Pill label={hi ? a.tagHi : a.tag} />
        <Image source={{ uri: a.image }} style={{ width: '100%', aspectRatio: 3 / 2, borderRadius: 12, marginTop: 8 }} resizeMode="contain" accessibilityLabel={hi ? a.titleHi : a.title} />
        <Text style={[s.small, { marginTop: 8 }]}>{a.author} • {hi ? a.whenHi : a.when} • {a.mins} {hi ? 'मिनट पढ़ें' : 'min read'}</Text>
        <Text style={[s.body, { fontWeight: '800', fontSize: 16, lineHeight: 22, marginTop: 4 }]}>{hi ? a.titleHi : a.title}</Text>
        <Text style={[s.muted, { lineHeight: 20, marginTop: 4 }]}>{hi ? a.excerptHi : a.excerpt}</Text>
      </Pressable>
      <View style={s.between}>
        <Pressable onPress={() => { selectArticle(a.id); navigate('article'); }}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('Read Full Article')} →</Text></Pressable>
        <Pressable onPress={() => setLiked(l => l.includes(a.id) ? l.filter(x => x !== a.id) : [...l, a.id])} style={s.row} accessibilityLabel={tr('Like')}>
          <Ionicons name={liked.includes(a.id) ? 'heart' : 'heart-outline'} size={18} color={colors.red} />
          <Text style={s.muted}>{a.likes + (liked.includes(a.id) ? 1 : 0)}</Text></Pressable>
      </View>
    </Card>)}
    {shown.length === 0 ? <Text style={[s.muted, { textAlign: 'center' }]}>{hi ? 'इस श्रेणी में कोई लेख नहीं' : 'No articles in this category'}</Text> : null}
  </ScrollView>;
}

export function ArticleDetail({ navigate }: { navigate: Navigate }) {
  const lang = useLang(); const hi = lang === 'HI';
  const toast = useToast();
  const [liked, setLiked] = useState(false);
  const a = ARTICLES.find(x => x.id === selectedId) || ARTICLES[0];
  const related = ARTICLES.filter(x => x.id !== a.id).slice(0, 2);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title={hi ? a.tagHi : a.tag} sub={`${a.mins} ${hi ? 'मिनट पढ़ें' : 'min read'}`} onBack={() => navigate('articles')} />
    <Toast msg={toast.msg} />
    <Image source={{ uri: a.image }} style={{ width: '100%', aspectRatio: 3 / 2, borderRadius: 16 }} resizeMode="contain" accessibilityLabel={hi ? a.titleHi : a.title} />
    <Text style={s.small}>{a.author} • {hi ? a.whenHi : a.when}</Text>
    <Text style={{ fontSize: 22, fontWeight: '800', color: colors.text, lineHeight: 28 }}>{hi ? a.titleHi : a.title}</Text>
    <Text style={[s.muted, { lineHeight: 21, fontWeight: '600' }]}>{hi ? a.excerptHi : a.excerpt}</Text>
    {(hi ? a.bodyHi : a.body).map((p, i) => <Text key={i} style={[s.body, { lineHeight: 22 }]}>{p}</Text>)}
    <View style={s.between}>
      <Pressable onPress={() => setLiked(v => !v)} style={s.row} accessibilityLabel={tr('Like')}>
        <Ionicons name={liked ? 'heart' : 'heart-outline'} size={20} color={colors.red} />
        <Text style={s.muted}>{a.likes + (liked ? 1 : 0)}</Text></Pressable>
      <Pressable onPress={() => navigate('query')}><Text style={{ color: colors.primary, fontWeight: '700' }}>{hi ? 'स्टाफ़ से पूछें' : 'Ask Staff'}</Text></Pressable>
    </View>
    <Text style={s.h2}>{hi ? 'और लेख' : 'More Articles'}</Text>
    {related.map(r => <Card key={r.id}>
      <Pressable onPress={() => { selectArticle(r.id); navigate('article'); }} accessibilityLabel={hi ? r.titleHi : r.title}>
        <Text style={{ fontSize: 10, fontWeight: '800', color: colors.primary, textTransform: 'uppercase' }}>{hi ? r.tagHi : r.tag}</Text>
        <Text style={[s.body, { fontWeight: '800', marginTop: 4 }]}>{hi ? r.titleHi : r.title}</Text>
        <Text style={[s.small, { marginTop: 4 }]}>{r.author} • {hi ? r.whenHi : r.when} • {r.mins} {hi ? 'मिनट' : 'min'}</Text>
      </Pressable>
    </Card>)}
  </ScrollView>;
}
