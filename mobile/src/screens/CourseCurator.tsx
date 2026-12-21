import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Btn, Card, Header, Pill, Progress, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

type Reminder = { name: string; status: 'Taken' | 'Due Now' | 'Upcoming'; detail: string; time: string; note?: string };
const INITIAL: Reminder[] = [
  { name: 'Amoxicillin 500mg', status: 'Taken', detail: '1 Capsule • Take 1 hour after breakfast', time: '08:00 AM', note: 'Logged at 08:12 AM' },
  { name: 'Albuterol Inhaler', status: 'Due Now', detail: '2 Puffs • Every 4-6 hours as needed', time: '02:00 PM', note: 'Next: 06:00 PM' },
  { name: 'Prednisone 10mg', status: 'Upcoming', detail: '1 Tablet • Take with dinner or milk', time: '09:00 PM' },
];
const WEEK: [string, string][] = [['M', '11'], ['T', '12'], ['W', '13'], ['T', '14'], ['F', '15'], ['S', '16'], ['S', '17']];

export default function CourseCurator({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [day, setDay] = useState('12');
  const [reminders, setReminders] = useState(INITIAL);
  const [push, setPush] = useState(true);
  const [refill, setRefill] = useState(true);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [error, setError] = useState('');
  const markTaken = (name: string) => {
    setReminders(r => r.map(x => x.name === name ? { ...x, status: 'Taken', note: 'Logged just now' } : x));
    toast.show(`${name} marked as taken.`);
  };
  const snooze = (name: string) => toast.show(`${name} reminder snoozed for 15 minutes.`);
  const addCourse = () => {
    if (!newName.trim()) { setError('Enter the medication name.'); return; }
    setError('');
    setReminders(r => [...r, { name: newName.trim(), status: 'Upcoming', detail: newDetail.trim() || 'As prescribed', time: '09:00 PM' }]);
    setNewName(''); setNewDetail(''); setAdding(false);
    toast.show('New medication course added to your reminders.');
  };
  const pref = (label: string, sub: string, value: boolean, set: (v: boolean) => void) => (
    <View style={s.between}><View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>{label}</Text><Text style={s.small}>{sub}</Text></View>
      <Switch value={value} onValueChange={v => { set(v); toast.show(`${label} ${v ? 'on' : 'off'}.`); }}
        trackColor={{ true: colors.teal, false: colors.border }} thumbColor="#fff" /></View>);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={() => navigate('home')} title="Course Curator" sub="Smart Medication Reminders" />
    <Toast msg={toast.msg} />
    <View style={s.between}><Pill label="3 Active Courses" /><Text style={s.muted}>Today, Oct 12</Text></View>
    <Card>
      <Pressable style={s.between} onPress={() => toast.show('Weekly view — tap a day to see its reminders.')}>
        <Text style={[s.body, { fontWeight: '700' }]}>{tr('Weekly View')}</Text>
        <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
      <View style={s.row}>{WEEK.map(([d, n]) => <Pressable key={n} onPress={() => setDay(n)} style={[st.day, day === n && st.dayOn]}>
        <Text style={[st.dayText, day === n && { color: '#fff' }]}>{d}</Text>
        <Text style={[st.dayNum, day === n && { color: '#fff' }]}>{n}</Text></Pressable>)}</View>
    </Card>
    <Card>
      <Text style={s.h2}>{tr('Medication Adherence')}</Text>
      <Text style={s.muted}>Your current adherence rate is <Text style={{ color: colors.teal, fontWeight: '800' }}>94%</Text> this week. Keep up the great work!</Text>
      <Progress pct={94} />
    </Card>
    <View style={s.between}><Text style={s.h2}>Today's Reminders</Text><Pill label={`${reminders.length} Reminders Set`} /></View>
    {reminders.map(r => <Card key={r.name}>
      <View style={s.between}><Text style={[s.body, { fontWeight: '800', flex: 1 }]}>{r.name}</Text>
        <Pill label={r.status} tone={r.status === 'Taken' ? 'green' : r.status === 'Due Now' ? 'amber' : 'sky'} /></View>
      <Text style={s.muted}>{r.detail}</Text>
      <View style={s.row}><Ionicons name="time-outline" size={16} color={colors.muted} /><Text style={s.muted}>{r.time}</Text>
        {r.note ? <Text style={s.small}>{r.note}</Text> : null}</View>
      {r.status === 'Due Now' ? <View style={s.row}>
        <Btn label="Mark as Taken" onPress={() => markTaken(r.name)} />
        <Btn label="Snooze 15m" outline onPress={() => snooze(r.name)} /></View> : null}
    </Card>)}
    <Text style={s.h2}>{tr('Reminder Preferences')}</Text>
    <Card>
      {pref('Push Notifications', 'Receive instant screen alerts', push, setPush)}
      <View style={st.divider} />
      {pref('Refill Alerts', 'Remind when course has < 3 days left', refill, setRefill)}
    </Card>
    {adding ? <Card>
      <Text style={s.h2}>{tr('Add New Medication Course')}</Text>
      <View><Text style={s.label}>Medication</Text>
        <TextInput style={s.input} value={newName} onChangeText={setNewName} placeholder="e.g. Vitamin D3 1000 IU" /></View>
      <View><Text style={s.label}>{tr('Instructions')}</Text>
        <TextInput style={s.input} value={newDetail} onChangeText={setNewDetail} placeholder="e.g. 1 Tablet • Take with breakfast" /></View>
      {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
      <View style={s.row}><Btn label="Cancel" outline onPress={() => setAdding(false)} /><Btn label="Add Course" onPress={addCourse} /></View>
    </Card> : <Btn label="+  Add New Medication Course" onPress={() => setAdding(true)} />}
  </ScrollView>;
}
const st = StyleSheet.create({
  day: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
  dayOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayText: { fontSize: 11, color: colors.muted }, dayNum: { fontSize: 16, fontWeight: '800', color: colors.text },
  divider: { height: 1, backgroundColor: colors.border },
});
