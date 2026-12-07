/** Canonical Matrix light theme tokens shared across all app features. */
export const colors = {
  background: '#FFF9F2',
  surface: '#FFFFFF',
  surfaceMuted: '#EFEBF3',
  inputSurface: '#F2EEF6',
  pillBackground: '#EBE6F0',
  primary: '#6E3BFF',
  primarySoft: '#F0E9FF',
  textPrimary: '#30283D',
  textSecondary: '#82798C',
  textMuted: '#92899B',
  textSubtle: '#736A7E',
  border: '#ECE7F0',
  online: '#2EC492',
  safetyBannerBg: '#E1F8F1',
  safetyBannerText: '#2D8F74',
  warningSoft: '#FFF0BA',
  danger: '#E0444D',
  dangerSoft: '#FFE5E3',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
} as const;
