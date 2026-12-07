import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { chipPalette, colors, fonts, radius } from '@/theme';

interface ChipProps {
  label: string;
  /** Position in the list, used to pick a colour from the rotating chip palette. */
  colorIndex?: number;
  selected?: boolean;
  /** Without `onPress` the chip is a plain, non-interactive label. */
  onPress?: () => void;
  size?: 'sm' | 'md';
}

/**
 * Rounded interest/filter pill. Unselected chips use the pastel palette;
 * selected chips turn dark with a check mark, like the onboarding Interests screen.
 */
export default function Chip({ label, colorIndex = 0, selected = false, onPress, size = 'md' }: ChipProps) {
  const palette = chipPalette[colorIndex % chipPalette.length];
  const backgroundColor = selected ? colors.dark : palette.background;
  const textColor = selected ? colors.textOnPrimary : palette.text;

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityState={onPress ? { selected } : undefined}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.chip, size === 'sm' && styles.small, { backgroundColor }]}
    >
      <Text style={[styles.label, size === 'sm' && styles.smallLabel, { color: textColor }]}>
        {label}
      </Text>
      {selected ? <Ionicons name="checkmark" size={14} color={textColor} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  small: {
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  label: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
  },
  smallLabel: {
    fontSize: 11,
  },
});
