import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import { tr, useLang } from '../i18n';
import type { Navigate } from '../navigation';

// Raise Query with Staff: native integrated messaging UI (CareFlow design
// system): guided chat (bot asks category
// chips -> subject -> details, then free chat). Local-state mock; shared
// thread connects to backend support module later.
type Msg = { id: string; from: 'patient' | 'staff' | 'bot'; text: string; at: string };
type Step = 'category' | 'subject' | 'details' | 'done';
type Query = { id: string; category: string; subject: string; status: string; when: string; step: Step; messages: Msg[] };
const CATEGORIES = ['Appointment', 'Medicine Order', 'Prescription', 'Billing', 'Other'];
const now = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
const m = (from: Msg['from'], text: string): Msg => ({ id: Math.random().toString(36).slice(2, 9), from, text, at: now() });
const SEED: Query[] = [{
  id: 'Q-1042', category: 'Medicine Order', subject: 'Delivery time for methotrexate order #CF-8924',
  status: 'Replied', when: 'Yesterday', step: 'done',
  messages: [
    { id: 'a', from: 'patient', text: 'Please confirm the expected delivery time today.', at: 'Yesterday' },
    { id: 'b', from: 'staff', text: 'Your order is out for delivery and should reach you by 4:00 PM today. Thank you for checking.', at: 'Yesterday' },
  ],
}];

export default function RaiseQuery({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [queries, setQueries] = useState<Query[]>(SEED);
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const open = queries.find(q => q.id === openId) || null;
  const update = (q: Query) => setQueries(queries.map(x => x.id === q.id ? q : x));

  const startNew = () => {
    const q: Query = {
      id: `Q-${1043 + queries.length - SEED.length}`, category: '', subject: '',
      status: 'Open', when: 'Just now', step: 'category',
      messages: [m('bot', tr('Hello! I am the clinic assistant. What is your query about? Please select a category.'))],
    };
    setQueries([q, ...queries]); setOpenId(q.id);
  };
  const pick = (c: string) => open && update({ ...open, category: c, step: 'subject',
    messages: [...open.messages, m('patient', tr(c)), m('bot', tr('Got it. Please give your query a short subject.'))] });
  const send = () => {
    if (!open || !draft.trim()) return;
    const text = draft.trim(); setDraft('');
    if (open.step === 'subject') update({ ...open, subject: text, step: 'details',
      messages: [...open.messages, m('patient', text), m('bot', tr('Thanks. Please describe your query in detail.'))] });
    else if (open.step === 'details') update({ ...open, step: 'done',
      messages: [...open.messages, m('patient', text), m('bot', tr('Thank you! Your query has been sent to clinic staff. You can continue chatting here.'))] });
    else update({ ...open, messages: [...open.messages, m('patient', text)] });
  };

  if (open) return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={st.chatHead}>
        <Pressable onPress={() => setOpenId(null)} accessibilityLabel={tr('Back')} style={st.backBtn}>
          <Ionicons name="arrow-back" size={18} color={colors.text} />
        </Pressable>
        <View style={st.avatar}><Ionicons name="headset" size={20} color={colors.primary} /><View style={st.onlineDot} /></View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15 }}>{tr('Clinic Staff')}</Text>
          <Text style={{ color: colors.teal, fontSize: 11, fontWeight: '700' }}>{tr('online')}</Text>
        </View>
        <Text style={{ color: colors.muted, fontSize: 11, fontWeight: '700' }}>{open.id}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <View style={st.dateWrap}><Text style={st.datePill}>{tr('Today')}</Text></View>
        {open.messages.map(x => {
          const right = x.from === 'patient';
          return (
            <View key={x.id} style={[st.bubble, right ? st.bubbleRight : st.bubbleLeft, x.from === 'bot' && st.bubbleBot]}>
              {x.from === 'bot' ? <Text style={st.botWho}>{tr('Clinic Assistant')}</Text> : null}
              <Text style={{ fontSize: 14, color: right ? '#fff' : colors.text, lineHeight: 20 }}>{x.text}</Text>
              <Text style={[st.time, right && { color: 'rgba(255,255,255,0.75)' }]}>{x.at}{right ? '  ✓✓' : ''}</Text>
            </View>
          );
        })}
        {open.step === 'category' ? (
          <View style={st.wrap}>{CATEGORIES.map(c => (
            <Pressable key={c} onPress={() => pick(c)} style={st.chip}>
              <Text style={st.chipText}>{tr(c)}</Text>
            </Pressable>))}
          </View>
        ) : null}
      </ScrollView>
      <View style={st.inputBar}>
        <TextInput value={draft} onChangeText={setDraft} editable={open.step !== 'category'}
          placeholder={tr(open.step === 'category' ? 'Select a category above' : open.step === 'subject' ? 'Type a short subject' : open.step === 'details' ? 'Describe your query' : 'Type a message')}
          placeholderTextColor={colors.faint} style={st.input} onSubmitEditing={send} />
        <Pressable onPress={send} accessibilityLabel={tr('Send')} style={st.sendBtn}>
          <Ionicons name="send" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );

  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Raise Query with Staff" sub="Message the clinic support team" onBack={() => navigate('profile')} />
    <Toast msg={toast.msg} />
    <GuideHighlight active={guideHighlight === 'raise-query'}>
      <Btn label="New Query" onPress={startNew} />
    </GuideHighlight>
    <Text style={s.h2}>{tr('My Queries')}</Text>
    {queries.map(q => (
      <Card key={q.id}>
        <Pressable onPress={() => setOpenId(q.id)} accessibilityLabel="View query thread">
          <View style={s.between}>
            <Text style={s.small}>{q.id}{q.category ? ` • ${tr(q.category)}` : ''}</Text>
            <Pill label={q.status} tone={q.status === 'Open' ? 'sky' : 'green'} />
          </View>
          <Text style={[s.body, { fontWeight: '800', marginTop: 4 }]}>{q.subject || tr('New Query')}</Text>
          <Text style={s.small} numberOfLines={1}>{q.messages[q.messages.length - 1]?.text}</Text>
          <Text style={s.small}>{tr(q.when)}</Text>
        </Pressable>
      </Card>
    ))}
    {queries.length === 0 ? <Text style={s.muted}>{tr('No queries yet')}</Text> : null}
  </ScrollView>;
}
const st = StyleSheet.create({
  chatHead: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: '#0d9488', borderWidth: 2, borderColor: colors.card },
  dateWrap: { alignItems: 'center', marginVertical: 4 },
  datePill: { fontSize: 11, fontWeight: '700', color: colors.muted },
  bubble: { maxWidth: '80%', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  bubbleRight: { alignSelf: 'flex-end', backgroundColor: colors.primary, borderBottomRightRadius: 6 },
  bubbleLeft: { alignSelf: 'flex-start', backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 6 },
  bubbleBot: { backgroundColor: colors.primaryLight, borderWidth: 0 },
  botWho: { fontSize: 10, fontWeight: '800', color: colors.primary, marginBottom: 2 },
  time: { fontSize: 10, color: colors.muted, textAlign: 'right', marginTop: 4 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingTop: 8 },
  chip: { borderWidth: 1, borderColor: colors.primary, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#fff' },
  chipText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 12, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, backgroundColor: colors.inputBg, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 11, fontSize: 14, color: colors.text },
  sendBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
