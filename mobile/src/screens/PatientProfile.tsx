import React, { useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme';
import { Card, Pill, Toast, s, useToast } from '../components/common';
import DigiLockerImport from '../components/DigiLockerImport';
import AppUpdateDev from '../components/AppUpdateDev';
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
          setAllergies(saved.allergies.map((name: string) => ({ name, severity: 'Mild', tone: 'sky' as const, status: 'pending-document' as const, audit: 'Added by you at onboarding' })));
        if (Array.isArray(saved.medicalHistory) && saved.medicalHistory.length)
          setHistory(saved.medicalHistory.map((name: string) => ({ name, detail: 'Active', status: 'pending-document' as const, audit: 'Added by you at onboarding' })));
      } catch { /* ignore malformed local profile */ }
    }).catch(() => undefined);
  }, []);
  const profileName: string = profile?.name || 'Alex Carter';
  const initials = profileName.split(/\s+/).map((w: string) => w[0]).slice(0, 2).join('').toUpperCase() || 'AC';
  const bloodGroup: string = profile?.bloodGroup || 'O-Positive';
  const age = profile?.dob ? Math.max(0, Math.floor((Date.now() - new Date(profile.dob).getTime()) / 31557600000)) : 34;
  type ClinicalEntry = { name: string; severity?: string; tone?: 'red'|'amber'|'sky'; detail?: string;
    status: 'verified' | 'pending-document' | 'document-submitted' | 'removal-pending'; docName?: string; audit: string };
  const [allergies, setAllergies] = useState<ClinicalEntry[]>([
    { name: 'Penicillin', severity: 'Severe', tone: 'red', status: 'verified', docName: 'Allergy report 2023.pdf', audit: 'Verified by clinic staff' },
    { name: 'Peanuts', severity: 'Moderate', tone: 'amber', status: 'verified', docName: 'Prescription record.pdf', audit: 'Verified by clinic staff' },
    { name: 'Sulfa Drugs', severity: 'Mild', tone: 'sky', status: 'pending-document', audit: 'Added by you — document pending' },
  ]);
  const [history, setHistory] = useState<ClinicalEntry[]>([
    { name: 'Rheumatoid Arthritis', detail: 'Diagnosed 2019', status: 'verified', docName: 'Rheumatology report.pdf', audit: 'Verified by clinic staff' },
    { name: 'Knee Osteoarthritis', detail: 'Grade 3 \u2022 Active', status: 'verified', docName: 'Knee X-Ray report.pdf', audit: 'Verified by clinic staff' },
    { name: 'Knee Arthroscopy', detail: 'Surgical \u2022 2021', status: 'pending-document', audit: 'Added by you — document pending' },
  ]);
  const [manage, setManage] = useState<'allergies' | 'history' | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const [removeReason, setRemoveReason] = useState('');
  const [removeDoc, setRemoveDoc] = useState('');
  const [historyPopup, setHistoryPopup] = useState(false);
  const [newCondition, setNewCondition] = useState('');
  const [newDetail, setNewDetail] = useState('');
  const [conditionDoc, setConditionDoc] = useState('');
  const addCondition = () => {
    const name = newCondition.trim();
    if (!name) { toast.show('Enter a condition name'); return; }
    if (history.some(h => h.name.toLowerCase() === name.toLowerCase())) { toast.show('Condition already listed'); return; }
    setHistory([...history, { name, detail: newDetail.trim() || 'Active',
      status: conditionDoc.trim() ? 'document-submitted' : 'pending-document', docName: conditionDoc.trim() || undefined,
      audit: `Added by you ${new Date().toLocaleDateString('en-IN')}` }]);
    setNewCondition(''); setNewDetail(''); setConditionDoc('');
    toast.show(conditionDoc.trim() ? `${name} added — document sent for verification` : `${name} added — pending validating document`);
  };
  const [allergyPopup, setAllergyPopup] = useState(false);
  const [newAllergy, setNewAllergy] = useState('');
  const [newSeverity, setNewSeverity] = useState<'Mild'|'Moderate'|'Severe'>('Mild');
  const [allergyDoc, setAllergyDoc] = useState('');
  const addAllergy = () => {
    const name = newAllergy.trim();
    if (!name) { toast.show('Enter an allergy name'); return; }
    if (allergies.some(a => a.name.toLowerCase() === name.toLowerCase())) { toast.show('Allergy already listed'); return; }
    const tone = newSeverity === 'Severe' ? 'red' : newSeverity === 'Moderate' ? 'amber' : 'sky';
    setAllergies([...allergies, { name, severity: newSeverity, tone,
      status: allergyDoc.trim() ? 'document-submitted' : 'pending-document', docName: allergyDoc.trim() || undefined,
      audit: `Added by you ${new Date().toLocaleDateString('en-IN')}` }]);
    setNewAllergy(''); setAllergyDoc('');
    toast.show(allergyDoc.trim() ? `${name} added — document sent for verification` : `${name} added — pending validating document`);
  };
  const requestRemoval = (kind: 'allergies' | 'history', name: string) => {
    if (!removeReason.trim()) { toast.show('Give a reason for removal'); return; }
    if (!removeDoc.trim()) { toast.show('Attach a validating document (report) to request removal'); return; }
    const stamp = `Removal requested by you ${new Date().toLocaleDateString('en-IN')} — ${removeReason.trim()}`;
    const apply = (list: ClinicalEntry[]) => list.map(e => e.name === name
      ? { ...e, status: 'removal-pending' as const, docName: removeDoc.trim(), audit: stamp } : e);
    if (kind === 'allergies') setAllergies(apply(allergies)); else setHistory(apply(history));
    setRemoving(null); setRemoveReason(''); setRemoveDoc('');
    toast.show('Removal request sent — entry stays visible until staff verify the document');
  };
  const statusLabel = (e: ClinicalEntry) => tr(e.status === 'verified' ? 'Verified'
    : e.status === 'document-submitted' ? 'Document submitted — pending verification'
    : e.status === 'removal-pending' ? 'Removal pending staff verification' : 'Pending validating document');
  const row = (icon: string, title: string, sub: string, onPress: () => void, highlight?: GuideHighlightId) => (
    <GuideHighlight active={!!highlight && guideHighlight === highlight} ringRadius={14}>
      <Pressable style={s.between} onPress={onPress}>
        <View style={s.row}><View style={st.icon}><Ionicons name={icon} size={20} color={colors.primary} /></View>
          <View><Text style={[s.body, { fontWeight: '700' }]}>{tr(title)}</Text><Text style={s.small}>{tr(sub)}</Text></View></View>
        <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
    </GuideHighlight>);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <View style={st.profileHeader}>
      <View style={s.between}>
        <Text style={{ fontSize: 18, fontWeight: '800', color: '#fff' }}>{tr('My Profile')}</Text>
        <Pressable onPress={() => navigate('login')} accessibilityLabel="Sign Out" style={st.signOut}>
          <Ionicons name="log-out-outline" size={16} color="#134e4a" /><Text style={{ color: '#134e4a', fontWeight: '700' }}>{tr('Sign Out')}</Text>
        </Pressable>
      </View>
      <View style={[s.row, { marginTop: 16 }]}>
        <View style={st.profileAvatar}><Text style={{ fontSize: 22, fontWeight: '800', color: '#fff' }}>{initials}</Text>
          <View style={st.profileDot} /></View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 20, fontWeight: '800', color: '#fff' }}>{profileName}</Text>
          <Text style={{ color: '#ccfbf1', fontSize: 13 }}>Patient ID: PAT-9041</Text>
          <View style={[s.row, { marginTop: 6, gap: 6 }]}>
            <View style={st.profileChip}><Text style={st.profileChipText}>Blood Type: {bloodGroup}</Text></View>
            <View style={st.profileChip}><Text style={st.profileChipText}>Age: {age}</Text></View>
          </View>
        </View>
      </View>
    </View>
    <Toast msg={toast.msg} />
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
      {row('flask', 'Reports & Lab Test Results', 'Rheumatology Panel (CRP/ESR) • Completed Oct 10', () => navigate('reports'))}
      {row('scan', 'X-Ray & Scan Reports', 'Knee X-Ray • Completed Oct 10', () => navigate('scans'))}
      <View style={st.divider} />
      {row('shield-checkmark', 'Vaccination Record', '3 Registered Doses • Verified', () => navigate('vaccination'))}
    </Card>
    <Text style={s.h2}>{tr('Allergies & Medical History')}</Text>
    <Card>
      {row('alert-circle', 'Active Allergies', 'Tap to view and manage', () => navigate('allergies'), 'allergies')}
      <View style={st.divider} />
      {row('pulse', 'Medical History', 'Tap to view and manage', () => navigate('history'), 'history')}
    </Card>
    <Text style={s.h2}>{tr('Account Settings')}</Text>
    <Card>
      {row('settings', 'Settings & Preferences', 'Notifications, biometrics, language, DPDP settings', () => navigate('settings'))}
      <View style={st.divider} />
      {row('chatbubble-ellipses', 'Raise Query with Staff', 'Message the clinic support team', () => navigate('query'))}
    </Card>
    <Card style={{ backgroundColor: colors.primaryLight }}>
      <Text style={[s.body, { fontWeight: '800' }]}>🔒 Secure DPDP Environment</Text>
      <Text style={s.muted}>Your personal health information (PHI) is encrypted and guarded under India's DPDP Act. CareFlow never shares your clinical history.</Text>
    </Card>

    <Modal visible={allergyPopup || historyPopup} transparent animationType="slide"
      onRequestClose={() => { setAllergyPopup(false); setHistoryPopup(false); setManage(null); setRemoving(null); }}>
      <View style={st.overlay}>
        <View style={st.sheet}>
          <View style={s.between}>
            <View style={{ flex: 1 }}>
              <Text style={[s.body, { fontWeight: '800', fontSize: 17 }]}>{tr(allergyPopup ? 'Active Allergies' : 'Medical History')}</Text>
              <Text style={s.small}>{tr('Entries are never removed instantly. Changes need a validating document and staff verification.')}</Text>
            </View>
            <Pressable style={st.manageBtn} onPress={() => { const k = allergyPopup ? 'allergies' : 'history'; setManage(manage === k ? null : k); setRemoving(null); }}>
              <Text style={{ fontWeight: '700', fontSize: 13 }}>{tr(manage ? 'Done' : 'Manage')}</Text>
            </Pressable>
            <Pressable accessibilityLabel="Close" style={st.closeBtn}
              onPress={() => { setAllergyPopup(false); setHistoryPopup(false); setManage(null); setRemoving(null); }}>
              <Ionicons name="close" size={18} color={colors.text} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={{ gap: 12, paddingVertical: 8 }}>
            {(allergyPopup ? allergies : history).map(e => {
              const kind = allergyPopup ? 'allergies' as const : 'history' as const;
              return (
              <View key={e.name} style={st.entry}>
                <View style={s.between}>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.body, { fontWeight: '700' }]}>{e.name}{e.severity ? ` (${e.severity})` : ''}</Text>
                    {e.detail ? <Text style={s.small}>{e.detail}</Text> : null}
                    <Text style={[s.small, { fontWeight: '700' }]}>{statusLabel(e)}{e.docName ? ` \u2022 ${e.docName}` : ''}</Text>
                    <Text style={s.small}>{e.audit}</Text>
                  </View>
                  {manage === kind && e.status !== 'removal-pending' ? (
                    <Pressable style={st.removeReqBtn} onPress={() => { setRemoving(removing === e.name ? null : e.name); setRemoveReason(''); setRemoveDoc(''); }}>
                      <Text style={{ color: colors.red, fontWeight: '700', fontSize: 12 }}>{tr('Request removal')}</Text>
                    </Pressable>) : null}
                </View>
                {manage === kind && removing === e.name ? (
                  <View style={{ gap: 8, marginTop: 10 }}>
                    <Text style={{ color: colors.red, fontWeight: '800', fontSize: 13 }}>Remove {e.name} from your record?</Text>
                    <Text style={s.small}>This stays visible to your care team until staff verify your document. It is not deleted now.</Text>
                    <TextInput value={removeReason} onChangeText={setRemoveReason} placeholder={tr('Reason (e.g. retested, no longer allergic)')}
                      placeholderTextColor={colors.faint} style={s.input} />
                    <TextInput value={removeDoc} onChangeText={setRemoveDoc} placeholder={tr('Attach validating document (report, prescription)')}
                      placeholderTextColor={colors.faint} style={s.input} />
                    <View style={s.row}>
                      <Pressable style={[st.addBtn, { backgroundColor: colors.red }]} onPress={() => requestRemoval(kind, e.name)}>
                        <Text style={st.addText}>{tr('Submit removal request')}</Text></Pressable>
                      <Pressable style={st.manageBtn} onPress={() => setRemoving(null)}><Text style={{ fontWeight: '700' }}>{tr('Cancel')}</Text></Pressable>
                    </View>
                  </View>) : null}
              </View>); })}
            {manage ? (
              <View style={st.entry}>
                <Text style={[s.body, { fontWeight: '800' }]}>{tr('Add entry')}</Text>
                {allergyPopup ? (<>
                  <View style={s.row}>{(['Mild','Moderate','Severe'] as const).map(sev => (
                    <Pressable key={sev} onPress={() => setNewSeverity(sev)} style={[st.sevBtn, newSeverity === sev && st.sevBtnOn]}>
                      <Text style={[st.sevText, newSeverity === sev && { color: '#fff' }]}>{sev}</Text></Pressable>))}
                  </View>
                  <TextInput value={newAllergy} onChangeText={setNewAllergy} placeholder={tr('Add allergy (e.g. Dust)')}
                    placeholderTextColor={colors.faint} style={s.input} />
                  <TextInput value={allergyDoc} onChangeText={setAllergyDoc} placeholder={tr('Attach validating document (optional, report / prescription)')}
                    placeholderTextColor={colors.faint} style={s.input} />
                  <Pressable style={st.addBtn} onPress={addAllergy}><Text style={st.addText}>{tr('Add entry')}</Text></Pressable>
                </>) : (<>
                  <TextInput value={newCondition} onChangeText={setNewCondition} placeholder={tr('Add condition')}
                    placeholderTextColor={colors.faint} style={s.input} />
                  <TextInput value={newDetail} onChangeText={setNewDetail} placeholder={tr('Detail (e.g. 2024)')}
                    placeholderTextColor={colors.faint} style={s.input} />
                  <TextInput value={conditionDoc} onChangeText={setConditionDoc} placeholder={tr('Attach validating document (optional, report / prescription)')}
                    placeholderTextColor={colors.faint} style={s.input} />
                  <Pressable style={st.addBtn} onPress={addCondition}><Text style={st.addText}>{tr('Add entry')}</Text></Pressable>
                </>)}
                <Text style={s.small}>{tr('Without a document the entry shows as pending validating document.')}</Text>
              </View>) : null}
          </ScrollView>
        </View>
      </View>
    </Modal>
      <AppUpdateDev toast={(m) => toast.show(m)} />
      <DigiLockerImport onImport={(n)=>toast.show(n+' — Verified, source DigiLocker')} />
  </ScrollView>;
}
const st = StyleSheet.create({
  signOut: { flexDirection: 'row', gap: 5, alignItems: 'center', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9, backgroundColor: '#fff' },
  profileHeader: { backgroundColor: '#0f766e', marginHorizontal: -20, marginTop: -20, paddingHorizontal: 20, paddingTop: 20, paddingBottom: 26, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  profileAvatar: { width: 64, height: 64, borderRadius: 32, borderWidth: 3, borderColor: 'rgba(255,255,255,0.85)', backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  profileDot: { position: 'absolute', bottom: 0, right: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: '#6ee7b7', borderWidth: 2, borderColor: '#0f766e' },
  profileChip: { backgroundColor: 'rgba(255,255,255,0.22)', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  profileChipText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  icon: { width: 42, height: 42, borderRadius: 12, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  divider: { height: 1, backgroundColor: colors.border },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end', padding: 8 },
  sheet: { height: '92%', width: '100%', maxWidth: 430, alignSelf: 'center', backgroundColor: colors.card, borderRadius: 24, borderWidth: 1, borderColor: colors.border, padding: 20, gap: 12 },
  entry: { borderWidth: 1, borderColor: colors.border, borderRadius: 16, padding: 14, gap: 8 },
  manageBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#fff' },
  removeReqBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  popup: { width: '100%', maxWidth: 380, backgroundColor: colors.card, borderRadius: 16, borderWidth: 1, borderColor: colors.border, padding: 20, gap: 12 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  removeBtn: { width: 24, height: 24, borderRadius: 12, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  sevBtn: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#fff' },
  sevBtnOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  sevText: { fontSize: 12, fontWeight: '700', color: colors.text },
  addBtn: { backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 13 },
  addText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
