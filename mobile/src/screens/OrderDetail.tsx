import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import MedicineStamp from '../components/MedicineStamp';
import type { Navigate } from '../navigation'; import { tr, useLang } from '../i18n';
export const ORDERS=[
 {id:'CF-8924',status:'Out for delivery',items:[{name:'Paracetamol 500mg',qty:1,price:60,stamp:'OTC' as const},{name:'Vitamin D3 1000 IU',qty:1,price:125,stamp:'Specific' as const}]},
 {id:'CF-8910',status:'Delivered',items:[{name:'Lipitor 10mg Tablets',qty:1,price:245,stamp:'Rx' as const}]},
 {id:'CF-8895',status:'Delivered',items:[{name:'Vitamin C 500mg',qty:2,price:99,stamp:'OTC' as const}]}];
let current=ORDERS[0]; export const openOrder=(o:typeof ORDERS[0])=>{current=o;};
export default function OrderDetail({navigate,statusOnly}:{navigate:Navigate;statusOnly?:boolean}){
  useLang(); const toast=useToast(); const o=current; const total=o.items.reduce((a,i)=>a+i.qty*i.price,0);
  const stages=['Placed','Packed','Shipped','Out for delivery','Delivered'];
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={()=>navigate(statusOnly?'home':'orders')} title={statusOnly?'Medicine Order Status':tr('Order Details')}/>
    <Toast msg={toast.msg}/>
    <Card><View style={s.between}><Text style={[s.body,{fontWeight:'800'}]}>#{o.id}</Text><Pill label={o.status} tone="amber"/></View>
      {stages.map(st=><Text key={st} style={s.muted}>{stages.indexOf(st)<=stages.indexOf(o.status)?'●':'○'} {st}</Text>)}</Card>
    {!statusOnly && <><Card><Text style={s.h2}>{tr('Items')}</Text>
      {o.items.map(i=><View key={i.name} style={s.between}><Text style={{flex:1}}>{i.name} × {i.qty}</Text>
        <View style={[s.row,{gap:8}]}><Text style={{fontWeight:'800'}}>₹{i.price*i.qty}</Text><MedicineStamp stamp={i.stamp}/></View></View>)}
      <View style={s.between}><Text style={{fontWeight:'800'}}>Total</Text><Text style={{fontWeight:'800'}}>₹{total}</Text></View>
      <Text style={s.muted}>MG Road, Bengaluru, Karnataka 560001</Text>
      <Pressable style={s.btn} onPress={()=>toast.show('Invoice download started (demo)')}><Text style={s.btnText}>{tr('Download invoice')}</Text></Pressable></Card></>}
  </ScrollView>;
}
