import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import DigiLockerImport from '../components/DigiLockerImport';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

type Rx = { name: string; kind: string; status: 'Active' | 'Expired'; dose: string; doctor: string; issued: string; refills: string; instructions: string };
const RX: Rx[] = [
  { name: 'Amoxicillin 500mg', kind: 'Antibiotic • Oral Capsule', status: 'Active', dose: '1 capsule 3x daily for 10 days', doctor: 'Dr. Sarah Jenkins', issued: 'Issued Oct 12, 2024', refills: '2 refills left', instructions: 'Take 1 capsule three times daily, 1 hour after meals. Complete the full 10-day course even if you feel better.' },
  { name: 'Albuterol Inhaler', kind: 'Bronchodilator • 90mcg Inhaler', status: 'Active', dose: '2 puffs every 4-6 hours as needed', doctor: 'Dr. Alexander Mercer', issued: 'Issued Sep 05, 2024', refills: '1 refill left', instructions: 'Shake well before use. Take 2 puffs every 4-6 hours as needed for wheezing or shortness of breath.' },
  { name: 'Prednisone 10mg', kind: 'Corticosteroid • Oral Tablet', status: 'Expired', dose: '2 tablets daily with food for 5 days', doctor: 'Dr. Sarah Jenkins', issued: 'Issued Jun 15, 2024', refills: '0 refills left', instructions: 'Take 2 tablets daily with food for 5 days. Do not stop abruptly without consulting your clinician.' },
];

export default function PrescriptionHistory({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [tab, setTab] = useState<'Active' | 'Past & Expired'>('Active');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [ordered, setOrdered] = useState<string[]>([]);
  const list = RX.filter(r => (tab === 'Active' ? r.status === 'Active' : r.status === 'Expired')
    && (r.name + ' ' + r.doctor).toLowerCase().includes(query.toLowerCase()));
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={() => navigate('home')} title="Prescription History" />
    <TextInput style={s.input} placeholder="Search prescriptions, doctors..." value={query} onChangeText={setQuery} />
    <View style={st.seg}>{(['Active', 'Past & Expired'] as const).map(t => <Pressable key={t} onPress={() => setTab(t)} style={[st.segBtn, tab === t && st.segOn]}>
      <Text style={[st.segText, tab === t && { color: '#fff' }]}>{t}</Text></Pressable>)}</View>
    <Toast msg={toast.msg} />
    {list.map(r => <Card key={r.name}>
      <View style={s.between}><View style={{ flex: 1 }}>
        <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{r.name}</Text>
        <Text style={s.muted}>{r.kind}</Text></View>
        <Pill label={r.status} tone={r.status === 'Active' ? 'green' : 'red'} /></View>
      <View style={s.row}><Ionicons name="time-outline" size={16} color={colors.muted} /><Text style={s.body}>{r.dose}</Text></View>
      <View style={s.row}><Ionicons name="person-outline" size={16} color={colors.muted} />
        <Text style={s.muted}>Prescribed by <Text style={{ color: colors.text, fontWeight: '700' }}>{r.doctor}</Text></Text></View>
      <View style={s.row}><Ionicons name="calendar-outline" size={16} color={colors.muted} />
        <Text style={s.muted}>{r.issued} • {r.refills}</Text></View>
      {open === r.name ? <Text style={s.muted}>{r.instructions}</Text> : null}
      <View style={s.row}>
        {r.status === 'Active'
          ? <Btn label={ordered.includes(r.name) ? 'Refill Ordered ✓' : 'Order Refill'} onPress={() => { setOrdered(o => o.includes(r.name) ? o : [...o, r.name]); toast.show(`Refill ordered for ${r.name} — track it in My Orders.`); }} />
          : <Btn label="Refill Expired" outline onPress={() => toast.show(`${r.name} has expired — book an appointment to renew it.`)} />}
        <Btn label={open === r.name ? 'Hide Instructions' : 'Instructions'} outline onPress={() => setOpen(open === r.name ? null : r.name)} />
      </View>
    </Card>)}
    {list.length === 0 ? <Text style={s.muted}>No prescriptions match “{query}”.</Text> : null}
      <DigiLockerImport onImport={(n)=>toast.show(n+' — Verified, source DigiLocker')} />
  </ScrollView>;
}
const st = StyleSheet.create({
  seg: { flexDirection: 'row', backgroundColor: colors.inputBg, borderRadius: radius.md, padding: 4, gap: 4 },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: 'center' },
  segOn: { backgroundColor: colors.primary },
  segText: { fontSize: 13, fontWeight: '700', color: colors.muted },
});
