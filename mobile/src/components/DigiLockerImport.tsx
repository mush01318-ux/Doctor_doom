import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors } from '../theme'; import { tr, useLang } from '../i18n';
// Mock DigiLocker import: no credentials/API. Real OAuth flow is an alp feature, approval needed.
export default function DigiLockerImport({ onImport }: { onImport: (name: string) => void }) {
  useLang(); const [open,setOpen]=useState(false); const [consent,setConsent]=useState(false); const [type,setType]=useState('Lab report');
  const types=['Lab report','X-Ray / Scan report','Prescription','Discharge summary','Vaccination certificate','Other medical document'];
  return <View style={{ gap:8 }}>
    <Pressable onPress={()=>setOpen(!open)} style={{ borderWidth:1,borderColor:colors.primary,borderRadius:12,padding:12,alignItems:'center' }}>
      <Text style={{ color:colors.primary,fontWeight:'800' }}>{tr('Import from DigiLocker')}</Text></Pressable>
    {open && <View style={{ gap:8 }}>
      {types.map(t=><Pressable key={t} onPress={()=>setType(t)}><Text style={{ fontWeight:type===t?'800':'400',color:colors.text }}>{type===t?'● ':'○ '}{tr(t)}</Text></Pressable>)}
      <Pressable onPress={()=>setConsent(!consent)}><Text style={{ color:colors.text }}>{consent?'☑':'☐'} {tr('Consent & Import (Demo)')}</Text></Pressable>
      <Pressable disabled={!consent} onPress={()=>{ onImport(`${type} (DigiLocker)`); setOpen(false); }}
        style={{ backgroundColor:consent?colors.primary:colors.faint,borderRadius:12,padding:12,alignItems:'center' }}>
        <Text style={{ color:'#fff',fontWeight:'800' }}>{tr('Import from DigiLocker')}</Text></Pressable>
    </View>}
  </View>;
}
