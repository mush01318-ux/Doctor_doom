import React, { useEffect, useRef, useState } from 'react';
import {
  Image, KeyboardAvoidingView, Platform, Pressable, ScrollView,
  StyleSheet, Text, TextInput, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';

interface Props {
  onBack: () => void;
  onLoginSuccess: () => void;
}

// Converted from frontend/6.html (Patient Mobile Login)
export default function PatientLogin({ onBack, onLoginSuccess }: Props) {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState<string[]>(['4', '8', '2', '']);
  const [seconds, setSeconds] = useState(45);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const otpRefs = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (seconds <= 0) return;
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [seconds]);

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    setError('');
    if (digit && index < 3) otpRefs.current[index + 1]?.focus();
  };

  const onOtpKey = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const verify = () => {
    if (otp.join('').length < 4) {
      setError('Enter the complete 4-digit verification code.');
      return;
    }
    onLoginSuccess();
  };

  const resend = () => {
    if (seconds > 0) return;
    setSeconds(45);
    setOtp(['', '', '', '']);
    setNotice('A new verification code was sent to your mobile number.');
    otpRefs.current[0]?.focus();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>09:41</Text>
          <View style={styles.statusIcons}>
            <Ionicons name="cellular" size={16} color={colors.muted} />
            <Ionicons name="wifi" size={16} color={colors.muted} />
            <Ionicons name="battery-full" size={18} color={colors.muted} />
          </View>
        </View>

        <View style={styles.header}>
          <Pressable style={styles.backBtn} onPress={onBack} accessibilityRole="button" accessibilityLabel="Back">
            <Ionicons name="arrow-back" size={22} color={colors.text} />
          </Pressable>
          <View style={styles.brandRow}>
            <View style={styles.brandBadge}>
              <Ionicons name="pulse" size={18} color="#fff" />
            </View>
            <Text style={styles.brandText}>CareFlow Mobile</Text>
          </View>
          <View style={styles.backSpacer} />
        </View>

        <Image
          source={{
            uri: 'https://uxmagic.blob.core.windows.net/public/agent-images/login-security-icon-1797293118162-ih3zvsz55g.png',
          }}
          style={styles.shield}
          resizeMode="contain"
        />

        <Text style={styles.title}>Patient Secure Login</Text>
        <Text style={styles.subtitle}>
          Enter your registered mobile number to receive a secure one-time
          verification code.
        </Text>

        <Text style={styles.label}>MOBILE NUMBER</Text>
        <View style={styles.phoneRow}>
          <Pressable
            style={styles.countryBox}
            onPress={() => setNotice('Country code +1 selected.')}
            accessibilityRole="button"
          >
            <Text style={styles.countryText}>+1</Text>
            <Ionicons name="chevron-down" size={16} color={colors.muted} />
          </Pressable>
          <View style={styles.phoneBox}>
            <Ionicons name="phone-portrait-outline" size={20} color={colors.muted} />
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={(v) => { setPhone(v); setError(''); }}
              placeholder="555-019-2834"
              placeholderTextColor={colors.faint}
              keyboardType="phone-pad"
              autoComplete="tel"
            />
          </View>
        </View>

        <View style={styles.otpCard}>
          <View style={styles.otpHeader}>
            <Text style={styles.otpLabel}>VERIFICATION CODE</Text>
            <Pressable onPress={resend} accessibilityRole="button" disabled={seconds > 0}>
              <Text style={styles.resend}>
                <Ionicons name="time-outline" size={14} color={colors.text} />{' '}
                {seconds > 0 ? `Resend in 0:${String(seconds).padStart(2, '0')}` : 'Resend code'}
              </Text>
            </Pressable>
          </View>
          <View style={styles.otpRow}>
            {otp.map((digit, i) => (
              <TextInput
                key={i}
                ref={(r) => { otpRefs.current[i] = r; }}
                style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
                value={digit}
                onChangeText={(v) => setDigit(i, v)}
                onKeyPress={(e) => onOtpKey(i, e.nativeEvent.key)}
                placeholder="-"
                placeholderTextColor={colors.faint}
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
              />
            ))}
          </View>
          <Text style={styles.otpHint}>We sent a 4-digit security code to your mobile number.</Text>
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}
        {!!notice && <Text style={styles.notice}>{notice}</Text>}

        <Pressable style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]} onPress={verify} accessibilityRole="button">
          <Text style={styles.ctaText}>Verify &amp; Proceed</Text>
          <Ionicons name="checkmark-circle-outline" size={20} color={colors.text} />
        </Pressable>

        <Pressable
          style={styles.bioBtn}
          onPress={() => setNotice('Biometric sign-in will be enabled once the backend is connected. Use the verification code for now.')}
          accessibilityRole="button"
        >
          <Ionicons name="shield-checkmark-outline" size={20} color={colors.teal} />
          <Text style={styles.bioText}>Use Face ID / Biometrics</Text>
        </Pressable>

        <View style={styles.complianceRow}>
          <Ionicons name="lock-closed-outline" size={14} color={colors.muted} />
          <Text style={styles.compliance}>HIPAA Compliant</Text>
          <View style={styles.dot} />
          <Ionicons name="key-outline" size={14} color={colors.muted} />
          <Text style={styles.compliance}>256-bit Encryption</Text>
        </View>
        <Text style={styles.terms}>
          By continuing, you agree to CareFlow&apos;s{' '}
          <Text style={styles.link} onPress={() => setNotice('Terms of Service will open here.')}>Terms of Service</Text>
          {' '}&amp;{' '}
          <Text style={styles.link} onPress={() => setNotice('Privacy Policy will open here.')}>Privacy Policy</Text>.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 32 },
  statusBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusTime: { fontSize: 15, fontWeight: '600', color: colors.muted },
  statusIcons: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 18, paddingBottom: 18, borderBottomWidth: 1, borderBottomColor: colors.border },
  backBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  backSpacer: { width: 48 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandBadge: { width: 34, height: 34, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  brandText: { fontSize: 18, fontWeight: '800', color: colors.text },
  shield: { width: 92, height: 92, alignSelf: 'center', marginTop: 34 },
  title: { fontSize: 27, fontWeight: '800', color: colors.text, textAlign: 'center', marginTop: 22 },
  subtitle: { fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: 'center', marginTop: 12, paddingHorizontal: 8 },
  label: { fontSize: 13, fontWeight: '700', letterSpacing: 0.6, color: colors.muted, marginTop: 36, marginBottom: 10 },
  phoneRow: { flexDirection: 'row', gap: 12 },
  countryBox: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 16, paddingVertical: 16 },
  countryText: { fontSize: 16, fontWeight: '600', color: colors.text },
  phoneBox: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 16 },
  phoneInput: { flex: 1, fontSize: 16, color: colors.text, paddingVertical: 16 },
  otpCard: { backgroundColor: '#f0f9ff', borderWidth: 1, borderColor: colors.primaryLight, borderRadius: radius.lg, padding: 18, marginTop: 22 },
  otpHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  otpLabel: { fontSize: 13, fontWeight: '700', letterSpacing: 0.6, color: colors.muted },
  resend: { fontSize: 14, fontWeight: '600', color: colors.text },
  otpRow: { flexDirection: 'row', gap: 12 },
  otpBox: { flex: 1, height: 64, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, fontSize: 22, fontWeight: '700', color: colors.text, ...shadow },
  otpBoxFilled: { borderColor: colors.primary, borderWidth: 2 },
  otpHint: { fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 14 },
  error: { color: colors.red, fontSize: 14, textAlign: 'center', marginTop: 16 },
  notice: { color: colors.teal, fontSize: 14, textAlign: 'center', marginTop: 16 },
  cta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: 18, marginTop: 34, ...shadow },
  ctaPressed: { backgroundColor: colors.primaryDark },
  ctaText: { fontSize: 17, fontWeight: '700', color: colors.text },
  bioBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingVertical: 17, marginTop: 14 },
  bioText: { fontSize: 16, fontWeight: '600', color: colors.text },
  complianceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 30 },
  compliance: { fontSize: 13, color: colors.muted },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.border, marginHorizontal: 8 },
  terms: { fontSize: 13, lineHeight: 19, color: colors.muted, textAlign: 'center', marginTop: 14, paddingHorizontal: 16 },
  link: { textDecorationLine: 'underline', color: colors.muted },
});
