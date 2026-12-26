import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme';
import { Card, Pill, Toast, s, useToast } from '../components/common';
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
      } catch { /* ignore malformed local profile */ }
    }).catch(() => undefined);
  }, []);
  const profileName: string = profile?.name || 'Alex Carter';
  const initials = profileName.split(/\s+/).map((w: string) => w[0]).slice(0, 2).join('').toUpperCase() || 'AC';
  const bloodGroup: string = profile?.bloodGroup || 'O-Positive';
  const age = profile?.dob ? Math.max(0, Math.floor((Date.now() - new Date(profile.dob).getTime()) / 31557600000)) : 34;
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

      <AppUpdateDev toast={(m) => toast.show(m)} />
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
