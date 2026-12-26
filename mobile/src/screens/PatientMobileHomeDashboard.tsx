import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Avatar, Btn, Card, Pill, Progress, Toast, callAssist, s, useToast } from '../components/common';
import { loadOrders, readChatOrders, subscribeOrders } from '../utils/orderStore';
import type { Navigate, ScreenKey } from '../navigation';
import { tr, useLang } from '../i18n';
import { HEALTH_TIPS, tipIndexForToday } from '../healthTips';

const SERVICES: { label: string; icon: string; target?: ScreenKey; action?: 'call' }[] = [
  { label: 'Book Appointment', icon: 'calendar', target: 'appointments' },
  { label: 'My Appointments', icon: 'list', target: 'appointments' },
  { label: 'My Orders', icon: 'bag-handle', target: 'orders' },
  { label: 'Live Lecture', icon: 'videocam', target: 'lecture' },
  { label: 'Ask Staff', icon: 'chatbubble-ellipses', target: 'query' },
  { label: 'Prescriptions', icon: 'document-text', target: 'prescriptions' },
  { label: 'Call Assist', icon: 'call', action: 'call' },
];
const STAGES = ['Placed', 'Packed', 'Dispatched', 'On the Way', 'Delivered'];

export default function PatientMobileHomeDashboard({ navigate }: { navigate: Navigate }) {
  const lang = useLang();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [details, setDetails] = useState(false);
  const [stage, setStage] = useState(3);
  const [guide, setGuide] = useState(false);
  // Health tips: opens on today's tip, ">" steps to the next, shuffle jumps
  // to a random different tip. Text follows the app language (EN/HI).
  const [tipIndex, setTipIndex] = useState(() => tipIndexForToday());
  const tip = HEALTH_TIPS[tipIndex];
  const nextTip = () => { setGuide(false); setTipIndex(i => (i + 1) % HEALTH_TIPS.length); };
  const shuffleTip = () => {
    setGuide(false);
    setTipIndex(i => {
      let n = Math.floor(Math.random() * HEALTH_TIPS.length);
      if (n === i) n = (n + 1) % HEALTH_TIPS.length;
      return n;
    });
  };
  const [, forceOrders] = useState(0);
  useEffect(() => { loadOrders(); return subscribeOrders(() => forceOrders(x => x + 1)); }, []);
  const latestChatOrder = readChatOrders()[0];
  const services = SERVICES.filter(x => x.label.toLowerCase().includes(query.toLowerCase()));
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <TextInput style={s.input} placeholder={tr('Search doctors, guides...')} value={query} onChangeText={setQuery} />
    <Toast msg={toast.msg} />
    <Card>
      <View style={s.between}><Text style={s.h2}>{tr('Upcoming Appointment')}</Text><Pill label="Confirmed" tone="green" /></View>
      <View style={s.row}><Avatar initials="SJ" /><View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>Dr. Sarah Jenkins</Text><Text style={s.muted}>Rheumatology Clinic • Today, 2:30 PM</Text></View></View>
      {details ? <Text style={s.muted}>ID: APPT-9041 · Rheumatology Dept · Arrive 15 minutes early with your insurance card and current prescriptions.</Text> : null}
      <View style={s.row}><Btn label={details ? 'Hide Details' : 'View Details'} outline onPress={() => setDetails(!details)} />
        <Btn label="Reschedule" onPress={() => navigate('appointments')} /></View>
    </Card>
    <Pressable onPress={() => navigate('orders')} accessibilityRole="button" accessibilityLabel={tr('Medicine Order Status')}>
    <Card>
      <View style={s.between}><Text style={s.h2}>{tr('Medicine Order Status')}</Text><Pill label={latestChatOrder ? latestChatOrder.status : STAGES[stage]} tone="amber" /></View>
      <Text style={s.muted}>{latestChatOrder ? `Order #${latestChatOrder.id} · ${latestChatOrder.prescriptionName || ''}` : 'Order #CF-8924 · 3 Prescribed Items • Total ₹425'}</Text>
      <Progress pct={latestChatOrder ? 20 : (stage + 1) * 20} />
      <View style={s.between}>{STAGES.map((x, i) => <Text key={x} style={[st.stage, i <= (latestChatOrder ? 0 : stage) && { color: colors.teal, fontWeight: '700' }]}>{x}</Text>)}</View>
      <View style={s.btn}><Text style={s.btnText}>{tr(stage >= 4 ? 'Delivered ✓' : 'Track Live')}</Text></View>
    </Card>
    </Pressable>
    <Text style={s.h2}>{tr('Quick Services')}</Text>
    <View style={st.grid}>{services.map(x => <Pressable key={tr(x.label)} accessibilityRole="button" accessibilityLabel={tr(x.label)} onPress={() => x.action === 'call' ? callAssist() : x.target && navigate(x.target)} style={st.tile}>
      <View style={st.tileIcon}><Ionicons name={x.icon} size={22} color={colors.primary} /></View>
      <Text style={st.tileLabel}>{tr(x.label)}</Text></Pressable>)}
      {services.length === 0 ? <Text style={s.muted}>No services match “{query}”.</Text> : null}</View>
    <Card>
      <View style={s.between}><Text style={s.h2}>{tr("Today's Health Tip")}</Text><Pill label="Updated Daily" /></View>
      <Text style={[s.body, { fontWeight: '700' }]}>{tip.title[lang]}</Text>
      <Text style={s.muted}>{tip.body[lang]}</Text>
      {guide ? <Text style={s.muted}>{tip.guide[lang]}</Text> : null}
      <View style={s.between}>
        <View>
          <View style={st.tipDots}>
            {HEALTH_TIPS.map((t, i) => <View key={t.title.EN} style={[st.tipDot, i === tipIndex && st.tipDotOn]} />)}
          </View>
          <Text style={st.tipCounter}>{tipIndex + 1} / {HEALTH_TIPS.length}</Text>
        </View>
        <View style={s.row}>
          <Pressable onPress={shuffleTip} accessibilityLabel={tr('Shuffle health tip')} style={st.tipBtn}>
            <Ionicons name="shuffle" size={18} color={colors.primary} />
          </Pressable>
          <Pressable onPress={nextTip} accessibilityLabel={tr('Next health tip')} style={[st.tipBtn, st.tipBtnPrimary]}>
            <Ionicons name="chevron-forward" size={20} color="#fff" />
          </Pressable>
        </View>
      </View>
      <Btn label={guide ? 'Hide Guide' : 'Read Full Guide'} outline onPress={() => setGuide(!guide)} />
    </Card>
    <Text style={[s.small, { textAlign: 'center', lineHeight: 18 }]}>CareFlow Pro is a secure clinical companion. This dashboard is designed for patient engagement. In case of emergency, please dial emergency services immediately.</Text>
  </ScrollView>;
}
const st = StyleSheet.create({
  bell: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.red },
  stage: { fontSize: 9.5, color: colors.faint, flex: 1, textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { width: '30%', flexGrow: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 14, alignItems: 'center', gap: 8 },
  tileIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  tileLabel: { fontSize: 12, fontWeight: '600', color: colors.text, textAlign: 'center' },
  tipDots: { flexDirection: 'row', gap: 4, marginBottom: 4 },
  tipDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  tipDotOn: { width: 16, backgroundColor: colors.teal },
  tipCounter: { fontSize: 11, color: colors.faint, fontWeight: '700' },
  tipBtn: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, borderColor: colors.primary, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  tipBtnPrimary: { backgroundColor: colors.primary },
});
