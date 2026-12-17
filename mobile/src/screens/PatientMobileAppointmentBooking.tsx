import React, { useState } from 'react';
import {
  Image, KeyboardAvoidingView, Platform, Pressable, ScrollView,
  StyleSheet, Text, TextInput, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';

interface Props {
  onBack: () => void;
  onConfirmed: () => void;
}

const CLINICIANS = [
  { name: 'Dr. Sarah Jenkins', specialty: 'Cardiology', meta: 'MD, FACC · 12 Years Experience', rating: '4.9', reviews: '(240 verified reviews)' },
  { name: 'Dr. Marcus Vance', specialty: 'Pediatrics', meta: 'MD · 9 Years Experience', rating: '4.8', reviews: '(186 verified reviews)' },
  { name: 'Dr. Priya Nair', specialty: 'General Medicine', meta: 'MBBS, MD · 11 Years Experience', rating: '4.9', reviews: '(312 verified reviews)' },
];

const DAYS = [
  { dow: 'Mon', date: '11' },
  { dow: 'Tue', date: '12' },
  { dow: 'Wed', date: '13' },
  { dow: 'Thu', date: '14' },
  { dow: 'Fri', date: '15' },
  { dow: 'Sat', date: '16' },
];

const SLOTS = ['09:00 AM', '10:30 AM', '11:00 AM', '02:00 PM', '03:30 PM', '04:00 PM'];
const BOOKED = new Set(['04:00 PM']);

const REASONS = [
  'Routine Cardiovascular Checkup',
  'Chest Pain / Discomfort Evaluation',
  'Prescription Renewal',
  'Follow-up Consultation',
];

// Converted from frontend/2.html (Patient Mobile Appointment Booking)
export default function PatientMobileAppointmentBooking({ onBack, onConfirmed }: Props) {
  const [clinician, setClinician] = useState(0);
  const [day, setDay] = useState(1); // Tue 12, as in sample
  const [slot, setSlot] = useState('10:30 AM');
  const [weekOffset, setWeekOffset] = useState(0);
  const [name, setName] = useState('Alexander Mercer');
  const [reason, setReason] = useState(REASONS[0]);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const doctor = CLINICIANS[clinician];
  const chosenDay = DAYS[day];

  const confirm = () => {
    if (!name.trim()) { setError('Patient full name is required.'); return; }
    if (phone.replace(/\D/g, '').length < 10) { setError('Enter a valid contact phone number.'); return; }
    if (!slot) { setError('Select an available time slot.'); return; }
    setError('');
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <View style={styles.successWrap}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark" size={40} color="#fff" />
        </View>
        <Text style={styles.successTitle}>Appointment Confirmed</Text>
        <Text style={styles.successText}>
          {doctor.name} ({doctor.specialty}){'\n'}
          October {Number(chosenDay.date) + weekOffset * 7}, 2024 · {slot}{'\n'}
          Patient: {name.trim()}
        </Text>
        <Pressable style={styles.confirmBtn} onPress={onConfirmed} accessibilityRole="button">
          <Text style={styles.confirmBtnText}>Back to Home</Text>
        </Pressable>
        <Pressable
          style={styles.cancelBtn}
          onPress={() => setConfirmed(false)}
          accessibilityRole="button"
        >
          <Text style={styles.cancelBtnText}>Book Another</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={onBack} accessibilityRole="button" accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <View>
          <Text style={styles.headerTitle}>Book Appointment</Text>
          <Text style={styles.headerSub}>Secure clinic reservation in 3 steps</Text>
        </View>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.stepTitle}>1. SELECT CLINICIAN</Text>
        <Pressable
          style={styles.clinicianCard}
          onPress={() => setClinician((c) => (c + 1) % CLINICIANS.length)}
          accessibilityRole="button"
          accessibilityLabel="Change clinician"
        >
          <Image
            source={{
              uri: 'https://uxmagic.blob.core.windows.net/public/agent-images/doctor-avatar-1-1797289775640-n8aqbrfnu2e.png',
            }}
            style={styles.doctorPhoto}
            resizeMode="cover"
          />
          <View style={styles.clinicianInfo}>
            <View style={styles.clinicianTopRow}>
              <Text style={styles.doctorName}>{doctor.name}</Text>
              <View style={styles.specialtyPill}>
                <Text style={styles.specialtyText}>{doctor.specialty}</Text>
              </View>
            </View>
            <Text style={styles.doctorMeta}>{doctor.meta}</Text>
            <Text style={styles.rating}>
              <Ionicons name="star" size={14} color="#f59e0b" /> {doctor.rating}{' '}
              <Text style={styles.reviews}>{doctor.reviews}</Text>
            </Text>
            <Text style={styles.tapHint}>Tap card to change clinician</Text>
          </View>
        </Pressable>

        <Text style={styles.stepTitle}>2. CHOOSE DATE &amp; TIME</Text>
        <View style={styles.card}>
          <View style={styles.monthRow}>
            <Text style={styles.monthText}>October 2024</Text>
            <View style={styles.monthArrows}>
              <Pressable
                style={styles.arrowBtn}
                onPress={() => setWeekOffset((w) => Math.max(0, w - 1))}
                accessibilityRole="button"
                accessibilityLabel="Previous week"
              >
                <Ionicons name="arrow-back" size={17} color={colors.muted} />
              </Pressable>
              <Pressable
                style={styles.arrowBtn}
                onPress={() => setWeekOffset((w) => w + 1)}
                accessibilityRole="button"
                accessibilityLabel="Next week"
              >
                <Ionicons name="arrow-forward" size={17} color={colors.muted} />
              </Pressable>
            </View>
          </View>
          <View style={styles.dayRow}>
            {DAYS.map((d, i) => {
              const active = day === i;
              const disabled = i === 5 && weekOffset === 0;
              return (
                <Pressable
                  key={d.dow}
                  style={[styles.dayBox, active && styles.dayBoxActive, disabled && styles.dayBoxDisabled]}
                  onPress={() => !disabled && setDay(i)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active, disabled }}
                >
                  <Text style={[styles.dayDow, active && styles.dayTextActive]}>{d.dow}</Text>
                  <Text style={[styles.dayDate, active && styles.dayTextActive]}>
                    {Number(d.date) + weekOffset * 7}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.slotsLabel}>AVAILABLE SLOTS (TOMORROW)</Text>
          <View style={styles.slotGrid}>
            {SLOTS.map((s) => {
              const active = slot === s;
              const booked = BOOKED.has(s) && weekOffset === 0 && day === 1;
              return (
                <Pressable
                  key={s}
                  style={[styles.slotBox, active && styles.slotBoxActive, booked && styles.slotBoxBooked]}
                  onPress={() => !booked && setSlot(s)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active, disabled: booked }}
                >
                  <Text style={[styles.slotText, active && styles.slotTextActive, booked && styles.slotTextBooked]}>{s}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text style={styles.stepTitle}>3. PATIENT INFORMATION</Text>
        <View style={styles.card}>
          <Text style={styles.fieldLabel}>PATIENT FULL NAME</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={(v) => { setName(v); setError(''); }}
            placeholder="Patient full name"
            placeholderTextColor={colors.faint}
            autoComplete="name"
          />
          <Text style={styles.fieldLabel}>REASON FOR VISIT</Text>
          <Pressable style={styles.selectBox} onPress={() => setReasonOpen((v) => !v)} accessibilityRole="button">
            <Text style={styles.selectText}>{reason}</Text>
            <Ionicons name={reasonOpen ? 'chevron-up' : 'chevron-down'} size={18} color={colors.muted} />
          </Pressable>
          {reasonOpen && (
            <View style={styles.reasonList}>
              {REASONS.map((r) => (
                <Pressable
                  key={r}
                  style={styles.reasonItem}
                  onPress={() => { setReason(r); setReasonOpen(false); }}
                  accessibilityRole="button"
                >
                  <Text style={[styles.reasonText, r === reason && styles.reasonTextActive]}>{r}</Text>
                  {r === reason && <Ionicons name="checkmark" size={17} color={colors.primary} />}
                </Pressable>
              ))}
            </View>
          )}
          <Text style={styles.fieldLabel}>CONTACT PHONE NUMBER</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={(v) => { setPhone(v); setError(''); }}
            placeholder="+1 (555) 000-0000"
            placeholderTextColor={colors.faint}
            keyboardType="phone-pad"
            autoComplete="tel"
          />
        </View>

        <View style={styles.policyCard}>
          <Ionicons name="information-circle-outline" size={20} color={colors.amber} />
          <Text style={styles.policyText}>
            <Text style={styles.policyBold}>Cancellation Policy: </Text>
            Rescheduling or cancelling is permitted up to 4 hours before the
            appointment. Late actions may incur a clinic service fee.
          </Text>
        </View>

        {!!error && <Text style={styles.error}>{error}</Text>}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.cancelBtn} onPress={onBack} accessibilityRole="button">
          <Text style={styles.cancelBtnText}>Cancel</Text>
        </Pressable>
        <Pressable style={styles.confirmBtn} onPress={confirm} accessibilityRole="button">
          <Text style={styles.confirmBtnText}>Confirm Appointment</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 28 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 16, backgroundColor: colors.card, paddingHorizontal: 20, paddingTop: 52, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
  backBtn: { width: 46, height: 46, borderRadius: 23, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.text },
  headerSub: { fontSize: 13, color: colors.muted, marginTop: 2 },
  stepTitle: { fontSize: 14, fontWeight: '800', letterSpacing: 0.6, color: colors.muted, marginTop: 22, marginBottom: 12 },
  clinicianCard: { flexDirection: 'row', gap: 16, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, padding: 18, ...shadow },
  doctorPhoto: { width: 72, height: 72, borderRadius: radius.lg, backgroundColor: colors.primaryLight },
  clinicianInfo: { flex: 1 },
  clinicianTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  doctorName: { fontSize: 17, fontWeight: '800', color: colors.text, flexShrink: 1 },
  specialtyPill: { backgroundColor: colors.primaryLight, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  specialtyText: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  doctorMeta: { fontSize: 13, color: colors.muted, marginTop: 5 },
  rating: { fontSize: 14, fontWeight: '700', color: '#f59e0b', marginTop: 6 },
  reviews: { fontSize: 13, fontWeight: '400', color: colors.muted },
  tapHint: { fontSize: 11, color: colors.faint, marginTop: 6 },
  card: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, padding: 18, ...shadow },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  monthText: { fontSize: 16, fontWeight: '800', color: colors.text },
  monthArrows: { flexDirection: 'row', gap: 8 },
  arrowBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  dayRow: { flexDirection: 'row', gap: 8, marginTop: 16 },
  dayBox: { flex: 1, backgroundColor: colors.inputBg, borderRadius: radius.md, paddingVertical: 12, alignItems: 'center' },
  dayBoxActive: { backgroundColor: colors.primary },
  dayBoxDisabled: { opacity: 0.45 },
  dayDow: { fontSize: 12, color: colors.muted },
  dayDate: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 3 },
  dayTextActive: { color: colors.text },
  slotsLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5, color: colors.muted, marginTop: 22, marginBottom: 12 },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slotBox: { width: '31%', flexGrow: 1, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, paddingVertical: 14, alignItems: 'center', backgroundColor: colors.card },
  slotBoxActive: { backgroundColor: colors.primaryLight, borderColor: colors.primary, borderWidth: 2 },
  slotBoxBooked: { opacity: 0.45 },
  slotText: { fontSize: 14, fontWeight: '600', color: colors.text },
  slotTextActive: { fontWeight: '800' },
  slotTextBooked: { color: colors.faint },
  fieldLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5, color: colors.muted, marginTop: 14, marginBottom: 8 },
  input: { backgroundColor: colors.inputBg, borderRadius: radius.md, paddingHorizontal: 16, paddingVertical: 15, fontSize: 15, color: colors.text },
  selectBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: radius.md, paddingHorizontal: 16, paddingVertical: 15 },
  selectText: { fontSize: 15, color: colors.text, flexShrink: 1 },
  reasonList: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, marginTop: 8, overflow: 'hidden' },
  reasonItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border },
  reasonText: { fontSize: 14, color: colors.text, flexShrink: 1 },
  reasonTextActive: { fontWeight: '700', color: colors.primaryDark },
  policyCard: { flexDirection: 'row', gap: 10, backgroundColor: colors.amberBg, borderWidth: 1, borderColor: colors.amberBorder, borderRadius: radius.lg, padding: 16, marginTop: 20 },
  policyText: { flex: 1, fontSize: 13, lineHeight: 19, color: '#92400e' },
  policyBold: { fontWeight: '800' },
  error: { color: colors.red, fontSize: 14, textAlign: 'center', marginTop: 16 },
  footer: { flexDirection: 'row', gap: 14, backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 26 },
  cancelBtn: { backgroundColor: colors.inputBg, borderRadius: radius.lg, paddingVertical: 17, paddingHorizontal: 26, alignItems: 'center', justifyContent: 'center' },
  cancelBtnText: { fontSize: 15, fontWeight: '700', color: colors.text },
  confirmBtn: { flex: 1, backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: 17, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', ...shadow },
  confirmBtnText: { fontSize: 15, fontWeight: '700', color: colors.text },
  successWrap: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, gap: 14 },
  successIcon: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  successTitle: { fontSize: 24, fontWeight: '800', color: colors.text },
  successText: { fontSize: 15, lineHeight: 23, color: colors.muted, textAlign: 'center' },
});
