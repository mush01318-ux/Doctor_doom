// Colours/fonts from the exact sample HTML (frontend/5.html, 6.html, 1.html, 2.html)
export const colors = {
  primary: '#0284c7',        // sky-600 — buttons, active states
  primaryDark: '#0369a1',    // sky-700
  primaryLight: '#e0f2fe',   // sky-100 — tinted cards/pills
  teal: '#0d9488',           // teal-600 — order tracker, accents
  tealLight: '#ccfbf1',
  text: '#0f172a',           // slate-900
  muted: '#64748b',          // slate-500
  faint: '#94a3b8',          // slate-400
  background: '#f8fafc',     // slate-50
  card: '#ffffff',
  border: '#e2e8f0',         // slate-200
  inputBg: '#f1f5f9',        // slate-100
  green: '#16a34a',
  amber: '#d97706',
  amberBg: '#fffbeb',
  amberBorder: '#fde68a',
  red: '#ef4444',
};

export const fonts = {
  // Samples load Inter / Plus Jakarta Sans; system font is used until
  // Custom fonts are added with the backend/branding pass.
  regular: undefined as string | undefined,
  heading: undefined as string | undefined,
};

export const radius = { sm: 12, md: 16, lg: 20, xl: 24, pill: 999 };

export const shadow = {
  shadowColor: '#0f172a',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 2,
};
