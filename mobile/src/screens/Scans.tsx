import React, { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import DigiLockerImport from '../components/DigiLockerImport';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import { physiotherapyImage } from '../assets/userImages';

type Scan = { id: string; title: string; modality: string; bodyPart: string; date: string;
  status: string; radiologist: string; impression: string; findings: string[] };
const SCANS: Scan[] = [
  { id: 'IMG-1038', title: 'Knee X-Ray — Right (AP & Lateral)', modality: 'X-Ray', bodyPart: 'Right knee', date: '10 Oct 2026', status: 'Verified',
    radiologist: 'Dr. Marcus Vance — Orthopaedics', impression: 'Grade 3 osteoarthritis. Physiotherapy, weight management, review for injection options.',
    findings: ['Moderate medial joint space narrowing', 'Osteophytes present', 'Varus alignment 4°'] },
  { id: 'IMG-1045', title: 'DEXA Bone Density Scan', modality: 'DEXA', bodyPart: 'Spine & hip', date: '18 Dec 2026', status: 'Pending review',
    radiologist: 'Dr. Marcus Vance — Orthopaedics', impression: 'Osteopenia range. Doctor review pending.',
    findings: ['Lumbar spine T-score -1.8', 'Femoral neck T-score -1.4'] },
  { id: 'IMG-1033', title: 'MRI Lumbar Spine', modality: 'MRI', bodyPart: 'Lower back', date: '02 Nov 2026', status: 'Verified',
    radiologist: 'Dr. Sarah Jenkins — Rheumatology', impression: 'No sacroiliitis; mild L4-L5 disc bulge without nerve compression.',
    findings: ['Sacroiliac joints normal', 'L4-L5 mild disc bulge', 'No bone marrow oedema'] },
  { id: 'IMG-1027', title: 'Ultrasound — Shoulder', modality: 'Ultrasound', bodyPart: 'Left shoulder', date: '21 Oct 2026', status: 'Verified',
    radiologist: 'Dr. Emily Ross — Physiotherapy', impression: 'Mild rotator-cuff tendinopathy; rehab programme advised.',
    findings: ['Supraspinatus tendinopathy', 'No full-thickness tear', 'Small subacromial fluid'] },
];

export default function Scans({ navigate }: { navigate: Navigate }) {
  useLang();
  const toast = useToast();
  const [selected, setSelected] = useState<Scan | null>(null);
  const [uploaded, setUploaded] = useState('');
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="X-Ray & Scan Reports" />
    <Toast msg={toast.msg} />
    <Pressable onPress={() => selected ? setSelected(null) : navigate('profile')}>
      <Text style={{ color: colors.primary, fontWeight: '700' }}>‹ {tr(selected ? 'X-Ray & Scan Reports' : 'My Profile')}</Text>
    </Pressable>
    {selected ? (
      <Card>
        <View style={s.between}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{selected.title}</Text>
            <Text style={s.small}>{selected.id} • {selected.modality} • {selected.bodyPart} • {selected.date}</Text>
            <Text style={s.small}>{selected.radiologist}</Text>
          </View>
          <Pill label={tr(selected.status)} tone={selected.status === 'Verified' ? 'green' : 'amber'} />
        </View>
        <View style={{ backgroundColor: '#020617', borderRadius: 16, overflow: 'hidden', width: '100%', maxWidth: 430, alignSelf: 'center' }}>
          <Image source={{ uri: physiotherapyImage }} resizeMode="contain" style={{ width: '100%', aspectRatio: 4 / 3 }} />
          <Text style={{ color: '#cbd5e1', fontSize: 10, padding: 10 }}>{tr('Demo image placeholder — original DICOM/report opens from clinic system.')}</Text>
        </View>
        <Text style={[s.body, { fontWeight: '800' }]}>{tr('Impression')}</Text>
        <Text style={s.muted}>{selected.impression}</Text>
        <Text style={[s.body, { fontWeight: '800' }]}>{tr('Findings')}</Text>
        {selected.findings.map(f => <Text key={f} style={s.muted}>• {f}</Text>)}
        <View style={s.row}>
          <Pressable style={{ flex: 1, backgroundColor: colors.primary, borderRadius: 12, padding: 13, alignItems: 'center' }}
            onPress={() => toast.show('Scan report download started (demo)')}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>{tr('Download')}</Text></Pressable>
          <Pressable style={{ flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 13, alignItems: 'center' }}
            onPress={() => toast.show('Scan report link copied (demo)')}>
            <Text style={{ fontWeight: '700' }}>{tr('Share')}</Text></Pressable>
        </View>
        <Text style={s.small}>Use this report as a validating document for allergy / medical-history changes from your Profile.</Text>
      </Card>
    ) : (<>
      <Text style={s.muted}>{tr('Your X-ray, CT, MRI and ultrasound reports with radiologist impression.')}</Text>
      {SCANS.map(r => (
        <Pressable key={r.id} onPress={() => setSelected(r)}>
          <Card>
            <View style={s.between}>
              <View style={[s.row, { flex: 1, minWidth: 0 }]}>
                <Ionicons name="scan" size={22} color={colors.primary} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[s.body, { fontWeight: '700' }]}>{r.title}</Text>
                  <Text style={s.small}>{r.modality} • {r.bodyPart} • {r.date} • {r.id}</Text>
                </View>
              </View>
              <Pill label={tr(r.status)} tone={r.status === 'Verified' ? 'green' : 'amber'} />
            </View>
          </Card>
        </Pressable>
      ))}
      <Card>
        <Text style={[s.body, { fontWeight: '700' }]}>{tr('Upload a scan / validating document')}</Text>
        <TextInput value={uploaded} onChangeText={setUploaded} placeholder="Scan file name (e.g. knee-xray.pdf)"
          placeholderTextColor={colors.faint} style={s.input} />
        <Pressable style={{ backgroundColor: colors.primary, borderRadius: 12, padding: 13, alignItems: 'center' }}
          onPress={() => toast.show(uploaded.trim() ? 'Document uploaded — pending staff verification' : 'Enter the document name')}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>{tr('Upload a scan / validating document')}</Text></Pressable>
      </Card>
    </>)}
      <DigiLockerImport onImport={(n)=>toast.show(n+' — Verified, source DigiLocker')} />
  </ScrollView>;
}
