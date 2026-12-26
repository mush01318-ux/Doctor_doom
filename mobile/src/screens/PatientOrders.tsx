import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { Btn, Card, Header, Pill, Progress, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import {
  SEED_ORDERS, loadOrders, openOrder, readChatOrders, subscribeOrders, type Order,
} from '../utils/orderStore';

const STAGES = ['Placed', 'Packed', 'Shipped', 'On Way', 'Arrived'];
const HISTORY = [
  { id: '#CF-7103', date: 'Delivered on Oct 02, 2024', items: 'Hydroxychloroquine 200mg (30 tablets) • Vitamin D3 (1 bottle)', total: '₹289' },
  { id: '#CF-6591', date: 'Delivered on Sep 15, 2024', items: 'Paracetamol 500mg (100 tablets)', total: '₹120' },
];

// My Orders: bottom-nav tab (back goes Home). Prescription orders confirmed
// in the staff chat appear at the top from the shared order store.
export default function PatientOrders({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [stage, setStage] = useState(3);
  const [showAll, setShowAll] = useState(false);
  const [, forceOrders] = useState(0);
  useEffect(() => { loadOrders(); return subscribeOrders(() => forceOrders(x => x + 1)); }, []);
  const chatOrders: Order[] = readChatOrders();
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={() => navigate('home')} title="My Orders" sub="Track prescriptions & pharmacy orders" right={<Pill label="● Live Sync" tone="green" />} />
    <Toast msg={toast.msg} />
    <GuideHighlight active={guideHighlight === 'my-orders'}>
      <Text style={s.h2}>{tr('Prescription orders from chat')}</Text>
    </GuideHighlight>
    {chatOrders.length === 0 ? (
      <Card>
        <Text style={s.muted}>{tr('No chat orders yet. Open Ask Staff, tap Prescription Order and upload your prescription — the confirmed order will appear here.')}</Text>
        <Btn label="Ask Staff" onPress={() => navigate('query')} />
      </Card>
    ) : chatOrders.map(o => (
      <Pressable key={o.id} onPress={() => { openOrder(o); navigate('order-detail'); }}
        accessibilityRole="button" accessibilityLabel={`${tr('Order')} ${o.id}`}>
        <Card>
          <View style={s.between}><Text style={[s.body, { fontWeight: '800' }]}>{tr('Order')} #{o.id}</Text><Pill label={o.status} tone="amber" /></View>
          {o.prescriptionName ? <Text style={s.muted}>{tr('Prescription')}: {o.prescriptionName}</Text> : null}
          {o.ticketId ? <Text style={s.small}>{tr('Ticket')} {o.ticketId}</Text> : null}
          {o.createdAt ? <Text style={s.small}>{new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</Text> : null}
          <Text style={s.small}>{tr('Price confirmed by staff after verification')}</Text>
        </Card>
      </Pressable>
    ))}
    <Card>
      <View style={s.between}><Text style={s.h2}>{tr('Active Order Tracker')}</Text><Pill label={stage >= 4 ? 'Arrived' : 'Out for Delivery'} tone="amber" /></View>
      <Text style={s.muted}>Order #CF-8924</Text>
      <View style={s.between}><Text style={s.body}>💊 Methotrexate 7.5mg Tablets</Text><Text style={s.muted}>x30 (1 Pack)</Text></View>
      <View style={s.between}><Text style={s.body}>🍊 Calcium Carbonate 500mg</Text><Text style={s.muted}>x1 Bottle</Text></View>
      <View style={s.between}><Text style={[s.body, { fontWeight: '700' }]}>{tr('Total Amount Paid')}</Text><Text style={[s.body, { fontWeight: '800' }]}>₹425</Text></View>
      <Progress pct={(stage + 1) * 20} />
      <View style={s.between}>{STAGES.map((x, i) => <Text key={x} style={[st.stage, i <= stage && { color: colors.teal, fontWeight: '700' }]}>{x}</Text>)}</View>
      <View style={s.row}>
        <Btn label={stage >= 4 ? 'Delivered ✓' : 'Live Map Track'} onPress={() => stage < 4 ? (setStage(stage + 1), toast.show('Courier is nearby — order status updated.')) : toast.show('Order #CF-8924 delivered.')} />
        <Btn label="Call Courier" outline onPress={() => toast.show('Calling courier… (demo — no call placed)')} />
      </View>
    </Card>
    <View style={s.between}><Text style={s.h2}>{tr('Order History')}</Text>
      <Pressable onPress={() => setShowAll(!showAll)}><Text style={{ color: colors.primary, fontWeight: '700' }}>{showAll ? 'Show Less' : 'View All'}</Text></Pressable></View>
    {(showAll ? HISTORY : HISTORY.slice(0, 2)).map((o, idx) => <Pressable key={o.id} onPress={() => { openOrder(SEED_ORDERS[idx + 1]); navigate('order-detail'); }}><Card>
      <View style={s.between}><Text style={[s.body, { fontWeight: '700' }]}>Order {o.id}</Text><Pill label="Delivered" tone="green" /></View>
      <Text style={s.small}>{o.date}</Text><Text style={s.muted}>{o.items}</Text>
      <View style={s.between}><Text style={[s.body, { fontWeight: '800' }]}>{o.total}</Text>
        <Pressable onPress={() => navigate('query')} style={st.reorder}><Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>{tr('Reorder')}</Text></Pressable></View>
    </Card></Pressable>)}
    <Card style={{ backgroundColor: colors.amberBg, borderColor: colors.amberBorder }}>
      <Text style={[s.body, { fontWeight: '700' }]}>{tr('Prescription Verification')}</Text>
      <Text style={s.muted}>Orders containing prescription-only medicines require validation by our clinical staff before packaging. Check status in your clinical inbox.</Text>
    </Card>
  </ScrollView>;
}
const st = StyleSheet.create({
  stage: { fontSize: 10, color: colors.faint, flex: 1, textAlign: 'center' },
  reorder: { backgroundColor: colors.primary, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
});
