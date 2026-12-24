import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

// Live Lecture: live + upcoming clinic lectures. Thumbnail is the standard
// project vector icon (Ionicons videocam, same as the Home quick-service
// tile). Demo join/remind only; streaming connects with the backend later.
const LECTURES = [
  { id: 'live-1', title: 'Managing Rheumatoid Arthritis Day to Day', speaker: 'Dr. Sarah Jenkins', when: 'Live now', live: true, detail: 'Rheumatology • 45 min • Q&A at the end' },
  { id: 'up-1', title: 'Knee Replacement: What to Expect', speaker: 'Dr. Michael Chen', when: 'Today, 5:00 PM', live: false, detail: 'Orthopaedics • 30 min' },
  { id: 'up-2', title: 'Physiotherapy for Back & Neck Pain', speaker: 'Dr. Emily Ross', when: 'Tomorrow, 11:00 AM', live: false, detail: 'Physiotherapy & Rehab • 40 min' },
  { id: 'up-3', title: 'Understanding Your Bone Density (DEXA) Report', speaker: 'Dr. Alexander Mercer', when: 'Fri, 4:00 PM', live: false, detail: 'Orthopaedics & Bone Health • 35 min' },
];

export default function LiveLecture({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [reminded, setReminded] = useState<string[]>([]);
  const toggleRemind = (id: string, title: string) => {
    setReminded(r => r.includes(id) ? r.filter(x => x !== id) : [...r, id]);
    toast.show(reminded.includes(id) ? `Reminder removed for ${title}` : `Reminder set for ${title}`);
  };
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Live Lecture" sub="Live and upcoming joint, bone & spine sessions from your clinic team" onBack={() => navigate('home')} />
    <Toast msg={toast.msg} />
    {LECTURES.map(l => (
      <Card key={l.id}>
        <View style={s.row}>
          {/* Standard project vector icon as thumbnail */}
          <View style={st.thumb}><Ionicons name="videocam" size={30} color={colors.primary} /></View>
          <View style={{ flex: 1, gap: 2 }}>
            <View style={s.row}>
              <Pill label={l.live ? '● LIVE' : 'Upcoming'} tone={l.live ? 'red' : 'sky'} />
              <Text style={s.small}>{tr(l.when)}</Text>
            </View>
            <Text style={[s.body, { fontWeight: '800' }]}>{tr(l.title)}</Text>
            <Text style={s.muted}>{l.speaker}</Text>
            <Text style={s.small}>{l.detail}</Text>
          </View>
        </View>
        {l.live
          ? <GuideHighlight active={guideHighlight === 'join-live'} ringRadius={16}>
              <Btn label="Join Live" onPress={() => toast.show(`Joining “${l.title}” (demo stream)`)} />
            </GuideHighlight>
          : <Btn label={reminded.includes(l.id) ? 'Reminder Set ✓' : 'Remind Me'} outline onPress={() => toggleRemind(l.id, l.title)} />}
      </Card>
    ))}
    <Card style={{ backgroundColor: colors.primaryLight }}>
      <Text style={s.muted}>Lectures are educational and do not replace personal medical advice. For urgent concerns, contact the clinic directly.</Text>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({
  thumb: { width: 64, height: 64, borderRadius: 14, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
});
