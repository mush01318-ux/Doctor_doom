import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { setLang, tr, useLang } from '../i18n';

export default function PatientSettings({ navigate, onReplayGuide }: {
  navigate: Navigate;
  /** Starts the coach-mark guide; falls back to the onboarding wizard. */
  onReplayGuide?: () => void;
}) {
  useLang();
  const toast = useToast();
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  // Face ID / Fingerprint unlock gate, default ON. Off = app opens with the
  // existing session without a biometric gate; the refresh token still lives
  // in Keychain/Keystore and OTP remains first-login / step-up only.
  // Persistence: in-memory for now — when secure storage is wired, the
  // Keychain/Keystore gate reads this flag before prompting biometrics.
  const [biometric, setBiometric] = useState(true);
  const lang = useLang(); const language = lang === 'HI' ? 'हिन्दी' : 'English';
  const toggle = (label: string, value: boolean, set: (v: boolean) => void, sub: string) => (
    <View style={s.between}><View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>{tr(label)}</Text><Text style={s.small}>{tr(sub)}</Text></View>
      <Switch value={value} onValueChange={v => { set(v); toast.show(`${label} ${v ? 'on' : 'off'}.`); }}
        trackColor={{ true: colors.teal, false: colors.border }} thumbColor="#fff" /></View>);
  const link = (title: string, sub: string, msg: string) => (
    <Pressable style={s.between} onPress={() => toast.show(msg)}>
      <View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>{tr(title)}</Text><Text style={s.small}>{tr(sub)}</Text></View>
      <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Pressable onPress={() => navigate('profile')} style={s.row}><Ionicons name="arrow-back" size={18} color={colors.primary} /><Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('Profile')}</Text></Pressable>
    <Header title="Settings & Preferences" sub="Manage your notifications, security, and data preferences" />
    <Toast msg={toast.msg} />
    <Text style={s.h2}>{tr('App Preferences')}</Text>
    <Card>
      {toggle('Push Notifications', push, setPush, 'Reminders for appointments & orders')}
      <View style={st.divider} />
      {toggle('Email Summaries', email, setEmail, 'Weekly health reports & clinic newsletters')}
      <View style={st.divider} />
      {toggle('Face ID / Fingerprint', biometric, setBiometric, biometric ? 'Use biometrics to unlock the app' : 'Off: opens with existing session, no biometric gate')}
      <View style={st.divider} />
      <Pressable style={s.between} onPress={() => { const next = lang === 'EN' ? 'HI' : 'EN'; setLang(next); toast.show(next === 'HI' ? 'भाषा: हिन्दी' : 'Language: English'); }}>
        <View><Text style={[s.body, { fontWeight: '700' }]}>{tr('App Language')}</Text><Text style={s.small}>{tr('Change default medical terminology')}</Text></View>
        <View style={s.row}><Text style={{ color: colors.primary, fontWeight: '700' }}>{language}</Text><Ionicons name="chevron-forward" size={18} color={colors.faint} /></View></Pressable>
    </Card>
    <Text style={s.h2}>{tr('Security & Privacy')}</Text>
    <Card>
      {link('Data Sharing & HIPAA', 'Manage clinician access to your PHI', 'Clinician access controls open with the backend.')}
      <View style={st.divider} />
      {link('Change Password', 'Update your clinical account credentials', 'Password reset link sent to your email (demo).')}
    </Card>
    <Text style={s.h2}>{tr('Help & Support')}</Text>
    <Card>
      <Pressable style={s.between} onPress={() => navigate('query')}>
        <View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>{tr('Raise Query with Staff')}</Text><Text style={s.small}>{tr('Get help with bookings or prescriptions')}</Text></View>
        <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
      <View style={st.divider} />
      {link('Terms & Privacy Policy', 'Read CareFlow compliance & usage terms', 'Terms & Privacy Policy — CareFlow compliance document.')}
    </Card>
    <Card>
      <Pressable style={s.between} onPress={() => onReplayGuide ? onReplayGuide() : navigate('onboarding')}>
        <View style={{ flex: 1 }}><Text style={[s.body, { fontWeight: '700' }]}>{tr('Replay Guide')}</Text><Text style={s.small}>{tr('Replay the guided tour of the app')}</Text></View>
        <Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
    </Card>
    <Card style={{ backgroundColor: colors.primaryLight }}>
      <Text style={[s.body, { fontWeight: '800' }]}>🔒 Secure HIPAA Environment</Text>
      <Text style={s.muted}>Your personal health information (PHI) is encrypted and guarded under strict HIPAA guidelines. CareFlow never shares your clinical history.</Text>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({ divider: { height: 1, backgroundColor: colors.border } });
