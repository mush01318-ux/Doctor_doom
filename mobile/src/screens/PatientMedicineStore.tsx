import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors, radius } from '../theme';
import { Card, Header, Toast, s, useToast } from '../components/common';
import { GuideHighlight, type GuideHighlightId } from '../components/CoachMarkGuide';
import type { Navigate } from '../navigation';
import { tr, useLang } from '../i18n';
import MedicineStamp from '../components/MedicineStamp';
import { addToCart, readCart, setQty, subscribeCart, type MedicineStamp as Stamp } from '../utils/cartStore';
import QtyStepper from '../components/QtyStepper';

// Medicine Store — reached from the bottom-nav "Medicine" tab (carried over
// from the previous build; dropped from the new sample set, kept per user
// direction). "My Orders" button below visits the orders screen; its back
// returns here and the Medicine tab stays active.
const CATEGORIES = ['All', 'Prescription', 'Bone Health', 'Pain Relief', 'Joint Supports'];
const PRODUCTS = [
  { id: 1, name: 'Methotrexate 7.5mg Tablets', detail: '4 weekly tablets · 1 pack', price: 245, category: 'Prescription', rx: true, stamp: 'Rx' as Stamp },
  { id: 2, name: 'Hydroxychloroquine 200mg', detail: '30 tablets', price: 189, category: 'Prescription', rx: true, stamp: 'Rx' as Stamp },
  { id: 3, name: 'Calcium Carbonate 500mg', detail: '1 bottle · 60 tablets', price: 99, category: 'Bone Health', rx: false, stamp: 'OTC' as Stamp },
  { id: 4, name: 'Vitamin D3 1000 IU', detail: '1 bottle · 90 softgels', price: 125, category: 'Bone Health', rx: false, stamp: 'Specific' as Stamp },
  { id: 5, name: 'Paracetamol 500mg', detail: '100 tablets', price: 60, category: 'Pain Relief', rx: false, stamp: 'OTC' as Stamp },
  { id: 6, name: 'Etoricoxib 90mg', detail: '10 tablets', price: 78, category: 'Pain Relief', rx: false, stamp: 'OTC' as Stamp },
  { id: 7, name: 'Diclofenac Gel 1%', detail: '30g tube', price: 112, category: 'Joint Supports', rx: false, stamp: 'OTC' as Stamp },
  { id: 8, name: 'Knee Support Brace', detail: 'Adjustable · 1 piece', price: 84, category: 'Joint Supports', rx: false, stamp: 'OTC' as Stamp },
];

export default function PatientMedicineStore({ navigate, guideHighlight }: {
  navigate: Navigate; guideHighlight?: GuideHighlightId;
}) {
  useLang();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<Record<number, number>>(()=>Object.fromEntries(readCart().map(i=>[i.id,i.qty])));
  useEffect(()=>subscribeCart(()=>setCart(Object.fromEntries(readCart().map(i=>[i.id,i.qty])))),[]);
  const items = PRODUCTS.filter(p =>
    (category === 'All' || p.category === category) &&
    p.name.toLowerCase().includes(query.toLowerCase()));
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (p: typeof PRODUCTS[number]) => {
    setCart(c => ({ ...c, [p.id]: (c[p.id] || 0) + 1 })); addToCart(p);
    toast.show(`${p.name} added to cart${p.rx ? ' — prescription check at checkout' : ''}`);
  };
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header title="Medicine Store" sub="Order DMARDs, pain relief & bone-health essentials"
      right={<Pressable onPress={() => navigate('orders')} style={st.ordersBtn}>
        <Ionicons name="bag-handle" size={15} color="#fff" />
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{tr('My Orders')}</Text></Pressable>} />
    <TextInput style={s.input} placeholder="Search medicines…" value={query} onChangeText={setQuery} />
    <View style={st.cats}>{CATEGORIES.map(c => <Pressable key={c} onPress={() => setCategory(c)}
      style={[st.cat, category === c && st.catOn]}>
      <Text style={[st.catText, category === c && { color: '#fff' }]}>{c}</Text></Pressable>)}</View>
    <Toast msg={toast.msg} />
    {cartCount > 0 ? <Card style={{ backgroundColor: colors.tealLight }}>
      <View style={s.between}><Text style={[s.body, { fontWeight: '700' }]}>{cartCount} item{cartCount > 1 ? 's' : ''} in cart</Text>
        <Pressable onPress={() => navigate('cart')} style={st.checkout}>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{tr('View Cart')}</Text></Pressable></View>
    </Card> : null}
    {items.map((p, i) => <Card key={p.id}><View style={s.row}>
      <View style={st.icon}><Ionicons name="medkit" size={20} color={colors.primary} /></View>
      <View style={{ flex: 1 }}>
        <Text style={[s.body, { fontWeight: '700' }]}>{p.name}</Text>
        <Text style={s.small}>{p.detail}{p.rx ? ' · Prescription required' : ''}</Text>
        <View style={{ flexDirection:'row', alignItems:'center', gap:8, marginTop:3 }}><Text style={[s.body, { fontWeight: '800' }]}>₹{p.price.toFixed(0)}</Text><MedicineStamp stamp={p.stamp} /></View>
      </View>
      <GuideHighlight active={i === 0 && guideHighlight === 'add-to-cart'} ringRadius={999}>
        {cart[p.id]
          ? <QtyStepper qty={cart[p.id]} onChange={(q)=>{ setQty(p.id,q); if(q<=0) toast.show(`${p.name} removed from cart`); }} />
          : <Pressable onPress={() => add(p)} style={st.addBtn}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{tr('Add to Cart')}</Text></Pressable>}
      </GuideHighlight>
    </View></Card>)}
    {items.length === 0 ? <Text style={[s.muted, { textAlign: 'center' }]}>No medicines match your search.</Text> : null}
  </ScrollView>;
}
const st = StyleSheet.create({
  ordersBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 13, paddingVertical: 8 },
  cats: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cat: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: radius.pill, backgroundColor: colors.inputBg },
  catOn: { backgroundColor: colors.primary },
  catText: { fontSize: 12, fontWeight: '700', color: colors.muted },
  checkout: { backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 7 },
  icon: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  addBtn: { backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 9 },
});
