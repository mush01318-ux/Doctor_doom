import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius, shadow } from '../theme';
import type { Navigate, ScreenKey } from '../navigation';
import { toggleLang, tr, useLang } from '../i18n';

export function useToast() {
  const [msg, setMsg] = useState('');
  return { msg, show: (m: string) => setMsg(m) };
}
export function Toast({ msg }: { msg: string }) {
  if (!msg) return null;
  return <View style={s.toast}><Ionicons name="checkmark-circle" size={18} color="#fff" /><Text style={s.toastText}>{msg}</Text></View>;
}
export function Brand() {
  return <View style={s.brand}><View style={s.logo}><Ionicons name="pulse" size={22} color="#fff" /></View>
    <Text style={s.brandText}>CareFlow <Text style={{ color: colors.primary }}>Pro</Text></Text></View>;
}
export function LangPill() {
  const lang = useLang();
  return <Pressable onPress={() => toggleLang()} accessibilityLabel="Change language" style={s.lang}>
    <Ionicons name="globe-outline" size={12} color={colors.text} />
    <Text style={s.langText}>{lang}</Text>
    <Ionicons name="chevron-down" size={9} color={colors.text} /></Pressable>;
}
export function Header({ title, sub, right, onBack }: { title: string; sub?: string; right?: React.ReactNode; onBack?: () => void }) {
  useLang();
  return <View style={s.header}>
    {onBack ? <Pressable onPress={onBack} accessibilityLabel="Back" style={s.backBtn}><Ionicons name="chevron-back" size={20} color={colors.text} /></Pressable> : null}
    <View style={{ flex: 1 }}><Text style={s.h1}>{tr(title)}</Text>{sub ? <Text style={s.sub}>{tr(sub)}</Text> : null}</View>{right}</View>;
}
export function Card({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[s.card, style]}>{children}</View>;
}
export function Btn({ label, onPress, outline, danger }: { label: string; onPress: () => void; outline?: boolean; danger?: boolean }) {
  useLang();
  return <Pressable onPress={onPress} style={[s.btn, outline && s.btnOutline, danger && s.btnDanger]}>
    <Text style={[s.btnText, outline && { color: colors.primary }, danger && { color: colors.red }]}>{tr(label)}</Text></Pressable>;
}
export function Pill({ label, tone }: { label: string; tone?: 'green'|'amber'|'red'|'sky' }) {
  useLang();
  const bg = tone === 'green' ? '#dcfce7' : tone === 'amber' ? colors.amberBg : tone === 'red' ? '#fee2e2' : colors.primaryLight;
  const fg = tone === 'green' ? colors.green : tone === 'amber' ? colors.amber : tone === 'red' ? colors.red : colors.primary;
  return <View style={[s.pill, { backgroundColor: bg }]}><Text style={[s.pillText, { color: fg }]}>{tr(label)}</Text></View>;
}
export function Avatar({ initials, size = 48 }: { initials: string; size?: number }) {
  return <View style={[s.avatar, { width: size, height: size, borderRadius: size / 2 }]}><Text style={s.avatarText}>{initials}</Text></View>;
}
export function Progress({ pct, color = colors.teal }: { pct: number; color?: string }) {
  return <View style={s.track}><View style={[s.fill, { width: `${Math.min(100, pct)}%`, backgroundColor: color }]} /></View>;
}
export const CALL_ASSIST_NUMBER = '+919876543210';
export function callAssist(): void {
  Linking.openURL(`tel:${CALL_ASSIST_NUMBER}`).catch(() => undefined);
}
export function CallAssistButton({ compact }: { compact?: boolean }) {
  useLang();
  return <Pressable onPress={callAssist} accessibilityRole="button"
    accessibilityLabel={tr('Call Assist')} style={compact ? s.callAssistCompact : s.callAssist}>
    <Ionicons name="call" size={compact ? 16 : 18} color="#fff" />
    <Text style={s.callAssistText}>{tr('Call Assist')}</Text></Pressable>;
}
const TABS: { key: ScreenKey; label: string; icon: string }[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'appointments', label: 'Appointment', icon: 'calendar' },
  { key: 'digest', label: 'Feed', icon: 'newspaper' },
  { key: 'medicine', label: 'Medicine', icon: 'medkit' },
  { key: 'profile', label: 'Profile', icon: 'person' },
];
export function BottomNav({ active, navigate }: { active: ScreenKey; navigate: Navigate }) {
  useLang();
  return <View style={s.nav}>{TABS.map(t => {
    const on = active === t.key || (t.key === 'digest' && ['articles','article'].includes(active)) || (t.key === 'profile' && ['settings','reports','scans','prescriptions'].includes(active)) || (t.key === 'home' && (active === 'lecture')) || (t.key === 'medicine' && ['orders','order-detail','query'].includes(active));
    return <Pressable key={t.key} onPress={() => navigate(t.key)} accessibilityState={{ selected: on }} style={[s.navItem, on && s.navItemActive]}>
      <Ionicons name={t.icon} size={22} color={on ? colors.primary : colors.faint} />
      <Text style={[s.navLabel, on && { color: colors.primary, fontWeight: '700' }]}>{tr(t.label)}</Text></Pressable>;
  })}</View>;
}
export const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingBottom: 28, gap: 16 },
  h1: { fontSize: 20, fontWeight: '800', color: colors.text },
  h2: { fontSize: 16, fontWeight: '800', color: colors.text },
  sub: { fontSize: 13, color: colors.muted, marginTop: 3 },
  body: { fontSize: 14, color: colors.text },
  muted: { fontSize: 13, color: colors.muted },
  small: { fontSize: 12, color: colors.muted },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 68 },
  lang: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: colors.inputBg, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 5, borderWidth: 1, borderColor: colors.border },
  langText: { fontSize: 10, fontWeight: '700', color: colors.text },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 16, gap: 10, ...shadow },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  btn: { backgroundColor: colors.primary, borderRadius: radius.md, paddingVertical: 13, paddingHorizontal: 16, alignItems: 'center', flex: 1 },
  btnOutline: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.primary },
  btnDanger: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.red },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  pill: { borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  pillText: { fontSize: 11, fontWeight: '700' },
  avatar: { backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.primary, fontWeight: '800' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'center' },
  logo: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  brandText: { fontSize: 24, fontWeight: '800', color: colors.text },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.inputBg, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4 },
  toast: { flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: colors.text, borderRadius: radius.md, padding: 13 },
  toastText: { color: '#fff', fontSize: 13, flex: 1 },
  chrome: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 20, height: 68 },
  bellBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.red },
  nav: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8, paddingBottom: 18 },
  navItem: { flex: 1, alignItems: 'center', gap: 3, borderWidth: 1, borderColor: 'transparent', borderRadius: 12, paddingVertical: 4, marginHorizontal: 2 },
  navItemActive: { borderColor: colors.primary },
  navLabel: { fontSize: 10, color: colors.faint },
  callAssist: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.teal, borderRadius: radius.md, paddingVertical: 12, paddingHorizontal: 16 },
  callAssistCompact: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.teal, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12 },
  callAssistText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  input: { backgroundColor: colors.inputBg, borderRadius: radius.md, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: colors.text, borderWidth: 1, borderColor: colors.border },
  label: { fontSize: 13, fontWeight: '700', color: colors.text, marginBottom: 6 },
});

export function PatientHeader() {
  useLang();
  const [bell, setBell] = useState(true);
  return <View style={s.chrome}>
    <View style={s.row}><Avatar initials="AC" size={44} />
      <View><Text style={s.muted}>{tr('Welcome back,')}</Text><Text style={s.h2}>Alex Carter</Text></View></View>
    <View style={s.row}><LangPill />
      <Pressable onPress={() => setBell(false)} accessibilityLabel="Notifications" style={s.bellBtn}>
        <Ionicons name="notifications-outline" size={22} color={colors.text} />
        {bell ? <View style={s.bellDot} /> : null}</Pressable></View>
  </View>;
}
