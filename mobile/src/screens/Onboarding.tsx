import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme';
import { Btn, Card, Toast, s, useToast } from '../components/common';
import { setLang, tr, useLang, type Lang } from '../i18n';
import type { Navigate } from '../navigation';

// First-login onboarding guide: feature intro, profile capture, language and
// biometric choices. Local-state mock — profile persists in AsyncStorage and
// is reflected in Profile; backend profile sync later. Shown once after
// first OTP login; replayable from Settings.
export const ONBOARDED_KEY = 'careflow_onboarded';
export const PROFILE_KEY = 'careflow_profile';

const FEATURES = [
  { icon: 'calendar', title: 'Appointments', sub: 'Book and manage clinic visits' },
  { icon: 'medkit', title: 'Medicine Store', sub: 'Order medicines and track delivery' },
  { icon: 'videocam', title: 'Live Lectures', sub: 'Join live sessions with your clinic team' },
  { icon: 'chatbubble-ellipses', title: 'Raise Query with Staff', sub: 'Message the clinic support team' },
  { icon: 'newspaper', title: 'Feed', sub: 'Health tips and clinic updates' },
];
const BLOOD = ['O-Positive', 'O-Negative', 'A-Positive', 'A-Negative', 'B-Positive', 'B-Negative', 'AB-Positive', 'AB-Negative'];
const GENDERS = ['Female', 'Male', 'Other', 'Prefer not to say'];

export default function Onboarding({ navigate, onComplete }: {
  navigate: Navigate;
  /** Called after finishing/skipping — App starts the coach-mark guide once. */
  onComplete?: () => void;
}) {
  const lang = useLang();
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Alex Carter');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [blood, setBlood] = useState('O-Positive');
  const [allergies, setAllergies] = useState('');
  const [history, setHistory] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [biometric, setBiometric] = useState(true);
  const steps = 4;

  const finish = async (save: boolean) => {
    try {
      if (save) {
        await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify({
          name: name.trim() || 'Alex Carter', dob, gender, bloodGroup: blood,
          allergies: allergies.split(',').map(x => x.trim()).filter(Boolean),
          medicalHistory: history.split(',').map(x => x.trim()).filter(Boolean),
          emergencyName: emergencyName.trim(), emergencyPhone: emergencyPhone.trim(),
          biometric,
        }));
      }
      await AsyncStorage.setItem(ONBOARDED_KEY, '1');
    } catch { /* storage unavailable: continue to Home */ }
    toast.show(save ? 'Profile saved — welcome to CareFlow' : 'Welcome to CareFlow');
    navigate('home');
    onComplete?.();
  };

  const chips = (options: string[], value: string, set: (v: string) => void) => (
    <View style={st.wrap}>
      {options.map(o => (
        <Pressable key={o} onPress={() => set(o)} style={[st.chip, value === o && st.chipOn]}>
          <Text style={[st.chipText, value === o && { color: '#fff' }]}>{tr(o)}</Text>
        </Pressable>
      ))}
    </View>
  );

  return <ScrollView style={s.page} contentContainerStyle={s.content}>
    <View style={s.between}>
      <Text style={s.small}>{tr('Step')} {step + 1} / {steps}</Text>
      <Pressable onPress={() => finish(false)}><Text style={{ color: colors.primary, fontWeight: '800' }}>{tr('Skip')}</Text></Pressable>
    </View>
    <View style={st.dots} accessibilityLabel="Onboarding progress">
      {Array.from({ length: steps }).map((_, i) => (
        <View key={i} style={[st.dot, i === step && st.dotOn]} />
      ))}
    </View>
    <Toast msg={toast.msg} />

    {step === 0 && (<>
      <Text style={st.title}>{tr('Welcome to CareFlow')}</Text>
      <Text style={s.muted}>{tr('Your clinic, medicines and health records in one place. Here is what you can do:')}</Text>
      {FEATURES.map(f => (
        <Card key={f.title}>
          <View style={s.row}>
            <View style={st.icon}><Ionicons name={f.icon} size={20} color={colors.primary} /></View>
            <View style={{ flex: 1 }}>
              <Text style={[s.body, { fontWeight: '800' }]}>{tr(f.title)}</Text>
              <Text style={s.small}>{tr(f.sub)}</Text>
            </View>
          </View>
        </Card>
      ))}
    </>)}

    {step === 1 && (<>
      <Text style={st.title}>{tr('Your Preferences')}</Text>
      <Text style={s.muted}>{tr('Choose your language and how you unlock the app.')}</Text>
      <Card>
        <Text style={s.label}>{tr('App Language')}</Text>
        <View style={s.row}>
          {(['EN', 'HI'] as Lang[]).map(n => (
            <Pressable key={n} onPress={() => setLang(n)} style={[st.langBtn, lang === n && st.chipOn]}>
              <Text style={[st.chipText, lang === n && { color: '#fff' }]}>{n === 'EN' ? 'English' : 'हिन्दी'}</Text>
            </Pressable>
          ))}
        </View>
        <View style={s.between}>
          <View style={{ flex: 1 }}>
            <Text style={[s.body, { fontWeight: '700' }]}>{tr('Face ID / Fingerprint')}</Text>
            <Text style={s.small}>{tr(biometric ? 'Use biometrics to unlock the app' : 'Off: opens with existing session, no biometric gate')}</Text>
          </View>
          <Switch value={biometric} onValueChange={setBiometric}
            trackColor={{ true: colors.teal, false: colors.border }} thumbColor="#fff" />
        </View>
      </Card>
    </>)}

    {step === 2 && (<>
      <Text style={st.title}>{tr('Your Profile')}</Text>
      <Text style={s.muted}>{tr('This helps your clinic team care for you. You can update it later.')}</Text>
      <Card>
        <Text style={s.label}>{tr('Full Name')}</Text>
        <TextInput value={name} onChangeText={setName} placeholder={tr('Full Name')} placeholderTextColor={colors.faint} style={s.input} />
        <Text style={s.label}>{tr('Date of Birth')}</Text>
        <TextInput value={dob} onChangeText={setDob} placeholder="YYYY-MM-DD" placeholderTextColor={colors.faint} style={s.input} />
        <Text style={s.label}>{tr('Gender')}</Text>
        {chips(GENDERS, gender, setGender)}
        <Text style={s.label}>{tr('Blood Group')}</Text>
        {chips(BLOOD, blood, setBlood)}
      </Card>
    </>)}

    {step === 3 && (<>
      <Text style={st.title}>{tr('Health & Emergency')}</Text>
      <Text style={s.muted}>{tr('Allergies and history appear in your Profile. Separate entries with commas.')}</Text>
      <Card>
        <Text style={s.label}>{tr('Allergies')}</Text>
        <TextInput value={allergies} onChangeText={setAllergies} placeholder="e.g. Penicillin, Peanuts" placeholderTextColor={colors.faint} style={s.input} />
        <Text style={s.label}>{tr('Medical History')}</Text>
        <TextInput value={history} onChangeText={setHistory} placeholder="e.g. Rheumatoid Arthritis, Knee Osteoarthritis" placeholderTextColor={colors.faint} style={s.input} />
        <Text style={s.label}>{tr('Emergency Contact Name')}</Text>
        <TextInput value={emergencyName} onChangeText={setEmergencyName} placeholder={tr('Emergency Contact Name')} placeholderTextColor={colors.faint} style={s.input} />
        <Text style={s.label}>{tr('Emergency Contact Phone')}</Text>
        <TextInput value={emergencyPhone} onChangeText={setEmergencyPhone} placeholder={tr('Emergency Contact Phone')} placeholderTextColor={colors.faint} style={s.input} keyboardType="phone-pad" />
      </Card>
    </>)}

    <View style={s.row}>
      {step > 0 ? <Btn label="Back" outline onPress={() => setStep(step - 1)} /> : null}
      {step < steps - 1
        ? <Btn label="Next" onPress={() => setStep(step + 1)} />
        : <Btn label="Finish" onPress={() => finish(true)} />}
    </View>
  </ScrollView>;
}
const st = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  dotOn: { width: 24, backgroundColor: colors.primary },
  icon: { width: 42, height: 42, borderRadius: 21, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: '#fff' },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 12, fontWeight: '700', color: colors.text },
  langBtn: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingVertical: 11, alignItems: 'center', backgroundColor: '#fff' },
});
