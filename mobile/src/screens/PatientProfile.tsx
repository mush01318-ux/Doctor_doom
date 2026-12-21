import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Avatar, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';

const VITALS = [
  { icon: 'heart' as const, label: 'Heart Rate', value: '72 bpm' },
  { icon: 'scale' as const, label: 'Weight', value: '78 kg' },
  { icon: 'resize' as const, label: 'Height', value: '182 cm' },
];
export default function PatientProfile({ navigate }: { navigate: Navigate }) {
  const toast = useToast();
  const row = (icon: string, title: string, sub: string, onPress: () => void) => (
    <Pressable style={s.between} onPress={onPress}>
      <View style={s.row}><View style={st.icon}><Ionicons name={icon} size={20} color={colors.primary} /></View>
        <View><Text style={[s.body, { fontWeight: '700' }]}>{title}</Text><Text style={s.small}>{sub}</Text></View></View>
      <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="My Profile" right={<Pressable onPress={() => navigate('login')} style={st.signOut}>
      <Ionicons name="log-out-outline" size={16} color={colors.red} /><Text style={{ color: colors.red, fontWeight: '700' }}>Sign Out</Text></Pressable>} />
    <Toast msg={toast.msg} />
    <Card style={{ alignItems: 'center' }}>
      <Avatar initials="AC" size={76} />
      <Text style={{ fontSize: 20, fontWeight: '800', color: colors.text }}>Alex Carter</Text>
      <Text style={s.muted}>Patient ID: PAT-9041</Text>
      <View style={s.row}><Pill label="Blood Type: O-Positive" tone="red" /><Pill label="Age: 34" /></View>
    </Card>
    <View style={s.row}>{VITALS.map(v => <Card key={v.label} style={{ flex: 1, alignItems: 'center' }}>
      <Ionicons name={v.icon} size={20} color={colors.teal} /><Text style={[s.body, { fontWeight: '800' }]}>{v.value}</Text><Text style={s.small}>{v.label}</Text></Card>)}</View>
    <Card>
      <Text style={s.small}>Primary Medical Insurance</Text>
      <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>Blue Shield Premium</Text>
      <View style={s.between}><View><Text style={s.small}>POLICY NUMBER</Text><Text style={[s.body, { fontWeight: '700' }]}>#BSP-9841-28</Text></View>
        <View><Text style={s.small}>CO-PAY STATUS</Text><Pill label="100% Covered" tone="green" /></View></View>
    </Card>
    <Text style={s.h2}>Clinical Records</Text>
    <Card>
      {row('flask', 'Lab Test Results', 'Cardiology Panel • Completed Oct 10', () => toast.show('Lab results open in your clinical inbox.'))}
      <View style={st.divider} />
      {row('shield-checkmark', 'Vaccine Passport', '3 Registered Doses • Verified', () => toast.show('Vaccine passport verified — 3 doses on record.'))}
    </Card>
    <Text style={s.h2}>Allergies & Medical History</Text>
    <Card>
      <Text style={[s.body, { fontWeight: '700' }]}>Active Allergies</Text>
      <View style={s.between}><Text style={s.body}>Penicillin</Text><Pill label="(Severe)" tone="red" /></View>
      <View style={s.between}><Text style={s.body}>Peanuts</Text><Pill label="(Moderate)" tone="amber" /></View>
      <View style={s.between}><Text style={s.body}>Sulfa Drugs</Text><Pill label="(Mild)" /></View>
      <View style={st.divider} />
      <Text style={[s.body, { fontWeight: '700' }]}>Diagnosed Conditions</Text>
      <View style={s.between}><Text style={s.body}>Asthma</Text><Text style={s.small}>Diagnosed 2018</Text></View>
      <View style={s.between}><Text style={s.body}>Hypertension</Text><Text style={s.small}>Controlled • Active</Text></View>
      <View style={s.between}><Text style={s.body}>Appendectomy</Text><Text style={s.small}>Surgical • 2015</Text></View>
    </Card>
    <Text style={s.h2}>Account Settings</Text>
    <Card>{row('settings', 'Settings & Preferences', 'Notifications, biometrics, language, HIPAA settings', () => navigate('settings'))}</Card>
    <Card style={{ backgroundColor: colors.primaryLight }}>
      <Text style={[s.body, { fontWeight: '800' }]}>🔒 Secure HIPAA Environment</Text>
      <Text style={s.muted}>Your personal health information (PHI) is encrypted and guarded under strict HIPAA guidelines. CareFlow never shares your clinical history.</Text>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({
  signOut: { flexDirection: 'row', gap: 5, alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: '#fff' },
  icon: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: colors.border },
});
