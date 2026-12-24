import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../theme';
import { Card, Header, Toast, s, useToast } from '../components/common';
import MedicineStamp from '../components/MedicineStamp';
import QtyStepper from '../components/QtyStepper';
import { addToCart, billSummary, cartTotals, clearCart, readCart, setQty, subscribeCart, type CartItem, type MedicineStamp as Stamp } from '../utils/cartStore';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';

// Recommended add-ons (demo catalogue slice; backend catalogue later).
const ADDONS: Omit<CartItem, 'qty'>[] = [
  { id: 3, name: 'Calcium Carbonate 500mg', detail: '1 bottle · 60 tablets', price: 99, stamp: 'OTC' as Stamp },
  { id: 5, name: 'Paracetamol 500mg', detail: '100 tablets', price: 60, stamp: 'OTC' as Stamp },
  { id: 4, name: 'Vitamin D3 1000 IU', detail: '1 bottle · 90 softgels', price: 125, stamp: 'Specific' as Stamp },
  { id: 8, name: 'Knee Support Brace', detail: 'Adjustable · 1 piece', price: 84, stamp: 'OTC' as Stamp },
];
const SLOTS = ['Today, 6–8 PM', 'Tomorrow, 9–11 AM', 'Tomorrow, 6–8 PM'];
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card><Text style={s.h2}>{tr(title)}</Text>{children}</Card>;
}
function Row({ label, value, bold, green }: { label: string; value: string; bold?: boolean; green?: boolean }) {
  return <View style={s.between}>
    <Text style={bold ? { fontWeight: '800', color: colors.text } : s.muted}>{tr(label)}</Text>
    <Text style={{ fontWeight: bold ? '800' : '600', color: green ? colors.green : colors.text }}>{value}</Text></View>;
}

export default function Cart({ navigate }: { navigate: Navigate }) {
  useLang(); const toast = useToast(); const [, force] = useState(0);
  useEffect(() => subscribeCart(() => force(x => x + 1)), []);
  const items = readCart(); const { count } = cartTotals(items);
  const [rxDoc, setRxDoc] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [pay, setPay] = useState<'cod' | 'online'>('cod');
  const [coupon, setCoupon] = useState('');
  const [applied, setApplied] = useState(false);
  const bill = billSummary(items, applied);
  const rxItems = items.filter(i => i.stamp === 'Rx');
  const addons = ADDONS.filter(a => !items.some(i => i.id === a.id));
  const checkout = () => {
    if (rxItems.length && !rxDoc) { toast.show(tr('Upload prescription for Rx items first')); return; }
    clearCart();
    toast.show(pay === 'cod' ? tr('Order placed (demo) — pay on delivery') : tr('Order placed (demo) — online payment simulated'));
    navigate('orders');
  };

  return <View style={{ flex: 1 }}>
    <ScrollView style={s.page} contentContainerStyle={[s.content, { paddingBottom: 110 }]}>
      <Header onBack={() => navigate('medicine-store')} title={tr('Cart')} sub={`${count} ${tr('items')}`} />
      <Toast msg={toast.msg} />

      {!items.length && <Card>
        <View style={{ alignItems: 'center', gap: 8, paddingVertical: 24 }}>
          <Ionicons name="cart-outline" size={44} color={colors.primary} />
          <Text style={s.h2}>{tr('Your cart is empty')}</Text>
          <Text style={[s.muted, { textAlign: 'center' }]}>{tr('Add medicines from the store and they will appear here.')}</Text>
          <Pressable style={[s.btn, { flex: 0, paddingHorizontal: 22 }]} onPress={() => navigate('medicine-store')}>
            <Text style={s.btnText}>{tr('Browse medicines')}</Text></Pressable>
        </View></Card>}

      {!!items.length && <>
        <Section title="Items">
          {items.map(i => <View key={i.id} style={{ gap: 8, paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <View style={s.between}>
              <View style={{ flex: 1 }}>
                <Text style={[s.body, { fontWeight: '800' }]}>{i.name}</Text>
                <Text style={s.small}>{i.detail}</Text>
                <View style={[s.row, { gap: 6, marginTop: 4 }]}>
                  <Text style={{ fontWeight: '800', color: colors.text }}>{inr(i.price)}</Text>
                  <MedicineStamp stamp={i.stamp} />
                  <Text style={[s.small, { textDecorationLine: 'line-through' }]}>{inr(Math.round(i.price * 1.15))}</Text>
                </View>
              </View>
              <Text style={{ fontWeight: '800', color: colors.text }}>{inr(i.price * i.qty)}</Text>
            </View>
            <View style={s.between}>
              <QtyStepper qty={i.qty} onChange={(q)=>{ setQty(i.id,q); if(q<=0) toast.show(tr('Removed from cart')); }} />
              <Pressable onPress={() => Alert.alert(tr('Remove this item?'), i.name,
                [{ text: tr('Keep') }, { text: tr('Remove'), style: 'destructive', onPress: () => setQty(i.id, 0) }])}>
                <Text style={{ color: colors.red, fontWeight: '700' }}>{tr('Remove')}</Text></Pressable>
            </View>
          </View>)}
          <Pressable onPress={() => navigate('medicine-store')}>
            <Text style={{ color: colors.primary, fontWeight: '800' }}>+ {tr('Add more medicines')}</Text></Pressable>
        </Section>

        {!!rxItems.length && <Section title="Prescription required">
          {rxItems.map(i => <View key={i.id} style={s.between}>
            <Text style={[s.body, { flex: 1, fontWeight: '600' }]}>{i.name}</Text><MedicineStamp stamp={i.stamp} /></View>)}
          <Pressable onPress={() => { setRxDoc('prescription.pdf'); toast.show(tr('Prescription uploaded — pending staff verification')); }}
            style={{ borderWidth: 1, borderStyle: 'dashed', borderColor: colors.primary, borderRadius: 12, padding: 14, gap: 2 }}>
            <Text style={{ fontWeight: '800', color: colors.text }}>{tr('Upload prescription')}</Text>
            <Text style={s.small}>{tr('Required before checkout for Rx items. Staff verify it before dispatch.')}</Text>
          </Pressable>
          {rxDoc
            ? <Text style={{ color: colors.green, fontWeight: '700' }}>✓ {rxDoc} — {tr('pending staff verification')}</Text>
            : <Text style={{ color: colors.amber, fontWeight: '600', fontSize: 12 }}>{tr('No prescription attached yet — checkout is blocked for Rx items.')}</Text>}
        </Section>}

        <Section title="Delivery">
          <View style={s.between}>
            <View style={{ flex: 1 }}>
              <Text style={[s.body, { fontWeight: '800' }]}>{tr('Home')}</Text>
              <Text style={s.small}>Alex Carter · MG Road, Bengaluru, Karnataka 560001 · +91 98765 43210</Text>
            </View>
            <Pressable onPress={() => toast.show(tr('Address book opens here (demo)'))}>
              <Text style={{ color: colors.primary, fontWeight: '800' }}>{tr('Change')}</Text></Pressable>
          </View>
          <Text style={[s.body, { fontWeight: '800', marginTop: 6 }]}>{tr('Delivery slot')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {SLOTS.map(x => <Pressable key={x} onPress={() => setSlot(x)}
              style={{ borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1,
                borderColor: slot === x ? colors.primary : colors.border,
                backgroundColor: slot === x ? colors.primary : colors.inputBg }}>
              <Text style={{ fontSize: 11, fontWeight: '700', color: slot === x ? '#fff' : colors.muted }}>{tr(x)}</Text></Pressable>)}
          </View>
          {bill.delivery > 0
            ? <View style={{ gap: 6 }}>
                <Text style={s.small}>{tr('Add')} {inr(499 - bill.subtotal)} {tr('more for free delivery')}</Text>
                <View style={s.track}><View style={[s.fill, { width: `${Math.min(100, bill.subtotal / 499 * 100)}%`, backgroundColor: colors.teal }]} /></View>
              </View>
            : <Text style={{ color: colors.green, fontWeight: '700', fontSize: 12 }}>✓ {tr('Free delivery unlocked')}</Text>}
        </Section>

        <Section title="Payment method">
          {([['cod', 'Cash on Delivery', 'Pay when your medicines arrive'],
             ['online', 'Pay Online', 'UPI, card or net banking (demo)']] as const).map(([k, label, sub]) =>
            <Pressable key={k} onPress={() => setPay(k)} accessibilityState={{ selected: pay === k }}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 12, padding: 14,
                borderColor: pay === k ? colors.primary : colors.border,
                backgroundColor: pay === k ? colors.primaryLight : '#fff' }}>
              <View style={{ flex: 1 }}>
                <Text style={[s.body, { fontWeight: '800' }]}>{tr(label)}</Text>
                <Text style={s.small}>{tr(sub)}</Text>
              </View>
              <Ionicons name={pay === k ? 'checkmark-circle' : 'ellipse-outline'} size={22}
                color={pay === k ? colors.primary : colors.faint} />
            </Pressable>)}
        </Section>
      </>}

      {!!addons.length && <Section title="Recommended add-ons">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
          {addons.map(a => <View key={a.id} style={{ width: 140, borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, gap: 5 }}>
            <Ionicons name="medkit-outline" size={22} color={colors.primary} />
            <Text style={[s.body, { fontWeight: '800', fontSize: 13 }]}>{a.name}</Text>
            <Text style={s.small}>{a.detail}</Text>
            <View style={[s.row, { gap: 6 }]}>
              <Text style={{ fontWeight: '800', color: colors.text }}>{inr(a.price)}</Text><MedicineStamp stamp={a.stamp} />
            </View>
            <Pressable onPress={() => { addToCart(a); toast.show(`${a.name} ${tr('added to cart')}`); }}
              style={{ backgroundColor: colors.primary, borderRadius: 999, paddingVertical: 8, alignItems: 'center' }}>
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 12 }}>{tr('Add')}</Text></Pressable>
          </View>)}
        </ScrollView>
      </Section>}

      {!!items.length && <Section title="Summary">
        <View style={[s.row, { gap: 8 }]}>
          <TextInput value={coupon} onChangeText={t => setCoupon(t.toUpperCase())}
            placeholder={tr('Coupon code (try CARE10)')} placeholderTextColor={colors.faint}
            style={[s.input, { flex: 1, borderRadius: 999, paddingVertical: 9 }]} />
          <Pressable onPress={() => {
              if (coupon.trim() === 'CARE10') { setApplied(true); toast.show(tr('CARE10 applied — 10% off up to ₹100')); }
              else { setApplied(false); toast.show(tr('Coupon not valid (demo: CARE10)')); } }}
            style={{ backgroundColor: colors.inputBg, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 10 }}>
            <Text style={{ fontWeight: '800', color: colors.text }}>{tr('Apply')}</Text></Pressable>
        </View>
        <Row label="Subtotal" value={inr(bill.subtotal)} />
        <Row label="MRP savings" value={`− ${inr(bill.savings)}`} green />
        {bill.discount > 0 && <Row label="Coupon discount (CARE10)" value={`− ${inr(bill.discount)}`} green />}
        <Row label="Delivery" value={bill.delivery ? inr(bill.delivery) : tr('Free')} green={!bill.delivery} />
        <Row label="GST (included in prices)" value={inr(bill.gst)} />
        <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
          <Row label="Total to pay" value={inr(bill.total)} bold />
        </View>
        <Text style={s.small}>{tr('Prices include GST.')} {pay === 'cod' ? tr('Pay on delivery.') : tr('Online payment is simulated in this demo.')}</Text>
      </Section>}
    </ScrollView>

    {!!items.length && <View style={{ position: 'absolute', bottom: 76, left: 12, right: 12, backgroundColor: '#fff',
      borderWidth: 1, borderColor: colors.border, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12,
      flexDirection: 'row', alignItems: 'center', gap: 12, elevation: 8 }}>
      <View>
        <Text style={s.small}>{tr('Total to pay')}</Text>
        <Text style={{ fontSize: 17, fontWeight: '800', color: colors.text }}>{inr(bill.total)}</Text>
        {bill.savings + bill.discount > 0 &&
          <Text style={{ fontSize: 11, fontWeight: '700', color: colors.green }}>{tr('You save')} {inr(bill.savings + bill.discount)}</Text>}
      </View>
      <Pressable onPress={checkout} style={{ marginLeft: 'auto', backgroundColor: colors.primary, borderRadius: 999,
        paddingHorizontal: 20, paddingVertical: 13, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Text style={{ color: '#fff', fontWeight: '800' }}>{tr('Place order')}</Text>
        <Ionicons name="arrow-forward" size={16} color="#fff" />
      </Pressable>
    </View>}
  </View>;
}
