import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { colors } from '../theme'; import { Card, Header, Pill, Toast, s, useToast } from '../components/common';
import DigiLockerImport from '../components/DigiLockerImport';
import type { Navigate } from '../navigation'; import { useLang } from '../i18n';
// Full phone screen like Reports. No ready X: removal needs Manage + reason +
// validating document, entry stays visible pending staff verification.
type Entry={name:string;detail:string;status:string;doc?:string};
const SEED:Record<string,Entry[]>={allergies:[{name:'Penicillin',detail:'Severe',status:'Verified',doc:'Allergy report 2023.pdf'}],
 history:[{name:'Hypertension',detail:'Since 2022',status:'Verified',doc:'Discharge summary.pdf'}]};
export default function ClinicalList({kind,navigate}:{kind:'allergies'|'history';navigate:Navigate}){
  useLang(); const toast=useToast(); const [items,setItems]=useState(SEED[kind]); const [manage,setManage]=useState(false);
  const [name,setName]=useState(''); const [doc,setDoc]=useState(''); const [reason,setReason]=useState('');
  const title=kind==='allergies'?'Active Allergies':'Medical History';
  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <Header onBack={()=>navigate('profile')} title={title}/><Toast msg={toast.msg}/>
    {items.map(e=><Card key={e.name}><View style={s.between}><View style={{flex:1}}>
      <Text style={[s.body,{fontWeight:'800'}]}>{e.name}</Text><Text style={s.small}>{e.detail}{e.doc?` • ${e.doc}`:''}</Text></View>
      <Pill label={e.status} tone={e.status==='Verified'?'green':'amber'}/></View>
      {manage && e.status!=='Removal pending staff verification' && <Pressable onPress={()=>{
        if(!reason.trim()||!doc.trim()){toast.show('Reason + validating document required');return;}
        setItems(items.map(x=>x.name===e.name?{...x,status:'Removal pending staff verification',doc}:x)); toast.show('Removal requested — entry stays visible until staff verify');}}>
        <Text style={{color:colors.red,fontWeight:'700'}}>Request removal</Text></Pressable>}
    </Card>)}
    <Pressable style={s.btn} onPress={()=>setManage(!manage)}><Text style={s.btnText}>{manage?'Done':'Manage'}</Text></Pressable>
    {manage && <Card><Text style={s.h2}>Add / validating document</Text>
      <TextInput value={name} onChangeText={setName} placeholder="Name" style={{borderWidth:1,borderColor:colors.border,borderRadius:10,padding:10}}/>
      <TextInput value={reason} onChangeText={setReason} placeholder="Reason (for removal)" style={{borderWidth:1,borderColor:colors.border,borderRadius:10,padding:10}}/>
      <TextInput value={doc} onChangeText={setDoc} placeholder="Validating document (report etc.)" style={{borderWidth:1,borderColor:colors.border,borderRadius:10,padding:10}}/>
      <DigiLockerImport onImport={n=>setDoc(n)}/>
      <Pressable style={s.btn} onPress={()=>{ if(!name.trim()){toast.show('Enter a name');return;}
        setItems([...items,{name:name.trim(),detail:'Added by you',status:doc?'Document submitted — pending verification':'Pending validating document',doc:doc||undefined}]); setName(''); }}>
        <Text style={s.btnText}>Add</Text></Pressable></Card>}
  </ScrollView>;
}
