/** Single source of truth for the white and yellow design system. */
export const colors = {
  background: '#FFFFFF',
  card: '#FFFFFF',
  surface: '#F7F6F1',
  /** Yellow fill for buttons. Too light for text or icons on white: use accentText. */
  accent: '#FFCC00',
  accentMuted: '#FFF3C4',
  /** Text and icons placed on an accent fill. */
  onAccent: '#1C1A14',
  /** Deep amber for text, icons and focus borders on light backgrounds. */
  accentText: '#855600',
  textPrimary: '#1C1A14',
  textSecondary: '#5F5B50',
  border: '#E6E2D6',
  inactive: '#6E6A5E',
  error: '#C62828',
  /** Dims the screen behind a dialog. */
  overlay: 'rgba(28, 26, 20, 0.5)',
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
