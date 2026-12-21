import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import { tr, useLang } from '../i18n';
import type { Navigate } from '../navigation';

// Raise Query with Staff: local-state mock. Queries, staff replies and
// status connect to the backend support module later (alp engagement/support).
type Query = { id: string; category: string; subject: string; message: string; status: string; when: string };
const CATEGORIES = ['Appointment', 'Medicine Order', 'Prescription', 'Billing', 'Other'];
const SEED: Query[] = [
  { id: 'Q-1042', category: 'Medicine Order', subject: 'Delivery time for order #CF-8924', message: 'Please confirm the expected delivery time today.', status: 'Replied', when: 'Yesterday' },
];

export default function RaiseQuery({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [queries, setQueries] = useState<Query[]>(SEED);
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  const submit = () => {
    if (!subject.trim() || !message.trim()) { toast.show('Please add a subject and message'); return; }
    const q: Query = {
      id: `Q-${1043 + queries.length - SEED.length}`, category,
      subject: subject.trim(), message: message.trim(), status: 'Open', when: 'Just now',
    };
    setQueries([q, ...queries]);
    setSubject(''); setMessage('');
    toast.show('Query submitted — clinic staff will reply here');
  };

  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Raise Query with Staff" sub="Message the clinic support team" onBack={() => navigate('profile')} />
    <Toast msg={toast.msg} />
    <Text style={s.h2}>{tr('New Query')}</Text>
    <GuideHighlight active={guideHighlight === 'raise-query'}>
    <Card>
      <Text style={s.label}>{tr('Category')}</Text>
      <View style={st.wrap}>
        {CATEGORIES.map(c => (
          <Pressable key={c} onPress={() => setCategory(c)}
            style={[st.chip, category === c && st.chipOn]}>
            <Text style={[st.chipText, category === c && { color: '#fff' }]}>{tr(c)}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={s.label}>{tr('Subject')}</Text>
      <TextInput value={subject} onChangeText={setSubject} placeholder={tr('Brief subject')}
        placeholderTextColor={colors.faint} style={s.input} />
      <Text style={s.label}>{tr('Message')}</Text>
      <TextInput value={message} onChangeText={setMessage} placeholder={tr('Describe your query')}
        placeholderTextColor={colors.faint} style={[s.input, { minHeight: 96, textAlignVertical: 'top' }]} multiline />
      <Btn label="Submit Query" onPress={submit} />
    </Card>
    </GuideHighlight>
    <Text style={s.h2}>{tr('My Queries')}</Text>
    {queries.map(q => (
      <Card key={q.id}>
        <Pressable onPress={() => setOpenId(openId === q.id ? null : q.id)} accessibilityLabel="View query thread">
          <View style={s.between}>
            <Text style={s.small}>{q.id} • {tr(q.category)}</Text>
            <Pill label={q.status} tone={q.status === 'Open' ? 'sky' : 'green'} />
          </View>
          <Text style={[s.body, { fontWeight: '800', marginTop: 4 }]}>{q.subject}</Text>
          <Text style={s.small}>{tr(q.when)}</Text>
        </Pressable>
        {openId === q.id ? (
          <View style={{ gap: 8, marginTop: 6 }}>
            <View style={st.bubbleYou}>
              <Text style={st.bubbleWho}>{tr('You')}</Text>
              <Text style={s.body}>{q.message}</Text>
            </View>
            <View style={st.bubbleStaff}>
              <Text style={[st.bubbleWho, { color: colors.primary }]}>{tr('Clinic Staff')}</Text>
              <Text style={s.body}>{q.status === 'Replied'
                ? 'Your order is out for delivery and should reach you by 4:00 PM today. Thank you for checking.'
                : 'Thanks for your query. Our staff will reply here shortly.'}</Text>
            </View>
          </View>
        ) : null}
      </Card>
    ))}
    {queries.length === 0 ? <Text style={s.muted}>{tr('No queries yet')}</Text> : null}
  </ScrollView>;
}
const st = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: '#fff' },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: '700', color: colors.text },
  bubbleYou: { backgroundColor: colors.inputBg, borderRadius: 14, borderBottomLeftRadius: 4, padding: 12, gap: 2 },
  bubbleStaff: { backgroundColor: colors.primaryLight, borderRadius: 14, borderBottomRightRadius: 4, padding: 12, gap: 2, marginLeft: 24 },
  bubbleWho: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase', color: colors.muted },
});
