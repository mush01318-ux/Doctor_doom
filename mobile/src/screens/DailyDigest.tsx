import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, Card, Header, Pill, Progress, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { physiotherapyImage, healthyBowlImage } from '../assets/userImages';
import { selectArticle } from './Articles';

const METRICS = [
  { icon: 'flame' as const, label: 'Calories', value: '450', unit: 'kcal', pct: 75, goal: 'Goal: 600' },
  { icon: 'navigate' as const, label: 'Distance', value: '5.8', unit: 'km', pct: 72, goal: 'Goal: 8.0' },
  { icon: 'timer' as const, label: 'Active Time', value: '45', unit: 'mins', pct: 90, goal: 'Goal: 50' },
];
const ARTICLES = [
  { tag: 'Rheumatology Insights', author: 'Dr. Sarah Jenkins', when: 'Today', title: 'Managing Joint Health Through Daily Activity', body: 'Movement is medicine for stiff joints. Taking at least 8,000 steps a day, paced through the day, eases morning stiffness and keeps the muscles around your joints strong.', likes: 42, image: physiotherapyImage },
  { tag: 'Bone Health Tips', author: 'Physiotherapy Team', when: 'Yesterday', title: 'Building Strong Bones: Calcium, Protein & Vitamin D', body: 'Strong bones need calcium, protein and vitamin D every day. Learn simple Indian meal swaps — ragi, curd, dal and leafy greens — that support bone density at any age.', likes: 108, image: healthyBowlImage },
];
export default function DailyDigest({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [claimed, setClaimed] = useState(false);
  const [liked, setLiked] = useState<number[]>([]);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Daily Activity" sub="Your personalized joint, bone & movement feed" />
    <Toast msg={toast.msg} />
    <Card>
      <View style={s.between}><View><Text style={s.h2}>{tr('Daily Activity')}</Text><Text style={s.small}>Activity synced 5 mins ago</Text></View><Pill label="On Track" tone="green" /></View>
      <View style={s.row}><Ionicons name="footsteps" size={30} color={colors.teal} />
        <Text style={{ fontSize: 34, fontWeight: '800', color: colors.text }}>8,420</Text><Text style={s.muted}>{tr('Steps')}</Text></View>
      <Progress pct={84} /><Text style={s.small}>Goal: 10,000 steps</Text>
      <View style={s.row}>{METRICS.map(m => <View key={tr(m.label)} style={st.metric}>
        <Ionicons name={m.icon} size={18} color={colors.primary} />
        <Text style={st.metricVal}>{m.value} <Text style={s.small}>{m.unit}</Text></Text>
        <Text style={s.small}>{tr(m.label)} · {m.pct}%</Text><Progress pct={m.pct} color={colors.primary} /><Text style={s.small}>{m.goal}</Text>
      </View>)}</View>
    </Card>
    <Text style={s.h2}>{tr('Special Promotions')}</Text>
    <Card style={{ backgroundColor: colors.teal }}>
      <Pill label="Exclusive Offer" tone="green" />
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '800' }}>{tr('Free Virtual Physiotherapy Consultation')}</Text>
      <Text style={{ color: colors.tealLight }}>{tr('Claim your complimentary 1-on-1 joint mobility assessment with our physiotherapy experts this week.')}</Text>
      <View style={s.between}><Text style={{ color: colors.tealLight, fontSize: 12 }}>Expires in 3 days</Text></View>
      <Btn label={claimed ? 'Voucher Claimed ✓' : 'Claim Voucher'} outline onPress={() => { setClaimed(true); toast.show('Voucher claimed — check your clinical inbox to book.'); }} />
    </Card>
    <View style={s.between}><Text style={s.h2}>{tr('Latest Updates & Articles')}</Text><Pressable onPress={() => navigate('articles')}><Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('View All')} →</Text></Pressable></View>
    {ARTICLES.map((a, i) => <Card key={a.title}>
      <Pill label={a.tag} />
      <Image source={{ uri: a.image }} style={{ width: '100%', aspectRatio: 3 / 2, borderRadius: 12 }} resizeMode="contain" accessibilityLabel={a.title} />
      <Text style={s.small}>{a.author} • {a.when}</Text>
      <Text style={[s.body, { fontWeight: '800', fontSize: 16, lineHeight: 22 }]}>{a.title}</Text>
      <Text style={[s.muted, { lineHeight: 20 }]}>{a.body}</Text>
      <View style={s.between}>
        <Pressable onPress={() => { selectArticle('article-' + (i + 1)); navigate('article'); }}><Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('Read Full Article')} →</Text></Pressable>
        <Pressable onPress={() => setLiked(l => l.includes(i) ? l.filter(x => x !== i) : [...l, i])} style={s.row}>
          <Ionicons name={liked.includes(i) ? 'heart' : 'heart-outline'} size={18} color={colors.red} />
          <Text style={s.muted}>{a.likes + (liked.includes(i) ? 1 : 0)}</Text></Pressable>
      </View>
    </Card>)}
  </ScrollView>;
}
const st = StyleSheet.create({
  metric: { flex: 1, gap: 5, backgroundColor: colors.background, borderRadius: 14, padding: 10 },
  metricVal: { fontSize: 18, fontWeight: '800', color: colors.text },
});
