import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors } from '../theme';
// Quantity stepper: white background, blue border and blue contents.
// Decreasing to 0 removes the item / returns the Add button.
export default function QtyStepper({ qty, onChange }: { qty: number; onChange: (q: number) => void }) {
  const btn = { width: 28, height: 28, borderRadius: 14, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' } as const;
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#fff',
    borderWidth: 1, borderColor: colors.primary, borderRadius: 999, padding: 4 }}>
    <Pressable accessibilityLabel="Decrease quantity" onPress={() => onChange(qty - 1)} style={btn}>
      <Text style={{ fontWeight: '800', color: colors.primary }}>−</Text></Pressable>
    <Text style={{ fontWeight: '800', minWidth: 20, textAlign: 'center', color: colors.primary }}>{qty}</Text>
    <Pressable accessibilityLabel="Increase quantity" onPress={() => onChange(qty + 1)} style={btn}>
      <Text style={{ fontWeight: '800', color: colors.primary }}>+</Text></Pressable>
  </View>;
}
