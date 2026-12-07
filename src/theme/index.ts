/**
 * Team Matrix design tokens.
 *
 * Every screen pulls its colours, fonts and spacing from here so the app keeps the
 * warm-cream + purple look from the Figma mockups in `src/project-ui`.
 * Change a value here and it updates everywhere.
 */

export const colors = {
  // Surfaces
  background: '#FFF8F1', // warm cream page background
  surface: '#FFFFFF', // cards, inputs, tab bar
  surfaceMuted: '#F1EDF5', // search bars, inactive chips

  // Brand
  primary: '#6938F5', // main purple (buttons, active tab, links)
  primaryDark: '#4F22D9', // bottom "lip" under primary buttons
  primarySoft: '#F0E7FF', // light purple fills (icon boxes, active tab pill)

  // Text
  textPrimary: '#25213B',
  textSecondary: '#6E697A',
  textMuted: '#A39BAF',
  textOnPrimary: '#FFFFFF',

  // Lines
  border: '#E9E4EF',
  divider: '#F0EDF2',

  // Accents used by chips and banners
  mint: '#DDF7F0',
  mintText: '#2E8A76',
  yellow: '#FFF1BD',
  yellowText: '#8A6A00',
  pink: '#FFE6E4',
  pinkText: '#C9404B',
  dark: '#25213B', // selected chip background

  // Status
  danger: '#E0444D',
  dangerSoft: '#FFE5E3',
  success: '#2EB88A',
  overlay: 'rgba(37, 33, 59, 0.45)',
} as const;

/** Background/text pairs used to colour interest chips in rotation. */
export const chipPalette = [
  { background: colors.primarySoft, text: colors.primary },
  { background: colors.pink, text: colors.pinkText },
  { background: colors.yellow, text: colors.yellowText },
  { background: colors.mint, text: colors.mintText },
] as const;

/**
 * Font family names. They must match the keys loaded with `useFonts` in
 * `src/app/_layout.tsx`. Baloo 2 is the rounded heading font, Nunito is the body font.
 */
export const fonts = {
  heading: 'Baloo2_700Bold',
  headingMedium: 'Baloo2_600SemiBold',
  body: 'Nunito_400Regular',
  bodySemiBold: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_700Bold',
  bodyExtraBold: 'Nunito_800ExtraBold',
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 22,
  pill: 999,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;
