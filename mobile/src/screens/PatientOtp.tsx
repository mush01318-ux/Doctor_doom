import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, Card, s } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';

// OTP verification step after "Sign in with WhatsApp OTP" (demo: any 6 digits).
// Custom auth: OTP is issued/verified and the session/token pair is minted by
// our own backend — not Supabase Auth.
// 6 boxes, auto-advance, paste fills all boxes, resend after 30s.
export default function PatientOtp({ navigate }: { navigate: Navigate }) {
  useLang();
  const [digits, setDigits] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(30);
  const refs = useRef<(TextInput | null)[]>([]);
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);
  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '');
    if (d.length > 1) { // paste
      const next = Array(6).fill('');
      d.slice(0, 6).split('').forEach((c, k) => { next[k] = c; });
      setDigits(next); setError('');
      refs.current[Math.min(5, d.length)]?.focus();
      return;
    }
    const next = [...digits]; next[i] = d; setDigits(next); setError('');
    if (d && i < 5) refs.current[i + 1]?.focus();
  };
  const verify = async () => {
    if (digits.some(d => !d)) { setError('Please enter the complete 6-digit OTP.'); return; }
    // First OTP login shows the onboarding guide once; returning logins go
    // straight Home. Replay anytime from Settings.
    let onboarded = false;
    try { onboarded = (await AsyncStorage.getItem('careflow_onboarded')) === '1'; } catch { onboarded = false; }
    navigate(onboarded ? 'home' : 'onboarding');
  };
  return <ScrollView style={s.page} contentContainerStyle={[s.content, { paddingBottom: 32 }]}>
    <Pressable onPress={() => navigate('login')} style={s.row}>
      <Ionicons name="arrow-back" size={18} color={colors.primary} />
      <Text style={{ color: colors.primary, fontWeight: '700' }}>{tr('Back')}</Text></Pressable>
    <Card>
      <View style={st.icon}><Ionicons name="shield-checkmark" size={30} color={colors.primary} /></View>
      <Text style={st.title}>{tr('Verify OTP')}</Text>
      <Text style={s.muted}>We sent a 6-digit verification code on WhatsApp to your mobile number. Enter it below to sign in securely.</Text>
      <View style={st.otpRow}>{digits.map((d, i) => <TextInput key={i}
        ref={el => { refs.current[i] = el; }} value={d} keyboardType="number-pad"
        textContentType={i === 0 ? 'oneTimeCode' : 'none'} autoComplete={i === 0 ? 'one-time-code' : 'off'}
        onChangeText={v => setDigit(i, v)}
        onKeyPress={e => { if (e.nativeEvent.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus(); }}
        style={st.otpBox} />)}</View>
      {error ? <Text style={{ color: colors.red, fontSize: 13 }}>{error}</Text> : null}
      <Btn label="Verify & Sign In" onPress={verify} />
      {seconds > 0
        ? <Text style={[s.muted, { textAlign: 'center' }]}>Resend code in {seconds}s</Text>
        : <Pressable onPress={() => { setSeconds(30); setDigits(Array(6).fill('')); refs.current[0]?.focus(); }}>
            <Text style={{ color: colors.primary, fontWeight: '700', textAlign: 'center' }}>{tr('Resend OTP')}</Text></Pressable>}
      <Text style={[s.small, { textAlign: 'center' }]}>Demo build — any 6-digit code works. WhatsApp OTP only, custom auth with our own session/token handling. Real delivery connects with the backend.</Text>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({
  icon: { width: 56, height: 56, borderRadius: 16, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  otpRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  otpBox: { flex: 1, height: 56, textAlign: 'center', fontSize: 20, fontWeight: '800', color: colors.text, backgroundColor: '#fff', borderWidth: 2, borderColor: colors.border, borderRadius: 12 },
});
