// Patient app store links. PLACEHOLDERS — replace with real listings when
// published (see CLAUDE.md scheduled instructions, 2026-12-21).
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.careflowpro';
export const APP_STORE_URL = 'https://apps.apple.com/app/id0000000000';

export type PhoneOS = 'android' | 'ios' | null;

export function detectPhoneOS(): PhoneOS {
  const ua = navigator.userAgent || '';
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
  return null;
}

/** On a phone, send the user to their app store. Returns true if redirected;
 *  desktop returns false so the caller opens the app demo instead. */
export function redirectToStoreIfPhone(): boolean {
  const os = detectPhoneOS();
  if (!os) return false;
  window.open(os === 'android' ? PLAY_STORE_URL : APP_STORE_URL, '_blank', 'noopener');
  return true;
}
