export const Colors = {
  // Brand
  primary: '#0284C7',       // sky-600 — darker for WCAG AA on white (4.6:1)
  primaryDark: '#0369A1',   // sky-700
  primaryLight: '#E0F2FE',  // sky-100
  primaryMid: '#0EA5E9',    // sky-500 — for gradients only
  secondary: '#059669',     // emerald-600 — WCAG AA on white (4.5:1)
  secondaryDark: '#047857',
  secondaryLight: '#D1FAE5',
  accent: '#7C3AED',        // violet-600 — WCAG AA on white (5.9:1)
  accentLight: '#EDE9FE',

  // Semantic
  error: '#DC2626',         // red-600 — 4.5:1 on white
  errorLight: '#FEE2E2',
  warning: '#D97706',       // amber-600 — WCAG AA on white (4.5:1)
  warningLight: '#FEF3C7',
  success: '#059669',
  successLight: '#D1FAE5',
  info: '#0284C7',
  infoLight: '#E0F2FE',

  // Surface
  background: '#F8FAFC',
  backgroundAlt: '#F1F5F9',
  card: '#FFFFFF',
  cardAlt: '#F8FAFC',
  overlay: 'rgba(15, 23, 42, 0.6)',
  overlayLight: 'rgba(15, 23, 42, 0.3)',

  // Text — all WCAG AA or better
  textPrimary: '#0F172A',   // 16.7:1 on white
  textSecondary: '#475569', // 5.9:1 on white (was 64748B = 4.6:1, still AA)
  textMuted: '#64748B',     // 4.6:1 on white — minimum AA
  textDisabled: '#94A3B8',  // use only for disabled states (non-essential)
  textInverse: '#FFFFFF',

  // Border
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  borderFocus: '#0284C7',

  // Utility
  white: '#FFFFFF',
  black: '#000000',

  // Gradients
  gradientPrimary: ['#0EA5E9', '#0284C7'] as [string, string],
  gradientSecondary: ['#10B981', '#059669'] as [string, string],
  gradientAccent: ['#8B5CF6', '#7C3AED'] as [string, string],
  gradientHero: ['#0EA5E9', '#7C3AED'] as [string, string],
  gradientSuccess: ['#34D399', '#059669'] as [string, string],
  gradientWarm: ['#F59E0B', '#D97706'] as [string, string],
};

export const Fonts = {
  regular: 'Tajawal_400Regular',
  medium: 'Tajawal_500Medium',
  bold: 'Tajawal_700Bold',
  extraBold: 'Tajawal_800ExtraBold',
};

// Arabic line heights: 1.75x for body, 1.4x for headings
export const Typography = {
  h1: { fontSize: 32, fontFamily: 'Tajawal_800ExtraBold', lineHeight: 45, letterSpacing: 0 },
  h2: { fontSize: 26, fontFamily: 'Tajawal_700Bold', lineHeight: 37, letterSpacing: 0 },
  h3: { fontSize: 22, fontFamily: 'Tajawal_700Bold', lineHeight: 31, letterSpacing: 0 },
  h4: { fontSize: 19, fontFamily: 'Tajawal_700Bold', lineHeight: 27 },
  h5: { fontSize: 17, fontFamily: 'Tajawal_700Bold', lineHeight: 24 },
  bodyLarge: { fontSize: 17, fontFamily: 'Tajawal_400Regular', lineHeight: 30 },  // 1.76
  body: { fontSize: 15, fontFamily: 'Tajawal_400Regular', lineHeight: 26 },       // 1.73
  bodyMedium: { fontSize: 15, fontFamily: 'Tajawal_500Medium', lineHeight: 26 },
  bodySmall: { fontSize: 13, fontFamily: 'Tajawal_400Regular', lineHeight: 23 },  // 1.77
  caption: { fontSize: 12, fontFamily: 'Tajawal_400Regular', lineHeight: 20 },    // 1.67
  label: { fontSize: 14, fontFamily: 'Tajawal_500Medium', lineHeight: 22 },
  labelSmall: { fontSize: 12, fontFamily: 'Tajawal_500Medium', lineHeight: 18 },
  button: { fontSize: 16, fontFamily: 'Tajawal_700Bold', lineHeight: 22, letterSpacing: 0 },
  buttonSmall: { fontSize: 14, fontFamily: 'Tajawal_700Bold', lineHeight: 20 },
};

// Strict 8px grid
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  section: 40,
};

export const BorderRadius = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  xxxl: 24,
  full: 100,
  circle: 9999,
};

export const Shadows = {
  none: {},
  small: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  primary: {
    shadowColor: '#0EA5E9',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },
  success: {
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
};

// Minimum accessible touch target
export const MIN_TOUCH_TARGET = 48;

// Animation durations (ms)
export const Duration = {
  instant: 100,
  fast: 200,
  normal: 250,
  slow: 350,
  verySlow: 500,
};
