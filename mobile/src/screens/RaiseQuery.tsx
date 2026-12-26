import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Btn, CallAssistButton, Card, Header, Pill, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import { setLang, tr, useLang } from '../i18n';
import type { Navigate } from '../navigation';
import { addChatOrder } from '../utils/orderStore';
import {
  activeOrderTicket, createTicket, deleteTicket, isUntouchedTicket, loadTickets, readTickets, subscribeTickets, takePendingOpenTicket, ticketExpiry,
  updateTicket, type Ticket, type TicketMsg,
} from '../utils/ticketStore';

// Help Desk: native integrated messaging. Every chat is a
// ticket (id / status / expiry shown; resolved tickets disappear after
// 7 days, inactive ones after 30 days — pruned on load in ticketStore).
// Prescription Order pill runs the chat-ordering workflow:
// upload prescription (name entry / demo attach) -> confirm -> ticket is
// created/updated and the order appears in My Orders (orderStore).
// No Medicine Store / Cart. Local-state mock; backend support module later.
const CATEGORIES = ['Appointment', 'Billing', 'Other'];
const nowTime = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
const m = (from: TicketMsg['from'], text: string): TicketMsg =>
  ({ id: Math.random().toString(36).slice(2, 9), from, text, at: nowTime() });
const fmtDate = (ts: number) =>
  new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const statusTone = (status: Ticket['status']) =>
  status === 'Resolved' ? 'green' as const : status === 'Replied' ? 'sky' as const : 'amber' as const;

export default function RaiseQuery({ navigate, guideHighlight, medicine }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId; medicine?: boolean;
}) {
  useLang();
  const toast = useToast();
  const [, forceTickets] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [rxName, setRxName] = useState('');
  useEffect(() => { loadTickets(); return subscribeTickets(() => forceTickets(x => x + 1)); }, []);
  // Medicine tab: open straight into chat prescription ordering.
  const startedRef = React.useRef(false);
  useEffect(() => {
    if (!medicine || startedRef.current) return;
    startedRef.current = true;
    const pending = takePendingOpenTicket();
    if (pending && readTickets().some(t => t.id === pending)) { setOpenId(pending); return; }
    const active = activeOrderTicket(readTickets());
    if (active) { setOpenId(active.id); return; }
    // Auto-select Prescription Order (no pill option in chat).
    const ticket = createTicket(m('bot', tr('How can I assist you?')));
    updateTicket({ ...ticket, category: 'Prescription Order', subject: 'Prescription Order', step: 'rx-upload',
      messages: [...ticket.messages, m('patient', tr('Prescription Order')),
        m('bot', tr('Please upload your prescription. Enter the prescription file name, or use the demo attach button.'))] });
    setOpenId(ticket.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [medicine]);
  const tickets = readTickets().filter(t => !isUntouchedTicket(t) || t.id === openId);
  const open = tickets.find(t => t.id === openId) || null;
  const openRef = React.useRef(open); openRef.current = open;
  useEffect(() => () => {
    const o = openRef.current;
    if (o && isUntouchedTicket(o)) deleteTicket(o.id);
  }, []);
  const leaveChat = () => {
    if (open && isUntouchedTicket(open)) deleteTicket(open.id);
    setOpenId(null);
  };

  const activeOrder = activeOrderTicket(tickets);
  const [dupWarn, setDupWarn] = useState(false);
  const startNew = () => {
    if (activeOrder) { setDupWarn(true); return; }
    const ticket = createTicket(m('bot', tr('How can I assist you?')));
    setRxName('');
    setOpenId(ticket.id);
  };

  const orderMeds = () => {
    if (activeOrder) { setDupWarn(true); return; }
    const ticket = createTicket(m('bot', tr('How can I assist you?')));
    updateTicket({ ...ticket, category: 'Prescription Order', subject: 'Prescription Order', step: 'rx-upload',
      messages: [...ticket.messages, m('patient', tr('Prescription Order')),
        m('bot', tr('Please upload your prescription. Enter the prescription file name, or use the demo attach button.'))] });
    setRxName(''); setOpenId(ticket.id);
  };
  const pick = (c: string) => {
    if (!open) return;
    if (c === 'Prescription Order') {
      updateTicket({ ...open, category: c, subject: 'Prescription Order', step: 'rx-upload',
        messages: [...open.messages, m('patient', tr(c)),
          m('bot', tr('Please upload your prescription. Enter the prescription file name, or use the demo attach button.'))] });
    } else {
      updateTicket({ ...open, category: c, step: 'subject',
        messages: [...open.messages, m('patient', tr(c)), m('bot', tr('Got it. Please give your query a short subject.'))] });
    }
  };

  const attachDemo = () => {
    if (!rxName.trim()) setRxName('prescription-demo.pdf');
    toast.show(tr('Prescription attached (demo)'));
  };

  const submitPrescription = () => {
    if (!open) return;
    const name = rxName.trim();
    if (!name) { toast.show(tr('Enter a prescription name or attach the demo prescription first')); return; }
    updateTicket({ ...open, prescriptionName: name, step: 'rx-confirm',
      messages: [...open.messages, m('patient', `${tr('Uploaded prescription')}: ${name}`),
        m('bot', tr('Please confirm your prescription order. Staff will verify the prescription before dispatch.'))] });
  };

  const confirmOrder = () => {
    if (!open || !open.prescriptionName) return;
    if (activeOrderTicket(tickets, open.id) && !open.orderId) { setDupWarn(true); return; }
    const order = addChatOrder({ prescriptionName: open.prescriptionName, ticketId: open.id });
    updateTicket({ ...open, step: 'done', status: 'Open', assignedTo: 'Clinic Staff', orderId: order.id,
      messages: [...open.messages, m('patient', tr('Confirm order')),
        m('bot', `${tr('Ticket created')}: ${open.id}. ${tr('Your prescription order')} #${order.id} ${tr('has been placed and now appears in My Orders. Staff will verify your prescription before dispatch.')} ${tr('Order confirmation will be sent on WhatsApp. All other updates come as app push notifications.')}`)] });
    toast.show(`${tr('Order placed')} #${order.id} · ${tr('Ticket')} ${open.id}`);
  };

  const editPrescription = () => {
    if (!open) return;
    setRxName(open.prescriptionName || '');
    updateTicket({ ...open, step: 'rx-upload',
      messages: [...open.messages, m('bot', tr('Please upload your prescription. Enter the prescription file name, or use the demo attach button.'))] });
  };

  const toggleResolved = () => {
    if (!open) return;
    if (open.status === 'Resolved') {
      updateTicket({ ...open, status: 'Open', resolvedAt: undefined,
        messages: [...open.messages, m('bot', tr('Ticket reopened.'))] });
    } else {
      updateTicket({ ...open, status: 'Resolved', resolvedAt: Date.now(),
        messages: [...open.messages, m('bot', tr('Ticket marked resolved. It will disappear after 7 days.'))] });
    }
  };

  const send = () => {
    if (!open || !draft.trim()) return;
    const text = draft.trim(); setDraft('');
    const reopened = open.status === 'Resolved'
      ? { status: 'Open' as const, resolvedAt: undefined } : {};
    if (open.step === 'subject') updateTicket({ ...open, ...reopened, subject: text, step: 'details',
      messages: [...open.messages, m('patient', text), m('bot', tr('Thanks. Please describe your query in detail.'))] });
    else if (open.step === 'details') updateTicket({ ...open, ...reopened, step: 'done',
      messages: [...open.messages, m('patient', text),
        m('bot', `${tr('Thank you! Your query has been sent to clinic staff. You can continue chatting here.')} ${tr('Ticket')}: ${open.id}`)] });
    else updateTicket({ ...open, ...reopened, messages: [...open.messages, m('patient', text)] });
  };

  if (open) return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={st.chatHead}>
        <Pressable onPress={leaveChat} accessibilityLabel={tr('Back')} style={st.backBtn}>
          <Ionicons name="arrow-back" size={18} color={colors.text} />
        </Pressable>
        <View style={st.avatar}><Ionicons name="headset" size={20} color={colors.primary} /><View style={st.onlineDot} /></View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: colors.text, fontWeight: '800', fontSize: 15 }}>{tr(medicine ? 'Medicine' : 'Clinic Staff')}</Text>
          <Text style={{ color: colors.teal, fontSize: 11, fontWeight: '700' }}>{tr('online')}</Text>
        </View>
        <Pressable onPress={() => navigate('orders')} accessibilityLabel={tr('My Orders')} style={st.backBtn}><Ionicons name="bag-handle" size={18} color={colors.primary} /></Pressable>
        <CallAssistButton compact />
      </View>
      <View style={st.ticketBar}>
        <Text style={st.ticketText}>{tr('Ticket')} {open.id}</Text>
        <Pill label={open.status} tone={statusTone(open.status)} />
        <Text style={st.ticketText}>{tr('Expires')} {fmtDate(ticketExpiry(open))}</Text>
        {open.orderId ? <Text style={st.ticketText}>{tr('Order')} #{open.orderId}</Text> : null}
      </View>
      <Toast msg={toast.msg} />
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10 }}>
        <View style={st.dateWrap}><Text style={st.datePill}>{tr('Today')}</Text></View>
        
      {open.assignedTo && !open.preferredLanguage ? <View style={{padding:12,borderRadius:16,backgroundColor:'#e0f2fe',gap:8}}>
        <Text style={{fontWeight:'800'}}>{tr('Staff assigned · Select your preferred language')}</Text>
        <View style={{flexDirection:'row',gap:8}}>{(['EN','HI'] as const).map(l=><Btn key={l} label={l==='HI'?'हिन्दी (HI)':'English (EN)'} onPress={()=>{setLang(l);updateTicket({...open,preferredLanguage:l,messages:[...open.messages,m('patient',l==='HI'?'हिन्दी':'English'),m('bot',l==='HI'?'ठीक है, आगे के संदेश हिन्दी में होंगे।':'Okay, further messages will be in English.')]})}} />)}</View>
      </View> : null}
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
            <Pressable key={c} onPress={() => pick(c)} accessibilityRole="button"
              accessibilityLabel={tr(c)}
              style={[st.chip, c === 'Prescription Order' && st.chipPrimary]}>
              <Text style={[st.chipText, c === 'Prescription Order' && { color: '#fff' }]}>{tr(c)}</Text>
            </Pressable>))}
          </View>
        ) : null}
        {open.step === 'rx-upload' ? (
          <Card>
            <Text style={s.h2}>{tr('Upload prescription')}</Text>
            <Text style={s.muted}>{tr('Enter the prescription file name, or attach the demo prescription.')}</Text>
            <TextInput value={rxName} onChangeText={setRxName}
              placeholder={tr('Prescription file name (e.g. prescription.pdf)')}
              placeholderTextColor={colors.faint} style={s.input} />
            <View style={s.row}>
              <Btn label="Attach demo prescription" outline onPress={attachDemo} />
              <Btn label="Upload prescription" onPress={submitPrescription} />
            </View>
          </Card>
        ) : null}
        {open.step === 'rx-confirm' && activeOrderTicket(tickets, open.id) && !open.orderId ? (
          <Card>
            <Text style={[s.body, { fontWeight: '800', color: '#92400e' }]}>{tr('Active order ticket already exists')}</Text>
            <Text style={s.small}>{tr('Ticket')} {activeOrderTicket(tickets, open.id)!.id} · {activeOrderTicket(tickets, open.id)!.status} · {tr('Order')} #{activeOrderTicket(tickets, open.id)!.orderId}. {tr('Confirming here would duplicate that order, so it is blocked.')}</Text>
            <Btn label="View existing ticket" onPress={() => setOpenId(activeOrderTicket(tickets, open.id)!.id)} />
          </Card>
        ) : null}
        {open.step === 'rx-confirm' && !(activeOrderTicket(tickets, open.id) && !open.orderId) ? (
          <Card>
            <Text style={s.h2}>{tr('Confirm prescription order')}</Text>
            <Text style={s.muted}>{tr('Prescription')}: {open.prescriptionName}</Text>
            <Text style={s.muted}>{tr('Ticket')} {open.id} · {tr('Staff will verify your prescription before dispatch. Price is confirmed after verification.')}</Text>
            <View style={s.row}>
              <Btn label="Edit prescription" outline onPress={editPrescription} />
              <Btn label="Confirm order" onPress={confirmOrder} />
            </View>
          </Card>
        ) : null}
        {open.step === 'done' && open.orderId ? (
          <Btn label="View My Orders" onPress={() => navigate('orders')} />
        ) : null}
        {open.step === 'done' ? (
          <Btn label={open.status === 'Resolved' ? 'Reopen ticket' : 'Mark resolved'}
            outline onPress={toggleResolved} />
        ) : null}
      </ScrollView>
      <View style={st.inputBar}>
        <TextInput value={draft} onChangeText={setDraft}
          editable={open.step !== 'category' && open.step !== 'rx-upload' && open.step !== 'rx-confirm'}
          placeholder={tr(open.step === 'category' ? 'Select an option above'
            : open.step === 'rx-upload' || open.step === 'rx-confirm' ? 'Complete the prescription step above'
            : open.step === 'subject' ? 'Type a short subject'
            : open.step === 'details' ? 'Describe your query' : 'Type a message')}
          placeholderTextColor={colors.faint} style={st.input} onSubmitEditing={send} />
        <Pressable onPress={send} accessibilityLabel={tr('Send')} style={st.sendBtn}>
          <Ionicons name="send" size={18} color="#fff" />
        </Pressable>
      </View>
    </View>
  );

  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Help Desk" sub="Message the clinic support team" />
    <Toast msg={toast.msg} />
    <CallAssistButton />
    {activeOrder ? (
      <Card>
        <Text style={[s.body, { fontWeight: '800', color: '#92400e' }]}>{tr('You already have an active order ticket')}</Text>
        <Text style={s.small}>{tr('Ticket')} {activeOrder.id} · {activeOrder.status} · {tr('Order')} #{activeOrder.orderId} — {tr('starting a new order may duplicate it.')}</Text>
        <Btn label="View existing ticket" onPress={() => setOpenId(activeOrder.id)} />
        {dupWarn ? <Text style={[s.small, { fontWeight: '800', color: '#92400e' }]}>{tr('New ticket not created. View the existing ticket, or resolve it first to place a new order.')}</Text> : null}
      </Card>
    ) : null}
    <Btn label="Order Meds" onPress={orderMeds} />
    <GuideHighlight active={guideHighlight === 'raise-query'}>
      <Btn label="New Ticket" onPress={startNew} />
    </GuideHighlight>
    <Text style={s.h2}>{tr('Ticket History')}</Text>
    <Text style={s.small}>{tr('Resolved tickets disappear after 7 days; inactive tickets after 30 days.')}</Text>
    {tickets.map(t => (
      <Card key={t.id}>
        <Pressable onPress={() => { setRxName(t.prescriptionName || ''); setOpenId(t.id); }} accessibilityLabel="View query thread">
          <View style={s.between}>
            <Text style={s.small}>{tr('Ticket')} {t.id}{t.category ? ` • ${tr(t.category)}` : ''}</Text>
            <Pill label={t.status} tone={statusTone(t.status)} />
          </View>
          <Text style={[s.body, { fontWeight: '800', marginTop: 4 }]}>{t.subject || tr('New Query')}</Text>
          <Text style={s.small} numberOfLines={1}>{t.messages[t.messages.length - 1]?.text}</Text>
          <Text style={s.small}>{tr('Expires')} {fmtDate(ticketExpiry(t))}{t.orderId ? ` · ${tr('Order')} #${t.orderId}` : ''}</Text>
        </Pressable>
      </Card>
    ))}
    {tickets.length === 0 ? <Text style={s.muted}>{tr('No queries yet')}</Text> : null}
  </ScrollView>;
}
const st = StyleSheet.create({
  chatHead: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border, paddingHorizontal: 16, paddingVertical: 12 },
  ticketBar: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, backgroundColor: colors.primaryLight, paddingHorizontal: 16, paddingVertical: 8 },
  ticketText: { fontSize: 11, fontWeight: '800', color: colors.primaryDark },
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
  chipPrimary: { backgroundColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: '700', color: colors.primary },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 12, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border },
  input: { flex: 1, backgroundColor: colors.inputBg, borderRadius: 16, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 11, fontSize: 14, color: colors.text },
  sendBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
