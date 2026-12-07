import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { colors, fonts, radius } from '@/theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /** Optional Ionicons name shown to the right of the label (e.g. "arrow-forward"). */
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

/**
 * Main call-to-action button. The primary variant has a darker bottom "lip", like
 * the buttons in the Figma designs. While `loading` it shows a spinner and ignores taps.
 */
export default function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const isInactive = disabled || loading;
  const palette = VARIANTS[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isInactive, busy: loading }}
      disabled={isInactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        palette.container,
        pressed && styles.pressed,
        isInactive && styles.inactive,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text.color} />
      ) : (
        <View style={styles.content}>
          <Text style={[styles.label, palette.text]}>{label}</Text>
          {icon ? <Ionicons name={icon} size={18} color={palette.text.color} /> : null}
        </View>
      )}
    </Pressable>
  );
}

const VARIANTS = {
  primary: StyleSheet.create({
    container: {
      backgroundColor: colors.primary,
      borderBottomWidth: 5,
      borderBottomColor: colors.primaryDark,
    },
    text: { color: colors.textOnPrimary },
  }),
  secondary: StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    text: { color: colors.textPrimary },
  }),
  danger: StyleSheet.create({
    container: { backgroundColor: colors.dangerSoft },
    text: { color: colors.danger },
  }),
} satisfies Record<ButtonVariant, { container: ViewStyle; text: { color: string } }>;

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 16,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  inactive: {
    opacity: 0.55,
  },
});
