import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { colors, radius } from '@/theme';

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  /** Required: icon-only buttons have no visible text for screen readers. */
  accessibilityLabel: string;
  /** Show a small red dot (e.g. active filters, unread messages). */
  showDot?: boolean;
  variant?: 'plain' | 'filled' | 'soft';
  style?: ViewStyle;
}

/** Square icon-only button: back arrows, filters, compose, "more" menus. */
export default function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  showDot = false,
  variant = 'filled',
  style,
}: IconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'filled' && styles.filled,
        variant === 'soft' && styles.soft,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Ionicons
        name={icon}
        size={22}
        color={variant === 'soft' ? colors.primary : colors.textPrimary}
      />
      {showDot ? <View style={styles.dot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  filled: {
    backgroundColor: colors.surface,
  },
  soft: {
    backgroundColor: colors.primarySoft,
  },
  pressed: {
    opacity: 0.7,
  },
  dot: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
});
