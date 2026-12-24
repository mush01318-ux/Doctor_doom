import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Avatar, Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

type Appt = { id: string; status: string; initials: string; doctor: string; dept: string; date: string; time: string; group: 'Upcoming'|'Completed'|'Cancelled' };
const INITIAL: Appt[] = [
  { id: 'APPT-9041', status: 'Confirmed', initials: 'SJ', doctor: 'Dr. Sarah Jenkins', dept: 'Rheumatology Clinic • Rheumatology Dept', date: 'Today, Oct 12', time: '2:30 PM', group: 'Upcoming' },
  { id: 'APPT-8104', status: 'Pending', initials: 'MV', doctor: 'Dr. Marcus Vance', dept: 'Orthopaedics Clinic • Joint Assessment', date: 'Oct 18, 2024', time: '10:00 AM', group: 'Upcoming' },
  { id: 'APPT-7612', status: 'Completed', initials: 'SJ', doctor: 'Dr. Sarah Jenkins', dept: 'Rheumatology Clinic • DMARD Review', date: 'Sep 28, 2024', time: '11:15 AM', group: 'Completed' },
  { id: 'APPT-6411', status: 'Cancelled', initials: 'MV', doctor: 'Dr. Marcus Vance', dept: 'Orthopaedics Clinic • Joint Assessment', date: 'Sep 14, 2024', time: '03:30 PM', group: 'Cancelled' },
];
const DAYS = [['Mon','11'],['Tue','12'],['Wed','13'],['Thu','14'],['Fri','15'],['Sat','16']];
const SLOTS = ['09:00 AM','10:30 AM','11:00 AM','02:00 PM','03:30 PM','04:00 PM'];
const REASONS = ['Routine Rheumatology Review','Joint Pain / Swelling Evaluation','Prescription Renewal','Follow-up Consultation'];

export default function PatientMobileAppointments({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [mode, setMode] = useState<'list'|'book'>('list');
  const [tab, setTab] = useState<'Upcoming'|'Completed'|'Cancelled'>('Upcoming');
  const [appts, setAppts] = useState(INITIAL);
  const [day, setDay] = useState('12'); const [slot, setSlot] = useState('');
  const [name, setName] = useState('Alex Carter'); const [phone, setPhone] = useState(''); const [reason, setReason] = useState(REASONS[0]);
  const [error, setError] = useState('');
  const cancel = (id: string) => { setAppts(a => a.map(x => x.id === id ? { ...x, status: 'Cancelled', group: 'Cancelled' } : x)); toast.show(`${id} cancelled. You can rebook from the Cancelled tab.`); };
  const confirm = () => {
    if (!slot) { setError('Please choose an available time slot.'); return; }
    if (!name.trim()) { setError('Patient full name is required.'); return; }
    if (phone.replace(/\D/g, '').length < 7) { setError('Enter a valid contact phone number.'); return; }
    setError(''); setAppts(a => [{ id: 'APPT-' + (9042 + a.length), status: 'Confirmed', initials: 'SJ', doctor: 'Dr. Sarah Jenkins', dept: 'Rheumatology Clinic • ' + reason, date: 'Oct ' + day + ', 2024', time: slot, group: 'Upcoming' }, ...a]);
    setMode('list'); setTab('Upcoming'); toast.show(`Appointment confirmed for Oct ${day} at ${slot}.`);
  };
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title={mode === 'list' ? 'My Appointments' : 'Book Appointment'}
      sub={mode === 'list' ? 'Track and manage your scheduled clinic visits' : 'Secure clinic reservation in 3 steps'} />
    <View style={st.seg}>{(['list','book'] as const).map(m => <Pressable key={m} onPress={() => setMode(m)} style={[st.segBtn, mode === m && st.segOn]}>
      <Text style={[st.segText, mode === m && { color: '#fff' }]}>{tr(m === 'list' ? 'My Appointments' : 'Book Appointment')}</Text></Pressable>)}</View>
    <Toast msg={toast.msg} />
    {mode === 'list' ? <>
      <Card style={{ backgroundColor: colors.primary }}>
        <Text style={{ color: '#fff', fontSize: 17, fontWeight: '800' }}>{tr('Need a checkup?')}</Text>
        <Text style={{ color: colors.primaryLight }}>{tr('Schedule a new consultation with our specialists')}</Text>
        <GuideHighlight active={guideHighlight === 'booking'} ringRadius={16}>
          <Btn label="New Appointment" outline onPress={() => setMode('book')} />
        </GuideHighlight>
      </Card>
      <View style={st.seg}>{(['Upcoming','Completed','Cancelled'] as const).map(t => <Pressable key={t} onPress={() => setTab(t)} style={[st.segBtn, tab === t && st.segOn]}>
        <Text style={[st.segText, tab === t && { color: '#fff' }]}>{t}</Text></Pressable>)}</View>
      {appts.filter(a => a.group === tab).map(a => <Card key={a.id}>
        <View style={s.between}><Text style={s.small}>ID: {a.id}</Text>
          <Pill label={a.status} tone={a.status === 'Confirmed' || a.status === 'Completed' ? 'green' : a.status === 'Pending' ? 'amber' : 'red'} /></View>
        <View style={s.row}><Avatar initials={a.initials} /><View style={{ flex: 1 }}>
          <Text style={[s.body, { fontWeight: '700' }]}>{a.doctor}</Text><Text style={s.muted}>{a.dept}</Text></View></View>
        <View style={s.row}><Ionicons name="calendar-outline" size={16} color={colors.muted} /><Text style={s.muted}>{a.date}</Text>
          <Ionicons name="time-outline" size={16} color={colors.muted} /><Text style={s.muted}>{a.time}</Text></View>
        {a.group === 'Upcoming' ? <View style={s.row}><Btn label="Cancel Visit" danger onPress={() => cancel(a.id)} />
          <Btn label="Reschedule" onPress={() => setMode('book')} /></View>
        : a.group === 'Completed' ? <View style={s.row}><Btn label="View Summary" outline onPress={() => toast.show('Visit summary sent to your clinical inbox.')} />
          <Btn label="Book Again" onPress={() => setMode('book')} /></View>
        : <Btn label="Rebook Appointment" onPress={() => setMode('book')} />}
      </Card>)}
      {appts.filter(a => a.group === tab).length === 0 ? <Text style={s.muted}>No {tab.toLowerCase()} appointments.</Text> : null}
    </> : <>
      <Text style={s.h2}>{tr('1. Select Clinician')}</Text>
      <Card><View style={s.row}><Avatar initials="SJ" size={56} /><View style={{ flex: 1 }}>
        <Text style={[s.body, { fontWeight: '700' }]}>Dr. Sarah Jenkins</Text><Text style={s.muted}>{tr('Rheumatology')}</Text>
        <Text style={s.small}>MD, DM Rheumatology · 15 Years Experience</Text>
        <Text style={s.small}>⭐ 4.9 (240 verified reviews)</Text></View><Ionicons name="checkmark-circle" size={24} color={colors.teal} /></View></Card>
      <Text style={s.h2}>{tr('2. Choose Date & Time')}</Text>
      <Card><Text style={[s.body, { fontWeight: '700' }]}>October 2024</Text>
        <View style={s.row}>{DAYS.map(([d, n]) => <Pressable key={n} onPress={() => setDay(n)} style={[st.day, day === n && st.dayOn]}>
          <Text style={[st.dayText, day === n && { color: '#fff' }]}>{d}</Text><Text style={[st.dayNum, day === n && { color: '#fff' }]}>{n}</Text></Pressable>)}</View>
        <Text style={s.label}>{tr('Available Slots (Tomorrow)')}</Text>
        <View style={st.wrap}>{SLOTS.map(x => <Pressable key={x} onPress={() => setSlot(x)} style={[st.slot, slot === x && st.dayOn]}>
          <Text style={[st.slotText, slot === x && { color: '#fff' }]}>{x}</Text></Pressable>)}</View></Card>
      <Text style={s.h2}>{tr('3. Patient Information')}</Text>
      <Card>
        <View><Text style={s.label}>{tr('Patient Full Name')}</Text><TextInput style={s.input} value={name} onChangeText={setName} /></View>
        <View><Text style={s.label}>{tr('Reason for Visit')}</Text><View style={st.wrap}>{REASONS.map(r => <Pressable key={r} onPress={() => setReason(r)} style={[st.slot, reason === r && st.dayOn]}>
          <Text style={[st.slotText, reason === r && { color: '#fff' }]}>{r}</Text></Pressable>)}</View></View>
        <View><Text style={s.label}>{tr('Contact Phone Number')}</Text>
          <TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="+1 555 010 2030" keyboardType="phone-pad" /></View>
        <Text style={s.small}><Text style={{ fontWeight: '700' }}>Cancellation Policy:</Text> Rescheduling or cancelling is permitted up to 4 hours before the appointment. Late actions may incur a clinic service fee.</Text>
        {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
        <View style={s.row}><Btn label="Cancel" outline onPress={() => setMode('list')} /><Btn label="Confirm Appointment" onPress={confirm} /></View>
      </Card>
    </>}
    <View style={st.endLine} />
  </ScrollView>;
}
const st = StyleSheet.create({
  endLine: { width: '80%', height: 1, alignSelf: 'center', backgroundColor: colors.border, opacity: 0.7, marginVertical: 24 },
  seg: { flexDirection: 'row', backgroundColor: colors.inputBg, borderRadius: radius.md, padding: 4, gap: 4 },
  segBtn: { flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: 'center' },
  segOn: { backgroundColor: colors.primary },
  segText: { fontSize: 13, fontWeight: '700', color: colors.muted },
  day: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
  dayOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayText: { fontSize: 11, color: colors.muted }, dayNum: { fontSize: 16, fontWeight: '800', color: colors.text },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  slot: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 999, borderWidth: 1, borderColor: colors.border },
  slotText: { fontSize: 12.5, fontWeight: '600', color: colors.text },
});
