import React from 'react'; import { Text, View } from 'react-native';
import type { MedicineStamp as Stamp } from '../utils/orderStore';
const TONE: Record<Stamp,{bg:string;fg:string}> = { Rx:{bg:'#fee2e2',fg:'#b91c1c'}, Specific:{bg:'#fef3c7',fg:'#92400e'}, OTC:{bg:'#dcfce7',fg:'#166534'} };
export default function MedicineStamp({ stamp }: { stamp: Stamp }) {
  const t = TONE[stamp];
  return <View style={{ backgroundColor:t.bg, borderRadius:999, paddingHorizontal:8, paddingVertical:2 }}><Text style={{ color:t.fg, fontSize:10, fontWeight:'800' }}>{stamp}</Text></View>;
}
