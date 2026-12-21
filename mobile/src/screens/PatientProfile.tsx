import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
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
  const [allergies, setAllergies] = useState<{ name: string; severity: string; tone: 'red'|'amber'|'sky' }[]>([
    { name: 'Penicillin', severity: 'Severe', tone: 'red' },
    { name: 'Peanuts', severity: 'Moderate', tone: 'amber' },
    { name: 'Sulfa Drugs', severity: 'Mild', tone: 'sky' },
  ]);
  const [allergyPopup, setAllergyPopup] = useState(false);
  const [newAllergy, setNewAllergy] = useState('');
  const [newSeverity, setNewSeverity] = useState<'Mild'|'Moderate'|'Severe'>('Mild');
  const addAllergy = () => {
    const name = newAllergy.trim();
    if (!name) { toast.show('Enter an allergy name'); return; }
    if (allergies.some(a => a.name.toLowerCase() === name.toLowerCase())) { toast.show('Allergy already listed'); return; }
    const tone = newSeverity === 'Severe' ? 'red' : newSeverity === 'Moderate' ? 'amber' : 'sky';
    setAllergies([...allergies, { name, severity: newSeverity, tone }]);
    setNewAllergy('');
    toast.show(`${name} added to Active Allergies`);
  };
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
      <Pressable onPress={() => setAllergyPopup(true)} accessibilityLabel="View Active Allergies" style={{ gap: 10 }}>
        <View style={s.between}>
          <Text style={[s.body, { fontWeight: '700' }]}>Active Allergies</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.faint} />
        </View>
        {allergies.map(a => (
          <View key={a.name} style={s.between}><Text style={s.body}>{a.name}</Text><Pill label={`(${a.severity})`} tone={a.tone} /></View>
        ))}
        {allergies.length === 0 ? <Text style={s.small}>No active allergies</Text> : null}
      </Pressable>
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

    <Modal visible={allergyPopup} transparent animationType="fade" onRequestClose={() => setAllergyPopup(false)}>
      <Pressable style={st.overlay} onPress={() => setAllergyPopup(false)}>
        <Pressable style={st.popup} onPress={() => undefined}>
          <Pressable onPress={() => setAllergyPopup(false)} accessibilityLabel="Close" style={st.closeBtn}>
            <Ionicons name="close" size={18} color={colors.text} />
          </Pressable>
          <View style={s.row}>
            <Ionicons name="alert-circle" size={18} color={colors.red} />
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>Active Allergies</Text>
          </View>
          {allergies.map(a => (
            <View key={a.name} style={s.between}>
              <View style={s.row}><Text style={s.body}>{a.name}</Text><Pill label={`(${a.severity})`} tone={a.tone} /></View>
              <Pressable accessibilityLabel={`Remove ${a.name}`} style={st.removeBtn}
                onPress={() => { setAllergies(allergies.filter(x => x.name !== a.name)); toast.show(`${a.name} removed`); }}>
                <Ionicons name="close" size={13} color={colors.muted} />
              </Pressable>
            </View>
          ))}
          {allergies.length === 0 ? <Text style={s.small}>No active allergies</Text> : null}
          <View style={s.row}>
            {(['Mild','Moderate','Severe'] as const).map(sev => (
              <Pressable key={sev} onPress={() => setNewSeverity(sev)}
                style={[st.sevBtn, newSeverity === sev && st.sevBtnOn]}>
                <Text style={[st.sevText, newSeverity === sev && { color: '#fff' }]}>{sev}</Text>
              </Pressable>
            ))}
          </View>
          <View style={s.row}>
            <TextInput value={newAllergy} onChangeText={setNewAllergy} placeholder="Add allergy (e.g. Dust)"
              placeholderTextColor={colors.faint} style={[s.input, { flex: 1 }]} returnKeyType="done" onSubmitEditing={addAllergy} />
            <Pressable onPress={addAllergy} style={st.addBtn}><Text style={st.addText}>Add</Text></Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  </ScrollView>;
}
const st = StyleSheet.create({
  signOut: { flexDirection: 'row', gap: 5, alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: '#fff' },
  icon: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: colors.border },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  popup: { width: '100%', maxWidth: 380, backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 20, gap: 12 },
  closeBtn: { position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  removeBtn: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  sevBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#fff' },
  sevBtnOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  sevText: { fontSize: 12, fontWeight: '700', color: colors.text },
  addBtn: { backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 13 },
  addText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
