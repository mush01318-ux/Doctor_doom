import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme';
import { Avatar, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

const VITALS = [
  { icon: 'calendar' as const, label: 'Next Visit', value: 'Today 2:30 PM' },
  { icon: 'scale' as const, label: 'Weight', value: '78 kg' },
  { icon: 'resize' as const, label: 'Height', value: '182 cm' },
];
export default function PatientProfile({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  // Onboarding-captured profile (AsyncStorage) reflected here when present.
  const [profile, setProfile] = useState<any>(null);
  useEffect(() => {
    AsyncStorage.getItem('careflow_profile').then(v => {
      if (!v) return;
      try {
        const saved = JSON.parse(v);
        setProfile(saved);
        if (Array.isArray(saved.allergies) && saved.allergies.length)
          setAllergies(saved.allergies.map((name: string) => ({ name, severity: 'Mild', tone: 'sky' as const })));
        if (Array.isArray(saved.medicalHistory) && saved.medicalHistory.length)
          setHistory(saved.medicalHistory.map((name: string) => ({ name, detail: 'Active' })));
      } catch { /* ignore malformed local profile */ }
    }).catch(() => undefined);
  }, []);
  const profileName: string = profile?.name || 'Alex Carter';
  const initials = profileName.split(/\s+/).map((w: string) => w[0]).slice(0, 2).join('').toUpperCase() || 'AC';
  const bloodGroup: string = profile?.bloodGroup || 'O-Positive';
  const age = profile?.dob ? Math.max(0, Math.floor((Date.now() - new Date(profile.dob).getTime()) / 31557600000)) : 34;
  const [allergies, setAllergies] = useState<{ name: string; severity: string; tone: 'red'|'amber'|'sky' }[]>([
    { name: 'Penicillin', severity: 'Severe', tone: 'red' },
    { name: 'Peanuts', severity: 'Moderate', tone: 'amber' },
    { name: 'Sulfa Drugs', severity: 'Mild', tone: 'sky' },
  ]);
  const [history, setHistory] = useState<{ name: string; detail: string }[]>([
    { name: 'Rheumatoid Arthritis', detail: 'Diagnosed 2019' },
    { name: 'Knee Osteoarthritis', detail: 'Grade 3 • Active' },
    { name: 'Knee Arthroscopy', detail: 'Surgical • 2021' },
  ]);
  const [historyPopup, setHistoryPopup] = useState(false);
  const [newCondition, setNewCondition] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const addCondition = () => {
    const name = newCondition.trim();
    if (!name) { toast.show('Enter a condition name'); return; }
    if (history.some(h => h.name.toLowerCase() === name.toLowerCase())) { toast.show('Condition already listed'); return; }
    setHistory([...history, { name, detail: newDetail.trim() || 'Active' }]);
    setNewCondition(''); setNewDetail('');
    toast.show(`${name} added to Medical History`);
  };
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
  const row = (icon: string, title: string, sub: string, onPress: () => void, highlight?: GuideHighlightId) => (
    <GuideHighlight active={!!highlight && guideHighlight === highlight} ringRadius={14}>
      <Pressable style={s.between} onPress={onPress}>
        <View style={s.row}><View style={st.icon}><Ionicons name={icon} size={20} color={colors.primary} /></View>
          <View><Text style={[s.body, { fontWeight: '700' }]}>{tr(title)}</Text><Text style={s.small}>{tr(sub)}</Text></View></View>
        <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
    </GuideHighlight>);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="My Profile" />
    <Toast msg={toast.msg} />
    <Card>
      <View style={s.between}>
        <View style={s.row}>
          <Avatar initials={initials} size={64} />
          <View>
            <Text style={{ fontSize: 20, fontWeight: '800', color: colors.text }}>{profileName}</Text>
            <Text style={s.muted}>Patient ID: PAT-9041</Text>
          </View>
        </View>
        <Pressable onPress={() => navigate('login')} accessibilityLabel="Sign Out" style={st.signOut}>
          <Ionicons name="log-out-outline" size={16} color={colors.red} /><Text style={{ color: colors.red, fontWeight: '700' }}>{tr('Sign Out')}</Text>
        </Pressable>
      </View>
      <View style={s.row}><Pill label={`Blood Type: ${bloodGroup}`} tone="red" /><Pill label={`Age: ${age}`} /></View>
    </Card>
    <View style={s.row}>{VITALS.map(v => <Card key={tr(v.label)} style={{ flex: 1, alignItems: 'center' }}>
      <Ionicons name={v.icon} size={20} color={colors.teal} /><Text style={[s.body, { fontWeight: '800' }]}>{v.value}</Text><Text style={s.small}>{tr(v.label)}</Text></Card>)}</View>
    <Card>
      <Text style={s.small}>{tr('Primary Medical Insurance')}</Text>
      <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>Blue Shield Premium</Text>
      <View style={s.between}><View><Text style={s.small}>{tr('POLICY NUMBER')}</Text><Text style={[s.body, { fontWeight: '700' }]}>#BSP-9841-28</Text></View>
        <View><Text style={s.small}>{tr('CO-PAY STATUS')}</Text><Pill label="100% Covered" tone="green" /></View></View>
    </Card>
    {profile?.emergencyName ? (
      <Card>
        <View style={s.row}>
          <View style={st.icon}><Ionicons name="call" size={20} color={colors.red} /></View>
          <View>
            <Text style={[s.body, { fontWeight: '700' }]}>{tr('Emergency Contact')}</Text>
            <Text style={s.small}>{profile.emergencyName}{profile.emergencyPhone ? ` • ${profile.emergencyPhone}` : ''}</Text>
          </View>
        </View>
      </Card>
    ) : null}
    <Text style={s.h2}>{tr('Clinical Records')}</Text>
    <Card>
      {row('flask', 'Lab Test Results', 'Rheumatology Panel (CRP/ESR) • Completed Oct 10', () => toast.show('Lab results open in your clinical inbox.'))}
      <View style={st.divider} />
      {row('shield-checkmark', 'Vaccination Record', '3 Registered Doses • Verified', () => toast.show('Vaccination record verified — 3 doses on record.'))}
    </Card>
    <Text style={s.h2}>{tr('Allergies & Medical History')}</Text>
    <Card>
      {row('alert-circle', 'Active Allergies', 'Tap to view and manage', () => setAllergyPopup(true), 'allergies')}
      <View style={st.divider} />
      {row('pulse', 'Medical History', 'Tap to view and manage', () => setHistoryPopup(true), 'history')}
    </Card>
    <Text style={s.h2}>{tr('Account Settings')}</Text>
    <Card>
      {row('settings', 'Settings & Preferences', 'Notifications, biometrics, language, HIPAA settings', () => navigate('settings'))}
      <View style={st.divider} />
      {row('chatbubble-ellipses', 'Raise Query with Staff', 'Message the clinic support team', () => navigate('query'))}
    </Card>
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
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{tr('Active Allergies')}</Text>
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
          {allergies.length === 0 ? <Text style={s.small}>{tr('No active allergies')}</Text> : null}
          <View style={s.row}>
            {(['Mild','Moderate','Severe'] as const).map(sev => (
              <Pressable key={sev} onPress={() => setNewSeverity(sev)}
                style={[st.sevBtn, newSeverity === sev && st.sevBtnOn]}>
                <Text style={[st.sevText, newSeverity === sev && { color: '#fff' }]}>{sev}</Text>
              </Pressable>
            ))}
          </View>
          <View style={s.row}>
            <TextInput value={newAllergy} onChangeText={setNewAllergy} placeholder={tr('Add allergy (e.g. Dust)')}
              placeholderTextColor={colors.faint} style={[s.input, { flex: 1 }]} returnKeyType="done" onSubmitEditing={addAllergy} />
            <Pressable onPress={addAllergy} style={st.addBtn}><Text style={st.addText}>{tr('Add')}</Text></Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
    <Modal visible={historyPopup} transparent animationType="fade" onRequestClose={() => setHistoryPopup(false)}>
      <Pressable style={st.overlay} onPress={() => setHistoryPopup(false)}>
        <Pressable style={st.popup} onPress={() => undefined}>
          <Pressable onPress={() => setHistoryPopup(false)} accessibilityLabel="Close" style={st.closeBtn}>
            <Ionicons name="close" size={18} color={colors.text} />
          </Pressable>
          <View style={s.row}>
            <Ionicons name="pulse" size={18} color={colors.teal} />
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{tr('Medical History')}</Text>
          </View>
          {history.map(h => (
            <View key={h.name} style={s.between}>
              <View style={{ flex: 1 }}><Text style={s.body}>{h.name}</Text><Text style={s.small}>{h.detail}</Text></View>
              <Pressable accessibilityLabel={`Remove ${h.name}`} style={st.removeBtn}
                onPress={() => { setHistory(history.filter(x => x.name !== h.name)); toast.show(`${h.name} removed`); }}>
                <Ionicons name="close" size={13} color={colors.muted} />
              </Pressable>
            </View>
          ))}
          {history.length === 0 ? <Text style={s.small}>{tr('No medical history recorded')}</Text> : null}
          <View style={s.row}>
            <TextInput value={newCondition} onChangeText={setNewCondition} placeholder={tr('Add condition')}
              placeholderTextColor={colors.faint} style={[s.input, { flex: 1 }]} returnKeyType="done" onSubmitEditing={addCondition} />
            <TextInput value={newDetail} onChangeText={setNewDetail} placeholder={tr('Detail (e.g. 2024)')}
              placeholderTextColor={colors.faint} style={[s.input, { width: 110 }]} returnKeyType="done" onSubmitEditing={addCondition} />
            <Pressable onPress={addCondition} style={st.addBtn}><Text style={st.addText}>{tr('Add')}</Text></Pressable>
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
