import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../theme';
import { Avatar, Btn, Card, LangPill, Pill, Progress, Toast, s, useToast } from '../components/common';
import type { Navigate, ScreenKey } from '../navigation';

const SERVICES: { label: string; icon: keyof typeof Ionicons.glyphMap; target: ScreenKey }[] = [
  { label: 'Book Appointment', icon: 'calendar', target: 'appointments' },
  { label: 'My Appointments', icon: 'list', target: 'appointments' },
  { label: 'Order Medicine', icon: 'medkit', target: 'medicine-store' },
  { label: 'My Orders', icon: 'bag-handle', target: 'orders' },
  { label: 'Live Lecture', icon: 'videocam', target: 'digest' },
  { label: 'Prescriptions', icon: 'document-text', target: 'profile' },
  { label: 'Daily Activity', icon: 'fitness', target: 'digest' },
  { label: 'Safety Guide', icon: 'shield-checkmark', target: 'digest' },
  { label: 'Useful Tools', icon: 'construct', target: 'settings' },
];
const STAGES = ['Placed', 'Packed', 'Dispatched', 'On the Way', 'Delivered'];

export default function PatientMobileHomeDashboard({ navigate }: { navigate: Navigate }) {
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [bell, setBell] = useState(true);
  const [details, setDetails] = useState(false);
  const [stage, setStage] = useState(3);
  const [guide, setGuide] = useState(false);
  const services = SERVICES.filter(x => x.label.toLowerCase().includes(query.toLowerCase()));
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <View style={s.between}>
      <View style={s.row}><Avatar initials="AC" /><View><Text style={s.muted}>Welcome back,</Text><Text style={s.h2}>Alex Carter</Text></View></View>
      <View style={s.row}><LangPill />
      <Pressable onPress={() => { setBell(false); toast.show('No new notifications. Appointment today at 2:30 PM.'); }} style={st.bell}>
        <Ionicons name="notifications-outline" size={22} color={colors.text} />{bell ? <View style={st.dot} /> : null}</Pressable></View>
    </View>
    <TextInput style={s.input} placeholder="Search services…" value={query} onChangeText={setQuery} />
    <Toast msg={toast.msg} />
    <Card>
      <View style={s.between}><Text style={s.h2}>Upcoming Appointment</Text><Pill label="Confirmed" tone="green" /></View>
      <View style={s.row}><Avatar initials="SJ" /><View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>Dr. Sarah Jenkins</Text><Text style={s.muted}>Cardiology Clinic • Today, 2:30 PM</Text></View></View>
      {details ? <Text style={s.muted}>ID: APPT-9041 · Cardiology Dept · Arrive 15 minutes early with your insurance card and current prescriptions.</Text> : null}
      <View style={s.row}><Btn label={details ? 'Hide Details' : 'View Details'} outline onPress={() => setDetails(!details)} />
        <Btn label="Reschedule" onPress={() => navigate('appointments')} /></View>
    </Card>
    <Card>
      <View style={s.between}><Text style={s.h2}>Medicine Order Status</Text><Pill label={STAGES[stage]} tone="amber" /></View>
      <Text style={s.muted}>Order #CF-8924 · 3 Prescribed Items • Total $42.50</Text>
      <Progress pct={(stage + 1) * 20} />
      <View style={s.between}>{STAGES.map((x, i) => <Text key={x} style={[st.stage, i <= stage && { color: colors.teal, fontWeight: '700' }]}>{x}</Text>)}</View>
      <Btn label={stage >= 4 ? 'Delivered ✓' : 'Track Live'} onPress={() => stage < 4 ? setStage(stage + 1) : navigate('orders')} />
    </Card>
    <Text style={s.h2}>Quick Services</Text>
    <View style={st.grid}>{services.map(x => <Pressable key={x.label} onPress={() => navigate(x.target)} style={st.tile}>
      <View style={st.tileIcon}><Ionicons name={x.icon} size={22} color={colors.primary} /></View>
      <Text style={st.tileLabel}>{x.label}</Text></Pressable>)}
      {services.length === 0 ? <Text style={s.muted}>No services match “{query}”.</Text> : null}</View>
    <Card>
      <View style={s.between}><Text style={s.h2}>Today's Health Tip</Text><Pill label="Updated Daily" /></View>
      <Text style={[s.body, { fontWeight: '700' }]}>Stay Hydrated!</Text>
      <Text style={s.muted}>Drinking 8-10 glasses of water daily boosts cognitive function, improves skin health, and speeds up clinical recovery.</Text>
      {guide ? <Text style={s.muted}>Keep a bottle at your desk, drink a glass before each meal, and check urine colour — pale yellow means you are on track.</Text> : null}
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
});
