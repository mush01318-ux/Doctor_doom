import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import MedicineStamp from '../components/MedicineStamp';
import type { Navigate } from '../navigation'; import { tr, useLang } from '../i18n';
import { SEED_ORDERS, getCurrentOrder } from '../utils/orderStore';
// Kept for compatibility; canonical orders live in utils/orderStore.
export const ORDERS = SEED_ORDERS;
export { openOrder } from '../utils/orderStore';
// Order history detail only. Live status = Active Order Tracker in My Orders.
export default function OrderDetail({navigate}:{navigate:Navigate}){
  useLang(); const toast=useToast(); const o=getCurrentOrder(); const total=o.items.reduce((a,i)=>a+i.qty*i.price,0);
  const stages=['Prescription verification','Placed','Packed','Shipped','Out for delivery','Delivered'];
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={()=>navigate('orders')} title={tr('Order Details')}/>
    <Toast msg={toast.msg}/>
    <Card><View style={s.between}><Text style={[s.body,{fontWeight:'800'}]}>#{o.id}</Text><Pill label={o.status} tone="amber"/></View>
      {o.prescriptionName ? <Text style={s.muted}>{tr('Prescription')}: {o.prescriptionName}</Text> : null}
      {o.ticketId ? <Text style={s.small}>{tr('Ticket')} {o.ticketId}</Text> : null}
      {stages.map(st=><Text key={st} style={s.muted}>{stages.indexOf(st)<=stages.indexOf(o.status)?'●':'○'} {st}</Text>)}</Card>
    {<><Card><Text style={s.h2}>{tr('Items')}</Text>
      {o.items.map(i=><View key={i.name} style={s.between}><Text style={{flex:1}}>{i.name} × {i.qty}</Text>
        <View style={[s.row,{gap:8}]}><Text style={{fontWeight:'800'}}>{i.price>0?`₹${i.price*i.qty}`:tr('To be confirmed')}</Text><MedicineStamp stamp={i.stamp}/></View></View>)}
      <View style={s.between}><Text style={{fontWeight:'800'}}>Total</Text><Text style={{fontWeight:'800'}}>{total>0?`₹${total}`:tr('To be confirmed')}</Text></View>
      <Text style={s.muted}>MG Road, Bengaluru, Karnataka 560001</Text>
      <Pressable style={s.btn} onPress={()=>toast.show('Invoice download started (demo)')}><Text style={s.btnText}>{tr('Download invoice')}</Text></Pressable></Card></>}
  </ScrollView>;
}
