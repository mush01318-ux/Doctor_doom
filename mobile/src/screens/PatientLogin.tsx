import React, { useEffect, useRef, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Brand, Btn, Card, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { privacyShieldImage } from '../assets/userImages';

export default function PatientLogin({ navigate }: { navigate: Navigate }) {
  const toast = useToast();
  const [emailMode, setEmailMode] = useState(false);
  const [otpMode, setOtpMode] = useState(false);
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const [seconds, setSeconds] = useState(30);
  const refs = useRef<(TextInput | null)[]>([]);
  useEffect(() => {
    if (!otpMode || seconds <= 0) return;
    const t = setTimeout(() => setSeconds(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [otpMode, seconds]);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const signIn = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter a valid email address to continue.'); return; }
    setError(''); setOtpMode(true); setSeconds(30); setDigits(Array(6).fill(''));
  };
  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1);
    const next = [...digits]; next[i] = d; setDigits(next); setError('');
    if (d && i < 5) refs.current[i + 1]?.focus();
  };
  const verify = () => {
    if (digits.some(d => !d)) { setError('Please enter the complete 6-digit OTP.'); return; }
    navigate('home');
  };
  return <ScrollView style={s.page} contentContainerStyle={[s.content, { paddingBottom: 32 }]}>
    <Pressable onPress={() => navigate('splash')} style={s.row}><Ionicons name="arrow-back" size={18} color={colors.primary} /><Text style={{ color: colors.primary, fontWeight: '700' }}>Back</Text></Pressable>
    <View style={{ alignItems: 'center', gap: 14, marginVertical: 12 }}><Brand />
      <Image source={{ uri: privacyShieldImage }} style={{ width: 150, height: 150 }} resizeMode="contain" accessibilityLabel="Secure lock with clinical cross icon" />
      <Text style={st.title}>Patient Portal Access</Text>
      <Text style={[s.muted, { textAlign: 'center', lineHeight: 20 }]}>Sign in securely to view your clinical records, schedule appointments, and request prescriptions.</Text></View>
    <Toast msg={toast.msg} />
    {otpMode ? <Card>
      <Text style={s.h2}>Verify OTP</Text>
      <Text style={s.muted}>We sent a 6-digit verification code to {email}. Enter it below to sign in securely.</Text>
      <View style={st.otpRow}>{digits.map((d, i) => <TextInput key={i}
        ref={el => { refs.current[i] = el; }} value={d} keyboardType="number-pad" maxLength={1}
        onChangeText={v => setDigit(i, v)}
        onKeyPress={e => { if (e.nativeEvent.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus(); }}
        style={st.otpBox} />)}</View>
      {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
      <Btn label="Verify & Sign In" onPress={verify} />
      {seconds > 0
        ? <Text style={[s.muted, { textAlign: 'center' }]}>Resend code in {seconds}s</Text>
        : <Pressable onPress={() => { setSeconds(30); setDigits(Array(6).fill('')); refs.current[0]?.focus(); }}>
            <Text style={{ color: colors.primary, fontWeight: '700', textAlign: 'center' }}>Resend OTP</Text></Pressable>}
      <Btn label="Back to Login Options" outline onPress={() => { setOtpMode(false); setError(''); }} />
      <Text style={[s.small, { textAlign: 'center' }]}>Demo build — any 6-digit code works. Real OTP delivery connects with the backend.</Text>
    </Card> : emailMode ? <Card>
      <Text style={s.label}>Email address</Text>
      <TextInput style={s.input} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
      {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
      <View style={s.row}><Btn label="Sign In" onPress={signIn} /><Btn label="Cancel" outline onPress={() => setEmailMode(false)} /></View>
    </Card> : <>
      <Btn label="✉  Sign in with Email" onPress={() => setEmailMode(true)} />
      <Btn label="◎  Use Face ID / Biometrics" outline onPress={() => navigate('home')} />
      <Btn label="Continue as Guest / Walk-in" outline onPress={() => navigate('home')} />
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
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  otpBox: { flex: 1, height: 56, textAlign: 'center', fontSize: 20, fontWeight: '800', color: colors.text, backgroundColor: '#fff', borderWidth: 2, borderColor: colors.border, borderRadius: 12 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text }, divider: { height: 1, backgroundColor: colors.border } });
