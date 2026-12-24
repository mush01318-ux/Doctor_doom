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
  { id: 'article-1', tag: 'Clinical Insights', tagHi: 'क्लिनिकल जानकारी', author: 'Dr. Sarah Jenkins', when: 'Today', whenHi: 'आज', title: 'Managing Cardiovascular Health Through Daily Activity', titleHi: 'रोज़ की गतिविधि से हृदय स्वास्थ्य का प्रबंधन', excerpt: 'Gentle daily movement keeps your heart strong. Walking, cycling and light strength work lower blood pressure and improve circulation.', excerptHi: 'हल्की रोज़ की गतिविधि आपके हृदय को मज़बूत रखती है। चलना, साइकिल चलाना और हल्का व्यायाम रक्तचाप घटाता है और रक्त संचार सुधारता है।', body: ['Your heart is a muscle, and like every muscle it responds to regular, moderate use. Aim for brisk walking most days, break long sitting spells every hour, and add two short strength sessions a week.', 'Start where you are: ten minutes after meals is a proven first step. Track your steps, note breathlessness or chest discomfort, and discuss any new symptoms with your doctor before increasing intensity.'], bodyHi: ['आपका हृदय एक मांसपेशी है और हर मांसपेशी की तरह नियमित, मध्यम उपयोग से मज़बूत होता है। अधिकांश दिनों तेज़ चलें, हर घंटे लंबे बैठने को तोड़ें और सप्ताह में दो छोटे शक्ति-व्यायाम जोड़ें।', 'जहाँ हैं वहीं से शुरू करें: भोजन के बाद दस मिनट चलना सिद्ध पहला कदम है। कदम गिनें, साँस फूलने या छाती में असुविधा पर ध्यान दें और तीव्रता बढ़ाने से पहले नए लक्षणों पर डॉक्टर से चर्चा करें।'], image: physiotherapyImage, likes: 42, mins: 4 },
  { id: 'article-2', tag: 'Nutrition Tips', tagHi: 'पोषण सुझाव', author: 'Nutritionist Team', when: 'Yesterday', whenHi: 'कल', title: 'The Power of Whole Foods: Building Balanced Meals', titleHi: 'साबुत आहार की शक्ति: संतुलित भोजन बनाना', excerpt: 'Whole foods give steady energy and better gut health. Learn simple Indian plate swaps — millets, dal, curd and leafy greens.', excerptHi: 'साबुत आहार स्थिर ऊर्जा और बेहतर आंत स्वास्थ्य देता है। सरल भारतीय थाली बदलाव सीखें — बाजरा, दाल, दही और हरी पत्तेदार सब्ज़ियाँ।', body: ['A balanced plate is half vegetables, a quarter protein and a quarter whole grains. Small swaps — brown rice or millets for polished rice, roasted chana for fried snacks — compound over weeks.', 'Protein at every meal protects muscle and keeps you full. Curd, paneer, eggs, dal and soya are easy anchors; pair them with seasonal fruit instead of packaged sweets.'], bodyHi: ['संतुलित थाली में आधी सब्ज़ियाँ, चौथाई प्रोटीन और चौथाई साबुत अनाज होता है। छोटे बदलाव — पॉलिश चावल की जगह ब्राउन राइस या बाजरा, तले नाश्ते की जगह भुना चना — हफ़्तों में बड़ा अंतर लाते हैं।', 'हर भोजन में प्रोटीन मांसपेशियों की रक्षा करता है और पेट भरा रखता है। दही, पनीर, अंडे, दाल और सोया आसान विकल्प हैं; पैकेट वाली मिठास की जगह मौसमी फल लें।'], image: healthyBowlImage, likes: 108, mins: 5 },
  { id: 'article-3', tag: 'Wellness', tagHi: 'कल्याण', author: 'Care Team', when: '2 days ago', whenHi: '2 दिन पहले', title: 'Sleep, Recovery and Your Heart', titleHi: 'नींद, रिकवरी और आपका हृदय', excerpt: 'Poor sleep raises blood pressure and cravings. A fixed wind-down routine can restore deep, restorative rest within two weeks.', excerptHi: 'खराब नींद रक्तचाप और भूख बढ़ाती है। निश्चित सोने-पूर्व दिनचर्या दो हफ़्तों में गहरी, ताज़गी भरी नींद लौटा सकती है।', body: ['Adults need seven to nine hours of sleep. Keep wake time fixed, dim screens an hour before bed, and keep the room cool and dark.', 'If you snore loudly or wake unrefreshed, tell your doctor — sleep apnoea is common, treatable, and closely linked to heart health.'], bodyHi: ['वयस्कों को सात से नौ घंटे नींद चाहिए। उठने का समय निश्चित रखें, सोने से एक घंटा पहले स्क्रीन मंद करें और कमरा ठंडा व अंधेरा रखें।', 'यदि आप ज़ोर से खर्राटे लेते हैं या तरोताज़ा नहीं उठते, तो डॉक्टर को बताएँ — स्लीप एपनिया सामान्य है, उपचार योग्य है और हृदय स्वास्थ्य से गहराई से जुड़ा है।'], image: consultationImage, likes: 36, mins: 3 },
  { id: 'article-4', tag: 'Clinical Insights', tagHi: 'क्लिनिकल जानकारी', author: 'Dr. Sarah Jenkins', when: '3 days ago', whenHi: '3 दिन पहले', title: 'Understanding Your Lab Reports', titleHi: 'अपनी लैब रिपोर्ट समझना', excerpt: 'Reference ranges, trends and red flags — how to read common blood tests without panic, and when to message the clinic.', excerptHi: 'संदर्भ सीमा, रुझान और चेतावनी संकेत — सामान्य रक्त परीक्षण बिना घबराए कैसे पढ़ें और कब क्लिनिक को संदेश भेजें।', body: ['A single value slightly outside the range is rarely an emergency. Doctors read trends across visits, your symptoms and medicines together.', 'Message the clinic promptly for chest pain, severe breathlessness, or values flagged critical. Bring previous reports to every visit so trends are visible.'], bodyHi: ['सीमा से थोड़ा बाहर एक मान शायद ही आपातकाल होता है। डॉक्टर विज़िटों के रुझान, आपके लक्षण और दवाएँ साथ पढ़ते हैं।', 'छाती दर्द, गंभीर साँस फूलने या क्रिटिकल चिह्नित मानों पर तुरंत क्लिनिक को संदेश भेजें। हर विज़िट पर पुरानी रिपोर्ट लाएँ ताकि रुझान दिखें।'], image: medicalTeamImage, likes: 57, mins: 4 },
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
