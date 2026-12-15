/** Single source of truth for the black and green design system. */
export const colors = {
  background: '#080A09',
  card: '#141816',
  surface: '#1C211E',
  accent: '#55E66A',
  accentMuted: '#17351F',
  textPrimary: '#FFFFFF',
  textSecondary: '#A3AAA5',
  border: '#292F2B',
  inactive: '#858B87',
  error: '#FF5555',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 32,
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 20,
  pill: 999,
} as const;

export const typography = {
  heading: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  title: { fontSize: 18, fontWeight: '600' },
  cardTitle: { fontSize: 16, fontWeight: '600' },
  body: { fontSize: 14, fontWeight: '400' },
  label: { fontSize: 12, fontWeight: '600' },
} as const;
