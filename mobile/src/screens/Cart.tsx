import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { colors } from '../theme'; import { Card, Header, Toast, s, useToast } from '../components/common';
import MedicineStamp from '../components/MedicineStamp';
import { cartTotals, clearCart, readCart, setQty, subscribeCart } from '../utils/cartStore';
import type { Navigate } from '../navigation'; import { tr, useLang } from '../i18n';
export default function Cart({ navigate }: { navigate: Navigate }) {
  useLang(); const toast=useToast(); const [,force]=useState(0);
  useEffect(()=>subscribeCart(()=>force(x=>x+1)),[]);
  const items=readCart(); const {total}=cartTotals(items); const delivery=items.length&&total<499?49:0;
  const hasRx=items.some(i=>i.stamp==='Rx'); const [rxDoc,setRxDoc]=useState('');
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={()=>navigate('medicine-store')} title={tr('Cart')} />
    <Toast msg={toast.msg} />
    {!items.length ? <Card><Text style={s.h2}>{tr('Your cart is empty')}</Text>
      <Pressable style={s.btn} onPress={()=>navigate('medicine-store')}><Text style={s.btnText}>{tr('Browse medicines')}</Text></Pressable></Card>
    : <>{items.map(i=><Card key={i.id}>
        <View style={s.between}><View style={{flex:1}}><Text style={[s.body,{fontWeight:'800'}]}>{i.name}</Text><Text style={s.small}>{i.detail}</Text></View>
        <View style={[s.row,{gap:8}]}><Text style={{fontWeight:'800'}}>₹{i.price*i.qty}</Text><MedicineStamp stamp={i.stamp}/></View></View>
        <View style={s.between}><View style={[s.row,{gap:14}]}>
          <Pressable onPress={()=>setQty(i.id,i.qty-1)}><Text style={{fontSize:18,fontWeight:'800'}}>−</Text></Pressable>
          <Text style={{fontWeight:'800'}}>{i.qty}</Text>
          <Pressable onPress={()=>setQty(i.id,i.qty+1)}><Text style={{fontSize:18,fontWeight:'800'}}>+</Text></Pressable></View>
          <Pressable onPress={()=>Alert.alert('Remove item?',i.name,[{text:tr('Keep')},{text:'Remove',style:'destructive',onPress:()=>setQty(i.id,0)}])}>
            <Text style={{color:colors.red,fontWeight:'700'}}>Remove</Text></Pressable></View>
      </Card>)}
      {hasRx && <Card><Text style={[s.body,{fontWeight:'800'}]}>Prescription required — upload at cart/checkout</Text>
        <Pressable onPress={()=>{setRxDoc('prescription.pdf');toast.show('Prescription uploaded — pending verification');}}>
          <Text style={{color:colors.primary,fontWeight:'700'}}>{rxDoc||'Upload prescription'}</Text></Pressable></Card>}
      <Card><Text style={s.h2}>{tr('Bill summary')}</Text>
        <View style={s.between}><Text style={s.muted}>{tr('Subtotal')}</Text><Text>₹{total}</Text></View>
        <View style={s.between}><Text style={s.muted}>{tr('Delivery')}</Text><Text>{delivery?`₹${delivery}`:'Free'}</Text></View>
        <View style={s.between}><Text style={{fontWeight:'800'}}>Total</Text><Text style={{fontWeight:'800'}}>₹{total+delivery}</Text></View>
        <Pressable style={s.btn} onPress={()=>{ if(hasRx&&!rxDoc){toast.show('Upload prescription first');return;} clearCart(); toast.show('Order placed (demo)'); navigate('orders'); }}>
          <Text style={s.btnText}>{tr('Checkout')}</Text></Pressable></Card></>}
  </ScrollView>;
}
