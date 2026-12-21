import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, radius, shadow } from '../theme';
import type { ScreenKey } from '../navigation';
import { tr, useLang } from '../i18n';

// Visual coach-mark guide: App.tsx owns the step state, navigates to each
// step's real screen, and passes `guideHighlight` down so the target control
// gets a pulsing ring (GuideHighlight below) while this overlay shows the
// tooltip card (Next/Back/Skip + progress) over a light dim that blocks
// stray taps. No measure/spotlight cut-out — the ring + arrow + "look for"
// chip point at the actual control. Shown once after first-login onboarding;
// replayable from Settings > Replay Guide.
export const GUIDE_SEEN_KEY = 'careflow_guide_seen';

export type GuideHighlightId =
  | 'allergies' | 'history' | 'booking' | 'add-to-cart' | 'raise-query' | 'join-live';

export type GuideStep = {
  screen: ScreenKey;
  highlight: GuideHighlightId;
  icon: string;
  title: string;   // EN phrase, translated via tr()
  body: string;    // EN phrase, translated via tr()
  target: string;  // EN "look for" label, translated via tr()
  cardAt: 'top' | 'bottom'; // keep the card away from the highlighted control
};

export const GUIDE_STEPS: GuideStep[] = [
  {
    screen: 'profile', highlight: 'allergies', icon: 'alert-circle', cardAt: 'top',
    title: 'Add your allergies',
    body: 'In Profile, tap Active Allergies, choose Mild, Moderate or Severe, type the allergy and tap Add. Your clinic team sees this before prescribing.',
    target: 'Active Allergies row',
  },
  {
    screen: 'profile', highlight: 'history', icon: 'pulse', cardAt: 'top',
    title: 'Add your medical history',
    body: 'Tap Medical History, enter a condition and a short detail (for example the year), then tap Add. Remove any entry with the × on its row.',
    target: 'Medical History row',
  },
  {
    screen: 'appointments', highlight: 'booking', icon: 'calendar', cardAt: 'bottom',
    title: 'Book an appointment',
    body: 'Tap New Appointment, pick your clinician, choose a day and an available time slot, add your details and Confirm Appointment.',
    target: 'New Appointment button',
  },
  {
    screen: 'medicine-store', highlight: 'add-to-cart', icon: 'medkit', cardAt: 'bottom',
    title: 'Order medicines',
    body: 'Tap Add to Cart on any medicine. Prescription items are checked at checkout, and My Orders (top right) tracks delivery.',
    target: 'Add to Cart button',
  },
  {
    screen: 'query', highlight: 'raise-query', icon: 'chatbubble-ellipses', cardAt: 'bottom',
    title: 'Raise a query with staff',
    body: 'Pick a category, add a subject and message, then Submit Query. Staff replies appear in My Queries below.',
    target: 'New Query form',
  },
  {
    screen: 'lecture', highlight: 'join-live', icon: 'videocam', cardAt: 'bottom',
    title: 'Join a live lecture',
    body: 'Tap Join Live on a session that is live now, or Remind Me on upcoming lectures so you do not miss them.',
    target: 'Join Live button',
  },
];

export async function hasSeenGuide(): Promise<boolean> {
  try { return (await AsyncStorage.getItem(GUIDE_SEEN_KEY)) === '1'; }
  catch { return false; }
}
export function markGuideSeen(): void {
  AsyncStorage.setItem(GUIDE_SEEN_KEY, '1').catch(() => undefined);
}

/**
 * Wraps a control; when `active`, draws a pulsing ring around it without
 * changing layout (absolute overlay, touches pass through to the control).
 */
export function GuideHighlight({ active, children, ringRadius = radius.lg }: {
  active?: boolean; children: React.ReactNode; ringRadius?: number;
}) {
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!active) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 0.25, duration: 650, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 650, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [active, pulse]);
  return <View>
    {children}
    {active ? <Animated.View pointerEvents="none" style={[st.ring, { borderRadius: ringRadius, opacity: pulse }]} /> : null}
  </View>;
}

export function CoachMarkGuide({ step, onNext, onBack, onSkip }: {
  step: number; onNext: () => void; onBack: () => void; onSkip: () => void;
}) {
  useLang();
  const current = GUIDE_STEPS[step];
  const last = step === GUIDE_STEPS.length - 1;
  if (!current) return null;
  return <View style={[st.backdrop, current.cardAt === 'top' ? st.atTop : st.atBottom]}
    accessibilityLabel={tr('App guide')}>
    <View style={st.card}>
      {current.cardAt === 'bottom'
        ? <View style={[st.arrow, st.arrowUp]} /> : null}
      <View style={st.headRow}>
        <View style={st.icon}><Ionicons name={current.icon} size={20} color={colors.primary} /></View>
        <Text style={st.title}>{tr(current.title)}</Text>
        <Pressable onPress={onSkip} accessibilityLabel={tr('Skip guide')} hitSlop={8}>
          <Text style={st.skip}>{tr('Skip')}</Text>
        </Pressable>
      </View>
      <Text style={st.body}>{tr(current.body)}</Text>
      <View style={st.targetChip}>
        <Ionicons name="locate-outline" size={14} color={colors.primary} />
        <Text style={st.targetText}>{tr('Look for')}: {tr(current.target)}</Text>
      </View>
      <View style={st.footRow}>
        <View>
          <View style={st.dots}>
            {GUIDE_STEPS.map((g, i) => <View key={g.highlight} style={[st.dot, i === step && st.dotOn]} />)}
          </View>
          <Text style={st.counter}>{tr('Step')} {step + 1} / {GUIDE_STEPS.length}</Text>
        </View>
        <View style={st.btnRow}>
          {step > 0 ? <Pressable onPress={onBack} style={[st.btn, st.btnOutline]} accessibilityLabel={tr('Back')}>
            <Text style={[st.btnText, { color: colors.primary }]}>{tr('Back')}</Text></Pressable> : null}
          <Pressable onPress={onNext} style={st.btn} accessibilityLabel={tr(last ? 'Finish' : 'Next')}>
            <Text style={st.btnText}>{tr(last ? 'Finish' : 'Next')}</Text>
            <Ionicons name={last ? 'checkmark' : 'chevron-forward'} size={16} color="#fff" />
          </Pressable>
        </View>
      </View>
      {current.cardAt === 'top'
        ? <View style={[st.arrow, st.arrowDown]} /> : null}
    </View>
  </View>;
}

const st = StyleSheet.create({
  ring: {
    position: 'absolute', top: -5, left: -5, right: -5, bottom: -5,
    borderWidth: 3, borderColor: colors.primary,
    backgroundColor: 'rgba(2,132,199,0.08)',
  },
  backdrop: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(15,23,42,0.35)', paddingHorizontal: 16, zIndex: 50, elevation: 50,
  },
  atTop: { justifyContent: 'flex-start', paddingTop: 56 },
  atBottom: { justifyContent: 'flex-end', paddingBottom: 96 },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, padding: 16, gap: 10, ...shadow,
  },
  arrow: {
    position: 'absolute', left: 36, width: 16, height: 16,
    backgroundColor: colors.card, transform: [{ rotate: '45deg' }],
  },
  arrowUp: { top: -8, borderTopWidth: 1, borderLeftWidth: 1, borderColor: colors.border },
  arrowDown: { bottom: -8, borderBottomWidth: 1, borderRightWidth: 1, borderColor: colors.border },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, fontSize: 16, fontWeight: '800', color: colors.text },
  skip: { fontSize: 13, fontWeight: '800', color: colors.muted },
  body: { fontSize: 13.5, lineHeight: 19, color: colors.muted },
  targetChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5,
  },
  targetText: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  footRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 },
  dots: { flexDirection: 'row', gap: 5, marginBottom: 4 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.border },
  dotOn: { width: 20, backgroundColor: colors.primary },
  counter: { fontSize: 11, color: colors.faint, fontWeight: '700' },
  btnRow: { flexDirection: 'row', gap: 8 },
  btn: {
    flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary,
    borderRadius: radius.md, paddingHorizontal: 18, paddingVertical: 11,
  },
  btnOutline: { backgroundColor: '#fff', borderWidth: 1.5, borderColor: colors.primary },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
