import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

// Vaccination Record — from Profile (Profile tab active, cart hidden).
const DUE = [
  { id: 1, name: 'Influenza (Seasonal Flu)', dose: 'Annual dose', due: 'Due now', note: 'Recommended every year before flu season.' },
  { id: 2, name: 'COVID-19 Booster', dose: 'Booster dose', due: 'Due 15 Jan 2027', note: 'Booster after primary series.' },
  { id: 3, name: 'Tetanus (Td)', dose: 'Booster dose', due: 'Due Mar 2027', note: 'Every 10 years for adults.' },
];
const DONE = [
  { id: 1, name: 'COVID-19', dose: 'Dose 2 of 2', date: '12 Aug 2024', batch: 'Batch CV-2481' },
  { id: 2, name: 'COVID-19', dose: 'Dose 1 of 2', date: '14 Jul 2024', batch: 'Batch CV-2310' },
  { id: 3, name: 'Hepatitis B', dose: 'Dose 3 of 3', date: '03 Feb 2024', batch: 'Batch HB-774' },
  { id: 4, name: 'Tetanus (Td)', dose: 'Booster dose', date: '20 Mar 2017', batch: 'Batch TD-119' },
];

export default function Vaccination({ navigate }: { navigate: Navigate }) {
  useLang(); const toast = useToast();
  const [remind, setRemind] = useState(true);
  const [imported, setImported] = useState<string[]>([]);
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={() => navigate('profile')} title={tr('Vaccination Record')}
      sub={tr('Doses due, completed and certificates')} />
    <Toast msg={toast.msg} />

    <Card>
      <View style={s.between}>
        <View style={{ flex: 1 }}>
          <Text style={s.h2}>Alex Carter</Text>
          <Text style={s.small}>{DONE.length} {tr('doses completed')} · {DUE.length} {tr('due')}</Text>
          <Pill label="Verified record" tone="green" />
        </View>
        <Ionicons name="shield-checkmark" size={40} color={colors.teal} />
      </View>
      <View style={[s.row, { gap: 8 }]}>
        <Pressable style={s.btn} onPress={() => toast.show(tr('Vaccination certificate download (demo)'))}>
          <Text style={s.btnText}>{tr('Certificate')}</Text></Pressable>
        <Pressable style={[s.btn, s.btnOutline]} onPress={() => toast.show(tr('Share certificate (demo)'))}>
          <Text style={[s.btnText, { color: colors.primary }]}>{tr('Share')}</Text></Pressable>
      </View>
    </Card>

    <Card>
      <Text style={s.h2}>{tr('Doses due')}</Text>
      {DUE.map(v => <View key={v.id} style={[s.between, { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border }]}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={[s.body, { fontWeight: '800' }]}>{v.name}</Text>
          <Text style={s.small}>{tr(v.dose)} · {tr(v.note)}</Text>
          <Pill label={v.due} tone="amber" />
        </View>
        <Pressable onPress={() => navigate('appointments')}
          style={{ backgroundColor: colors.primary, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{tr('Book')}</Text></Pressable>
      </View>)}
      <Pressable onPress={() => { setRemind(!remind); toast.show(tr(!remind ? 'Vaccination reminders on' : 'Vaccination reminders off')); }}
        accessibilityState={{ selected: remind }}
        style={[s.between, { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 14 }]}>
        <View style={{ flex: 1 }}>
          <Text style={[s.body, { fontWeight: '800' }]}>{tr('Dose reminders')}</Text>
          <Text style={s.small}>{tr('Remind me before a dose is due')}</Text>
        </View>
        <View style={{ width: 46, height: 26, borderRadius: 13, padding: 3,
          backgroundColor: remind ? colors.primary : colors.inputBg,
          alignItems: remind ? 'flex-end' : 'flex-start' }}>
          <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' }} />
        </View>
      </Pressable>
    </Card>

    <Card>
      <Text style={s.h2}>{tr('Completed doses')}</Text>
      {DONE.map(v => <View key={v.id} style={[s.between, { paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border }]}>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={[s.body, { fontWeight: '800' }]}>{v.name}</Text>
          <Text style={s.small}>{tr(v.dose)} · {v.date} · {v.batch} · CareFlow Clinic</Text>
          <Pill label="Verified" tone="green" />
        </View>
        <View style={{ gap: 6 }}>
          <Pressable accessibilityLabel="Download certificate"
            onPress={() => toast.show(`${v.name} ${tr('certificate download (demo)')}`)}
            style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="download-outline" size={16} color={colors.text} /></Pressable>
          <Pressable accessibilityLabel="Share certificate"
            onPress={() => toast.show(`${v.name} ${tr('certificate share (demo)')}`)}
            style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="share-social-outline" size={16} color={colors.text} /></Pressable>
        </View>
      </View>)}
      {imported.map((n, i) => <View key={i} style={{ gap: 3, paddingVertical: 6 }}>
        <Text style={[s.body, { fontWeight: '800' }]}>{n}</Text>
        <Pill label="Certificate on record" tone="green" />
      </View>)}
    </Card>

    <Card>
      <Text style={s.h2}>{tr('Add a certificate')}</Text>
      <Text style={s.small}>{tr('Import your vaccination certificate so due doses and records stay up to date.')}</Text>
      <Pressable onPress={() => { setImported(x => ['vaccination-certificate.pdf', ...x]); toast.show(tr('Certificate uploaded — pending staff verification')); }}
        style={{ borderWidth: 1, borderStyle: 'dashed', borderColor: colors.primary, borderRadius: 12, padding: 14 }}>
        <Text style={{ fontWeight: '800', color: colors.text }}>{tr('Upload certificate')}</Text>
      </Pressable>
    </Card>
  </ScrollView>;
}
