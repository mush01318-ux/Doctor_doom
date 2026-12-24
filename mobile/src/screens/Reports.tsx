import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import DigiLockerImport from '../components/DigiLockerImport';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

type Report = { id: string; title: string; type: string; date: string; status: string; doctor: string;
  values: { name: string; value: string; range: string; flag?: string }[]; note: string };
const REPORTS: Report[] = [
  { id: 'RPT-1042', title: 'Arthritis Panel (RF, Anti-CCP, ESR, CRP)', type: 'Lab Test', date: '10 Oct 2026', status: 'Verified',
    doctor: 'Dr. Sarah Jenkins — Rheumatology',
    values: [
      { name: 'Rheumatoid Factor (RF)', value: '68 IU/mL', range: '< 14 IU/mL', flag: 'High' },
      { name: 'Anti-CCP', value: '120 U/mL', range: '< 20 U/mL', flag: 'High' },
      { name: 'ESR', value: '42 mm/hr', range: '0–20 mm/hr', flag: 'High' },
      { name: 'CRP', value: '18 mg/L', range: '< 5 mg/L', flag: 'High' },
    ], note: 'Inflammatory markers elevated; continue DMARD and review in 6 weeks.' },
  { id: 'RPT-1038', title: 'Knee X-Ray — Right (AP & Lateral)', type: 'Imaging', date: '10 Oct 2026', status: 'Verified',
    doctor: 'Dr. Marcus Vance — Orthopaedics',
    values: [
      { name: 'Joint space narrowing', value: 'Moderate (medial)', range: 'None–mild', flag: 'High' },
      { name: 'Osteophytes', value: 'Present', range: 'Absent', flag: 'High' },
    ], note: 'Grade 3 osteoarthritis. Physiotherapy and review for injection options.' },
  { id: 'RPT-1045', title: 'DEXA Bone Density Scan', type: 'Imaging', date: '18 Dec 2026', status: 'Pending review',
    doctor: 'Dr. Marcus Vance — Orthopaedics',
    values: [{ name: 'Lumbar spine T-score', value: '-1.8', range: '> -1.0', flag: 'Low' }],
    note: 'Osteopenia range. Doctor review pending.' },
];
export default function Reports({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [selected, setSelected] = useState<Report | null>(null);
  const [uploaded, setUploaded] = useState('');
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Reports & Lab Test Results" />
    <Toast msg={toast.msg} />
    <Pressable onPress={() => selected ? setSelected(null) : navigate('profile')}>
      <Text style={{ color: colors.primary, fontWeight: '700' }}>‹ {tr(selected ? 'Reports & Lab Test Results' : 'My Profile')}</Text>
    </Pressable>
    {selected ? (
      <Card>
        <View style={s.between}>
          <View style={{ flex: 1 }}>
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{selected.title}</Text>
            <Text style={s.small}>{selected.id} • {selected.type} • {selected.date}</Text>
            <Text style={s.small}>{selected.doctor}</Text>
          </View>
          <Pill label={tr(selected.status)} tone={selected.status === 'Verified' ? 'green' : 'amber'} />
        </View>
        {selected.values.map(v => (
          <View key={v.name} style={s.between}>
            <Text style={[s.body, { flex: 1 }]}>{v.name}</Text>
            <Text style={s.body}><Text style={{ fontWeight: '800' }}>{v.value}</Text> ({v.range}){v.flag ? ` ${v.flag}` : ''}</Text>
          </View>
        ))}
        <Text style={s.muted}>{selected.note}</Text>
        <View style={s.row}>
          <Pressable style={{ flex: 1, backgroundColor: colors.primary, borderRadius: 12, padding: 13, alignItems: 'center' }}
            onPress={() => toast.show('Report download started (demo)')}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>{tr('Download')}</Text></Pressable>
          <Pressable style={{ flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 13, alignItems: 'center' }}
            onPress={() => toast.show('Report link copied (demo)')}>
            <Text style={{ fontWeight: '700' }}>{tr('Share')}</Text></Pressable>
        </View>
        <Text style={s.small}>Use this report as a validating document for allergy / medical-history changes from your Profile.</Text>
      </Card>
    ) : (<>
      <Text style={s.muted}>{tr('Your verified clinic reports. Attach them as validating documents when updating allergies or medical history.')}</Text>
      <Pressable onPress={() => navigate('scans')}>
        <Card><View style={s.between}>
          <View style={[s.row, { flex: 1, minWidth: 0 }]}>
            <Ionicons name="scan" size={22} color={colors.primary} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[s.body, { fontWeight: '700' }]}>{tr('X-Ray & Scan Reports')}</Text>
              <Text style={s.small}>X-ray, CT, MRI and ultrasound</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.faint} />
        </View></Card>
      </Pressable>
      {REPORTS.map(r => (
        <Pressable key={r.id} onPress={() => setSelected(r)}>
          <Card>
            <View style={s.between}>
              <View style={[s.row, { flex: 1 }]}>
                <Ionicons name={r.type === 'Imaging' ? 'scan' : 'flask'} size={22} color={colors.primary} />
                <View style={{ flex: 1 }}>
                  <Text style={[s.body, { fontWeight: '700' }]}>{r.title}</Text>
                  <Text style={s.small}>{r.type} • {r.date} • {r.id}</Text>
                </View>
              </View>
              <Pill label={tr(r.status)} tone={r.status === 'Verified' ? 'green' : 'amber'} />
            </View>
          </Card>
        </Pressable>
      ))}
      <Card>
        <Text style={[s.body, { fontWeight: '700' }]}>{tr('Upload a report / validating document')}</Text>
        <TextInput value={uploaded} onChangeText={setUploaded} placeholder="Report file name (e.g. blood-report.pdf)"
          placeholderTextColor={colors.faint} style={s.input} />
        <Pressable style={{ backgroundColor: colors.primary, borderRadius: 12, padding: 13, alignItems: 'center' }}
          onPress={() => toast.show(uploaded.trim() ? 'Document uploaded — pending staff verification' : 'Enter the document name')}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>{tr('Upload a report / validating document')}</Text></Pressable>
      </Card>
    </>)}
      <DigiLockerImport onImport={(n)=>toast.show(n+' — Verified, source DigiLocker')} />
  </ScrollView>;
}
