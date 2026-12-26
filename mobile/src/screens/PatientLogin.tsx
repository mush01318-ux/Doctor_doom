import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Brand, Btn, Card, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { privacyShieldImage } from '../assets/userImages';

export default function PatientLogin({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [phoneMode, setPhoneMode] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const signIn = () => {
    // Custom auth: WhatsApp OTP to the patient's mobile number; our own
    // backend issues/verifies the OTP and mints the session/token pair.
    if (!/^[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, '').replace(/^\+91/, ''))) { setError('Enter a valid 10-digit WhatsApp mobile number to continue.'); return; }
    setError(''); navigate('otp');
  };
  return <ScrollView style={s.page} contentContainerStyle={[s.content, { paddingBottom: 32 }]}>
    <Pressable onPress={() => navigate('splash')} style={s.row}><Ionicons name="arrow-back" size={18} color={colors.primary} /><Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('Back')}</Text></Pressable>
    <View style={{ alignItems: 'center', gap: 14, marginVertical: 12 }}><Brand />
      <Image source={{ uri: privacyShieldImage }} style={{ width: 150, height: 150 }} resizeMode="contain" accessibilityLabel="Secure lock with clinical cross icon" />
      <Text style={st.title}>Patient App Access</Text>
      <Text style={[s.muted, { textAlign: 'center', lineHeight: 20 }]}>Sign in with a WhatsApp OTP sent to your mobile number to view your joint & bone records, schedule appointments, and request prescriptions.</Text></View>
    <Toast msg={toast.msg} />
    {phoneMode ? <Card>
      <Text style={s.label}>WhatsApp mobile number</Text>
      <TextInput style={s.input} value={phone} onChangeText={setPhone} placeholder="+91 98765 43210" keyboardType="phone-pad" autoCapitalize="none" />
      {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
      <View style={s.row}><Btn label="Send WhatsApp OTP" onPress={signIn} /><Btn label="Cancel" outline onPress={() => setPhoneMode(false)} /></View>
    </Card> : <>
      <Btn label="💬  Sign in with WhatsApp OTP" onPress={() => setPhoneMode(true)} />
      <Btn label="Continue as Guest / Walk-in  ·  Quick Access" outline onPress={() => navigate('home')} />
    </>}
    <Text style={[s.h2, { marginTop: 10 }]}>Quick Access</Text>
    <Text style={s.muted}>Clinical Workspaces</Text>
    <Card>
      <Pressable style={s.between} onPress={() => toast.show('Web Staff Portal opens in the web app — not in this mobile build.')}><Text style={s.body}>🩺  Web Staff Portal</Text><Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
      <View style={st.divider} />
      <Pressable style={s.between} onPress={() => toast.show('Web Admin Portal opens in the web app — not in this mobile build.')}><Text style={s.body}>📊  Web Admin Portal</Text><Ionicons name="chevron-forward" size={18} color={colors.faint} /></Pressable>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '800', color: colors.text }, divider: { height: 1, backgroundColor: colors.border } });
