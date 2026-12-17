import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, radius, shadow } from '../theme';

interface Props {
  onGetStarted: () => void;
}

// Converted from frontend/5.html (Patient Mobile Splash Screen)
export default function SplashScreen({ onGetStarted }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.statusBar}>
        <Text style={styles.statusTime}>09:41</Text>
        <View style={styles.statusIcons}>
          <Ionicons name="cellular" size={16} color={colors.muted} />
          <Ionicons name="wifi" size={16} color={colors.muted} />
          <Ionicons name="battery-full" size={18} color={colors.muted} />
        </View>
      </View>

      <View style={styles.logoRow}>
        <View style={styles.logoBadge}>
          <MaterialCommunityIcons name="pulse" size={26} color="#fff" />
        </View>
        <Text style={styles.logoText}>
          CareFlow <Text style={styles.logoPro}>Pro</Text>
        </Text>
      </View>

      <View style={styles.heroWrap}>
        <Image
          source={{
            uri: 'https://uxmagic.blob.core.windows.net/public/agent-images/splash-hero-1797290650402-45hmmfvx8s.png',
          }}
          style={styles.hero}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.title}>Your Trusted{'\n'}Clinical Companion</Text>
      <Text style={styles.subtitle}>
        Book appointments, order prescriptions, track health metrics, and
        connect with your clinic seamlessly.
      </Text>

      <View style={styles.spacer} />
      <View style={styles.pageDot} />

      <Pressable
        style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        onPress={onGetStarted}
        accessibilityRole="button"
      >
        <Text style={styles.ctaText}>Get Started</Text>
        <Ionicons name="arrow-forward" size={20} color={colors.text} />
      </Pressable>

      <View style={styles.footer}>
        <Ionicons name="shield-checkmark-outline" size={15} color={colors.muted} />
        <Text style={styles.footerText}>Secured by CareFlow Clinical Systems</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 24, paddingTop: 12, paddingBottom: 28 },
  statusBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 },
  statusTime: { fontSize: 15, fontWeight: '600', color: colors.muted },
  statusIcons: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  logoBadge: { width: 46, height: 46, borderRadius: 14, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', ...shadow },
  logoText: { fontSize: 28, fontWeight: '800', color: colors.text },
  logoPro: { color: colors.primary },
  heroWrap: { alignItems: 'center', marginVertical: 28 },
  hero: { width: 300, height: 300, borderRadius: 150, backgroundColor: colors.primaryLight },
  title: { fontSize: 32, lineHeight: 40, fontWeight: '800', color: colors.text, textAlign: 'center' },
  subtitle: { fontSize: 16, lineHeight: 24, color: colors.muted, textAlign: 'center', marginTop: 16, paddingHorizontal: 12 },
  spacer: { flex: 1 },
  pageDot: { width: 34, height: 6, borderRadius: radius.pill, backgroundColor: colors.primary, alignSelf: 'center', marginBottom: 28 },
  cta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: colors.primary, borderRadius: radius.lg, paddingVertical: 18, ...shadow },
  ctaPressed: { backgroundColor: colors.primaryDark },
  ctaText: { fontSize: 17, fontWeight: '700', color: colors.text },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 22 },
  footerText: { fontSize: 13, color: colors.muted },
});
