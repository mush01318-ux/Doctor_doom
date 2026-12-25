import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { Card, s } from './common';
import { tr } from '../i18n';
import { APP_BUILD, APP_VERSION, UPDATE_MANIFEST, type UpdateSimulate } from '../config/appVersion';

// Dev/testing version + updates section, bottom of Profile. Forced =
// blocking popup, optional = dismissible; simulate toggle for testing.
export default function AppUpdateDev({ toast }: { toast: (m: string) => void }) {
  const [simulate, setSimulate] = useState<UpdateSimulate>('none');
  const [popup, setPopup] = useState<null | 'optional' | 'forced'>(null);
  const [status, setStatus] = useState('');
  const check = () => {
    if (simulate === 'none') { setStatus('You are up to date'); toast(tr('You are up to date')); return; }
    setStatus('Update available'); setPopup(simulate);
  };
  const updateNow = () => { setPopup(null); setStatus('Update started (demo)'); toast(tr('Update started (demo)')); };
  return (
    <Card>
      <View style={s.row}>
        <Text style={[s.body, { fontWeight: '800', flex: 1 }]}>{tr('Version & Updates')}</Text>
        <Text style={st.badge}>{tr('Dev / Testing')}</Text>
      </View>
      <Text style={s.small}>{tr('App version')}: {APP_VERSION}</Text>
      <Text style={s.small}>{tr('Build / channel')}: {APP_BUILD}</Text>
      {status ? <Text style={[s.small, { fontWeight: '700', color: colors.text }]}>{tr(status)}</Text> : null}
      <Text style={[s.small, { fontWeight: '700' }]}>{tr('Simulate update')}</Text>
      <View style={s.row}>
        {(['none', 'optional', 'forced'] as UpdateSimulate[]).map(m => (
          <Pressable key={m} onPress={() => setSimulate(m)} accessibilityState={{ selected: simulate === m }}
            style={[st.seg, simulate === m && st.segOn]}>
            <Text style={[st.segText, simulate === m && { color: '#fff' }]}>
              {tr(m === 'none' ? 'None' : m === 'optional' ? 'Optional' : 'Forced')}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable style={st.btn} onPress={check}>
        <Text style={st.btnText}>{tr('Check for updates')}</Text>
      </Pressable>
      <Modal visible={!!popup} transparent animationType="fade"
        onRequestClose={() => { if (popup === 'optional') setPopup(null); }}>
        <View style={st.overlay}>
          <View style={st.popup}>
            <Text style={[s.body, { fontWeight: '800', fontSize: 16 }]}>{tr('Update available')}</Text>
            <Text style={popup === 'forced' ? st.forced : st.badge}>
              {tr(popup === 'forced' ? 'Forced update' : 'Optional update')}
            </Text>
            <Text style={s.small}>{APP_VERSION} → {UPDATE_MANIFEST.latestVersion}. {tr(UPDATE_MANIFEST.notes)}</Text>
            {popup === 'forced' ? (
              <Text style={[s.small, { fontWeight: '700', color: colors.red }]}>
                {tr('This update is required to continue using the app.')}
              </Text>
            ) : null}
            <Pressable style={st.btn} onPress={updateNow}>
              <Text style={st.btnText}>{tr('Update now')}</Text>
            </Pressable>
            {popup === 'optional' ? (
              <Pressable style={st.later} onPress={() => setPopup(null)}>
                <Text style={{ fontWeight: '700', color: colors.text }}>{tr('Later')}</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </Modal>
    </Card>
  );
}
const st = StyleSheet.create({
  badge: { fontSize: 10, fontWeight: '700', color: colors.primary, backgroundColor: colors.primaryLight, borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3, overflow: 'hidden' },
  forced: { fontSize: 10, fontWeight: '700', color: colors.red, alignSelf: 'flex-start' },
  seg: { flex: 1, borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingVertical: 8, alignItems: 'center', backgroundColor: '#fff' },
  segOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  segText: { fontSize: 11, fontWeight: '700', color: colors.text },
  btn: { backgroundColor: colors.primary, borderRadius: 12, paddingHorizontal: 18, paddingVertical: 13, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  later: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 16 },
  popup: { width: '100%', maxWidth: 380, alignSelf: 'center', backgroundColor: colors.card, borderRadius: 24, borderWidth: 1, borderColor: colors.border, padding: 20, gap: 12 },
});
