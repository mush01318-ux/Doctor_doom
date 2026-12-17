import React, { useMemo, useState } from 'react';
import {
  Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';

interface Props {
  onBookAppointment: () => void;
}

type TabKey = 'home' | 'appointment' | 'medicines' | 'orders' | 'profile';

const SERVICES: Array<{
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  tab: TabKey;
}> = [
  { label: 'Book Appointment', icon: 'calendar-outline', tab: 'appointment' },
  { label: 'My Appointments', icon: 'calendar-clear-outline', tab: 'appointment' },
  { label: 'Order Medicine', icon: 'medical-outline', tab: 'medicines' },
  { label: 'My Orders', icon: 'bag-handle-outline', tab: 'orders' },
  { label: 'Live Lecture', icon: 'videocam-outline', tab: 'home' },
  { label: 'Prescriptions', icon: 'document-text-outline', tab: 'profile' },
  { label: 'Daily Activity', icon: 'pulse-outline', tab: 'profile' },
  { label: 'Safety Guide', icon: 'shield-checkmark-outline', tab: 'home' },
  { label: 'Useful Tools', icon: 'construct-outline', tab: 'home' },
];

const STAGES = ['Placed', 'Packed', 'Dispatched', 'On the Way', 'Delivered'];

const TABS: Array<{ key: TabKey; label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }> = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'appointment', label: 'Appointment', icon: 'calendar-outline' },
  { key: 'medicines', label: 'Medicines', icon: 'medical-outline' },
  { key: 'orders', label: 'My Orders', icon: 'bag-handle-outline' },
  { key: 'profile', label: 'Profile', icon: 'person-outline' },
];

// Converted from frontend/1.html (Patient Mobile Home Dashboard)
export default function PatientMobileHomeDashboard({ onBookAppointment }: Props) {
  const [tab, setTab] = useState<TabKey>('home');
  const [query, setQuery] = useState('');
  const [notice, setNotice] = useState('');
  const [stage, setStage] = useState(3); // "On the Way", as in sample
  const [guideOpen, setGuideOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [bellRead, setBellRead] = useState(false);

  const services = useMemo(
    () => SERVICES.filter((s) => s.label.toLowerCase().includes(query.trim().toLowerCase())),
    [query],
  );

  const openService = (label: string, target: TabKey) => {
    if (label === 'Book Appointment') {
      onBookAppointment();
      return;
    }
    setTab(target);
    setNotice(`${label} opened. Backend connection pending — showing local data.`);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.statusBar}>
          <Text style={styles.statusTime}>09:41</Text>
          <View style={styles.statusIcons}>
            <Ionicons name="cellular" size={16} color={colors.muted} />
            <Ionicons name="wifi" size={16} color={colors.muted} />
            <Ionicons name="battery-full" size={18} color={colors.muted} />
          </View>
        </View>

        <View style={styles.headerRow}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>AC</Text>
            </View>
            <View style={styles.onlineDot} />
          </View>
          <View style={styles.welcomeWrap}>
            <Text style={styles.welcomeSmall}>Welcome back,</Text>
            <Text style={styles.welcomeName}>Alex Carter</Text>
          </View>
          <Pressable
            style={styles.bellBtn}
            onPress={() => { setBellRead(true); setNotice('No new notifications.'); }}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Ionicons name="notifications-outline" size={22} color={colors.text} />
            {!bellRead && <View style={styles.bellDot} />}
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color={colors.muted} />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search doctors, medicines, guides..."
            placeholderTextColor={colors.faint}
          />
          {!!query && (
            <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Clear search">
              <Ionicons name="close-circle" size={20} color={colors.faint} />
            </Pressable>
          )}
        </View>

        {!!notice && <Text style={styles.notice}>{notice}</Text>}

        {tab !== 'home' && (
          <View style={styles.tabPanel}>
            <Text style={styles.tabPanelTitle}>
              {TABS.find((t) => t.key === tab)?.label}
            </Text>
            <Text style={styles.tabPanelText}>
              {tab === 'appointment' && 'Upcoming: Dr. Sarah Jenkins, Cardiology Clinic — Today, 2:30 PM. Tap Book Appointment below to schedule another visit.'}
              {tab === 'medicines' && 'Order #CF-8924 is out for delivery. Medicine catalogue connects with the backend.'}
              {tab === 'orders' && `Order #CF-8924 — 3 Prescribed Items, Total $42.50. Status: ${STAGES[stage]}.`}
              {tab === 'profile' && 'Alex Carter — prescriptions, daily activity and account settings will sync once the backend is connected.'}
            </Text>
            {tab === 'appointment' && (
              <Pressable style={styles.panelBtn} onPress={onBookAppointment} accessibilityRole="button">
                <Text style={styles.panelBtnText}>Book Appointment</Text>
              </Pressable>
            )}
          </View>
        )}

        <View style={styles.apptCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardKicker}>
              <Ionicons name="calendar-outline" size={14} color={colors.text} />  UPCOMING APPOINTMENT
            </Text>
            <View style={styles.confirmedPill}>
              <Text style={styles.confirmedText}>Confirmed</Text>
            </View>
          </View>
          <View style={styles.doctorRow}>
            <View style={styles.doctorAvatar}>
              <Text style={styles.doctorInitials}>SJ</Text>
            </View>
            <View>
              <Text style={styles.doctorName}>Dr. Sarah Jenkins</Text>
              <Text style={styles.doctorMeta}>Cardiology Clinic • Today, 2:30 PM</Text>
            </View>
          </View>
          {detailsOpen && (
            <Text style={styles.detailsText}>
              Token #14 · Please arrive 10 minutes early and bring your latest
              prescription and reports.
            </Text>
          )}
          <View style={styles.apptActions}>
            <Pressable style={styles.primaryBtn} onPress={() => setDetailsOpen((v) => !v)} accessibilityRole="button">
              <Text style={styles.primaryBtnText}>{detailsOpen ? 'Hide Details' : 'View Details'}</Text>
              <Ionicons name="chevron-forward" size={16} color="#fff" />
            </Pressable>
            <Pressable style={styles.secondaryBtn} onPress={onBookAppointment} accessibilityRole="button">
              <Text style={styles.secondaryBtnText}>Reschedule</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.orderCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.orderKicker}>
              <MaterialCommunityIcons name="truck-delivery-outline" size={15} color={colors.teal} />  MEDICINE ORDER STATUS
            </Text>
            <Text style={styles.orderStatus}>{stage >= 4 ? 'Delivered' : 'Out for Delivery'}</Text>
          </View>
          <View style={styles.orderRow}>
            <View>
              <Text style={styles.orderId}>Order #CF-8924</Text>
              <Text style={styles.orderMeta}>3 Prescribed Items • Total $42.50</Text>
            </View>
            <Pressable
              style={styles.trackBtn}
              onPress={() => {
                if (stage < 4) {
                  setStage(stage + 1);
                  setNotice(`Order #CF-8924: ${STAGES[stage + 1]}.`);
                } else {
                  setNotice('Order #CF-8924 has been delivered.');
                }
              }}
              accessibilityRole="button"
            >
              <Ionicons name="checkmark-circle-outline" size={16} color={colors.teal} />
              <Text style={styles.trackText}>Track Live</Text>
            </Pressable>
          </View>
          <View style={styles.stageBarRow}>
            {STAGES.map((s, i) => (
              <View key={s} style={[styles.stageBar, i <= stage && styles.stageBarDone]} />
            ))}
          </View>
          <View style={styles.stageLabelRow}>
            {STAGES.map((s, i) => (
              <Text key={s} style={[styles.stageLabel, i === stage && styles.stageLabelActive]}>{s}</Text>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>QUICK SERVICES</Text>
        <View style={styles.servicesGrid}>
          {services.map((s) => (
            <Pressable key={s.label} style={styles.serviceCard} onPress={() => openService(s.label, s.tab)} accessibilityRole="button">
              <View style={styles.serviceIconWrap}>
                <Ionicons name={s.icon} size={24} color={colors.primary} />
              </View>
              <Text style={styles.serviceLabel}>{s.label}</Text>
            </Pressable>
          ))}
          {services.length === 0 && (
            <Text style={styles.noResults}>No services match “{query}”.</Text>
          )}
        </View>

        <View style={styles.tipCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.tipKicker}>
              <Ionicons name="flash" size={14} color={colors.green} />  TODAY&apos;S HEALTH TIP
            </Text>
            <Text style={styles.tipUpdated}>Updated Daily</Text>
          </View>
          <View style={styles.tipRow}>
            <View style={styles.tipTextWrap}>
              <Text style={styles.tipTitle}>Stay Hydrated!</Text>
              <Text style={styles.tipBody}>
                Drinking 8-10 glasses of water daily boosts cognitive function,
                improves skin health, and speeds up clinical recovery.
              </Text>
              {guideOpen && (
                <Text style={styles.tipBody}>
                  Keep a bottle at your desk, drink a glass before each meal,
                  and increase intake on hot days or after exercise.
                </Text>
              )}
              <Pressable onPress={() => setGuideOpen((v) => !v)} accessibilityRole="button">
                <Text style={styles.guideLink}>{guideOpen ? 'Hide Guide' : 'Read Full Guide'} →</Text>
              </Pressable>
            </View>
            <Image
              source={{
                uri: 'https://uxmagic.blob.core.windows.net/public/agent-images/wellness-tip-1797293780814-ph4xsyf8bxo.png',
              }}
              style={styles.tipImage}
              resizeMode="cover"
            />
          </View>
        </View>

        <View style={styles.emergencyCard}>
          <Text style={styles.emergencyText}>
            CareFlow Pro is a secure clinical companion. This dashboard is
            designed for patient engagement. In case of emergency, please dial
            emergency services immediately.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable
              key={t.key}
              style={styles.bottomTab}
              onPress={() => { setTab(t.key); setNotice(''); }}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
            >
              <Ionicons name={t.icon} size={24} color={active ? colors.primary : colors.faint} />
              <Text style={[styles.bottomLabel, active && styles.bottomLabelActive]}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  statusBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusTime: { fontSize: 15, fontWeight: '600', color: colors.muted },
  statusIcons: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, gap: 14 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primaryLight, borderWidth: 2, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 17, fontWeight: '800', color: colors.text },
  onlineDot: { position: 'absolute', right: 2, bottom: 2, width: 13, height: 13, borderRadius: 7, backgroundColor: '#22c55e', borderWidth: 2, borderColor: '#fff' },
  welcomeWrap: { flex: 1 },
  welcomeSmall: { fontSize: 14, color: colors.muted },
  welcomeName: { fontSize: 21, fontWeight: '800', color: colors.text },
  bellBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.inputBg, alignItems: 'center', justifyContent: 'center' },
  bellDot: { position: 'absolute', top: 12, right: 13, width: 9, height: 9, borderRadius: 5, backgroundColor: colors.red },
  searchBox: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.inputBg, borderRadius: radius.md, paddingHorizontal: 16, marginTop: 20 },
  searchInput: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 15 },
  notice: { color: colors.teal, fontSize: 14, marginTop: 14 },
  tabPanel: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 18, marginTop: 18, ...shadow },
  tabPanelTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  tabPanelText: { fontSize: 14, lineHeight: 20, color: colors.muted, marginTop: 8 },
  panelBtn: { backgroundColor: colors.primary, borderRadius: radius.md, paddingVertical: 13, alignItems: 'center', marginTop: 14 },
  panelBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  apptCard: { backgroundColor: colors.primaryLight, borderRadius: radius.xl, padding: 20, marginTop: 22 },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardKicker: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5, color: colors.text },
  confirmedPill: { backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 5 },
  confirmedText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  doctorRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 16 },
  doctorAvatar: { width: 54, height: 54, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', ...shadow },
  doctorInitials: { fontSize: 16, fontWeight: '800', color: colors.primary },
  doctorName: { fontSize: 18, fontWeight: '800', color: colors.text },
  doctorMeta: { fontSize: 14, color: colors.muted, marginTop: 2 },
  detailsText: { fontSize: 14, lineHeight: 20, color: colors.muted, marginTop: 14 },
  apptActions: { flexDirection: 'row', gap: 12, marginTop: 18 },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: colors.primary, borderRadius: radius.pill, paddingHorizontal: 20, paddingVertical: 13 },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border, borderRadius: radius.pill, paddingHorizontal: 20, paddingVertical: 13 },
  secondaryBtnText: { color: colors.text, fontSize: 15, fontWeight: '600' },
  orderCard: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, padding: 20, marginTop: 18, ...shadow },
  orderKicker: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5, color: colors.teal },
  orderStatus: { fontSize: 14, fontWeight: '700', color: colors.teal },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, gap: 12 },
  orderId: { fontSize: 17, fontWeight: '800', color: colors.text },
  orderMeta: { fontSize: 13, color: colors.muted, marginTop: 3 },
  trackBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.tealLight, borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 9 },
  trackText: { fontSize: 13, fontWeight: '700', color: colors.teal },
  stageBarRow: { flexDirection: 'row', gap: 6, marginTop: 18 },
  stageBar: { flex: 1, height: 5, borderRadius: 3, backgroundColor: colors.inputBg },
  stageBarDone: { backgroundColor: colors.teal },
  stageLabelRow: { flexDirection: 'row', marginTop: 8 },
  stageLabel: { flex: 1, fontSize: 11, color: colors.faint },
  stageLabelActive: { color: colors.teal, fontWeight: '700' },
  sectionTitle: { fontSize: 13, fontWeight: '800', letterSpacing: 0.6, color: colors.muted, marginTop: 28, marginBottom: 14 },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  serviceCard: { width: '31%', flexGrow: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, paddingVertical: 18, paddingHorizontal: 8, alignItems: 'center', ...shadow },
  serviceIconWrap: { width: 52, height: 52, borderRadius: 26, backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  serviceLabel: { fontSize: 13, fontWeight: '600', color: colors.text, textAlign: 'center', marginTop: 10, lineHeight: 17 },
  noResults: { fontSize: 14, color: colors.muted, paddingVertical: 12 },
  tipCard: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: radius.xl, padding: 20, marginTop: 24, ...shadow },
  tipKicker: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5, color: colors.green },
  tipUpdated: { fontSize: 12, color: colors.faint },
  tipRow: { flexDirection: 'row', gap: 14, marginTop: 14 },
  tipTextWrap: { flex: 1 },
  tipTitle: { fontSize: 17, fontWeight: '800', color: colors.text },
  tipBody: { fontSize: 14, lineHeight: 20, color: colors.muted, marginTop: 8 },
  guideLink: { fontSize: 14, fontWeight: '700', color: colors.primary, marginTop: 12 },
  tipImage: { width: 92, height: 110, borderRadius: radius.md, backgroundColor: colors.primaryLight },
  emergencyCard: { backgroundColor: colors.inputBg, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 18, marginTop: 20 },
  emergencyText: { fontSize: 13, lineHeight: 19, color: colors.muted, textAlign: 'center' },
  bottomNav: { flexDirection: 'row', backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, paddingBottom: 18, paddingHorizontal: 6 },
  bottomTab: { flex: 1, alignItems: 'center', gap: 4 },
  bottomLabel: { fontSize: 11, color: colors.faint },
  bottomLabelActive: { color: colors.primary, fontWeight: '700' },
});
