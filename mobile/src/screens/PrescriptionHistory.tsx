import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { activeOrderTicket, createRefillTicket, readTickets, refillTemplate } from '../utils/ticketStore';

type Rx = { id: string; name: string; kind: string; status: 'Active' | 'Expired'; dose: string; doctor: string; issued: string; refills: string; instructions: string };
const RX: Rx[] = [
  { id: 'RX-2024-1042', name: 'Methotrexate 7.5mg', kind: 'DMARD • Weekly Tablet', status: 'Active', dose: '1 tablet once weekly, same day each week', doctor: 'Dr. Sarah Jenkins', issued: 'Issued Oct 12, 2024', refills: '2 refills left', instructions: 'Take once a week only — never daily. Take folic acid as prescribed and attend regular blood tests.' },
  { id: 'RX-2024-0977', name: 'Calcium + Vitamin D3', kind: 'Bone Health • Oral Tablet', status: 'Active', dose: '1 tablet daily after lunch', doctor: 'Dr. Alexander Mercer', issued: 'Issued Sep 05, 2024', refills: '1 refill left', instructions: 'Take after lunch for bone strength. Keep up weight-bearing exercise and sunlight exposure as advised.' },
  { id: 'RX-2024-0618', name: 'Prednisolone 5mg', kind: 'Corticosteroid • Oral Tablet', status: 'Expired', dose: '2 tablets daily with food for 5 days', doctor: 'Dr. Sarah Jenkins', issued: 'Issued Jun 15, 2024', refills: '0 refills left', instructions: 'Take 2 tablets daily with food for 5 days. Do not stop abruptly without consulting your clinician.' },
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
    <TextInput style={s.input} placeholder={tr("Search prescriptions, doctors...")} value={query} onChangeText={setQuery} />
    <View style={st.seg}>{(['Active', 'Past & Expired'] as const).map(t => <Pressable key={t} onPress={() => setTab(t)} style={[st.segBtn, tab === t && st.segOn]}>
      <Text style={[st.segText, tab === t && { color: '#fff' }]}>{tr(t)}</Text></Pressable>)}</View>
    <Toast msg={toast.msg} />
    {list.map(r => <Card key={r.name}>
      <View style={s.between}><View style={{ flex: 1 }}>
        <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{r.name}</Text>
        <Text style={s.muted}>{tr(r.kind)}</Text>
        <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 11 }}>{tr('Prescription ID')}: {r.id}</Text></View>
        <Pill label={r.status} tone={r.status === 'Active' ? 'green' : 'red'} /></View>
      <View style={s.row}><Ionicons name="time-outline" size={16} color={colors.muted} /><Text style={s.body}>{tr(r.dose)}</Text></View>
      <View style={s.row}><Ionicons name="person-outline" size={16} color={colors.muted} />
        <Text style={s.muted}>{tr('Prescribed by')} <Text style={{ color: colors.text, fontWeight: '700' }}>{r.doctor}</Text></Text></View>
      <View style={s.row}><Ionicons name="calendar-outline" size={16} color={colors.muted} />
        <Text style={s.muted}>{tr(r.issued)} • {tr(r.refills)}</Text></View>
      {open === r.name ? <Text style={s.muted}>{tr(r.instructions)}</Text> : null}
      <View style={s.row}>
        {r.status === 'Active'
          ? <Btn label={ordered.includes(r.id) ? 'Refill Sent ✓' : 'Order Refill'} onPress={() => {
              const at = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
              const mm = (from: 'patient' | 'bot', text: string) => ({ id: Math.random().toString(36).slice(2, 9), from, text, at });
              const active = activeOrderTicket(readTickets());
              if (active) { toast.show(`${tr('Active order ticket already exists')} ${active.id} — ${tr('already exists — view it instead of duplicating')}`); navigate('medicine'); return; }
              createRefillTicket(r, mm('bot', tr('How can I assist you?')), mm('patient', refillTemplate(r)),
                mm('bot', `${tr('Prescription Order')} ${r.id} ${tr('received. Confirm to place the refill order? Staff will verify it before packing; Cash on Delivery only.')}`));
              setOrdered(o => o.includes(r.id) ? o : [...o, r.id]);
              toast.show(`${tr('Refill request sent in chat')} · ${r.id}`);
              navigate('medicine');
            }} />
          : <Btn label="Refill Expired" outline onPress={() => toast.show(`${r.name} has expired — book an appointment to renew it.`)} />}
        <Btn label={open === r.name ? 'Hide Instructions' : 'Instructions'} outline onPress={() => setOpen(open === r.name ? null : r.name)} />
      </View>
    </Card>)}
    {list.length === 0 ? <Text style={s.muted}>No prescriptions match “{query}”.</Text> : null}
  </ScrollView>;
}
const st = StyleSheet.create({
  seg: { flexDirection: 'row', backgroundColor: colors.inputBg, borderRadius: radius.md, padding: 4, gap: 4 },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: 'center' },
  segOn: { backgroundColor: colors.primary },
  segText: { fontSize: 13, fontWeight: '700', color: colors.muted },
});
