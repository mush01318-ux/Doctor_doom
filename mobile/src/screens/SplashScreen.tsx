import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Brand, Btn, LangPill, s } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { splashscreenImage } from '../assets/userImages';

export default function SplashScreen({ navigate }: { navigate: Navigate }) {
  useLang();
  return <ScrollView style={s.page} contentContainerStyle={st.wrap}>
    <View style={st.blob} /><View style={st.blob2} />
    <View style={s.between}><Text style={{ fontWeight: '600' }}>09:41</Text>
      <View style={s.row}><Ionicons name="cellular" size={15} /><Ionicons name="wifi" size={15} /><Ionicons name="battery-full" size={18} /></View></View>
    {/* Language selector — in content area below status bar, top-right */}
    <View style={st.langRow}><LangPill /></View>
    <View style={st.center}>
      <Brand />
      <Image source={{ uri: splashscreenImage }} style={st.heroImage} resizeMode="contain" accessibilityLabel="CareFlow splash illustration" />
      <Text style={st.title}>{tr('Your Trusted Clinical Companion')}</Text>
      <Text style={st.sub}>Book rheumatology & orthopaedics visits, order prescriptions, track joint health, and connect with your clinic seamlessly.</Text>
    </View>
    <Btn label="Get Started  →" onPress={() => navigate('login')} />
    <Pressable onPress={() => navigate('login')}><Text style={st.secure}>🔒 Secured by CareFlow Clinical Systems</Text></Pressable>
  </ScrollView>;
}
const st = StyleSheet.create({
  wrap: { flexGrow: 1, padding: 24, justifyContent: 'space-between', gap: 24 },
  blob: { position: 'absolute', top: -80, left: -80, width: 260, height: 260, borderRadius: 130, backgroundColor: colors.tealLight, opacity: 0.55 },
  blob2: { position: 'absolute', bottom: -60, right: -70, width: 220, height: 220, borderRadius: 110, backgroundColor: colors.primaryLight, opacity: 0.7 },
  lang: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: colors.inputBg, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, borderColor: colors.border },
  langText: { fontSize: 10, fontWeight: '700' },
  langRow: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 8, marginTop: -12 },
  center: { alignItems: 'center', gap: 16 },
  heroImage: { width: 260, height: 260, alignSelf: 'center', marginVertical: 12 },
  hero: { width: 230, height: 230, borderRadius: 115, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
  title: { fontSize: 27, fontWeight: '800', color: colors.text, textAlign: 'center', lineHeight: 34 },
  sub: { fontSize: 15, color: colors.muted, textAlign: 'center', lineHeight: 22, paddingHorizontal: 8 },
  secure: { textAlign: 'center', color: colors.muted, fontSize: 12, fontWeight: '600' },
});
