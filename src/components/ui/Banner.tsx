import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts, radius } from '@/theme';

type BannerTone = 'info' | 'error' | 'success';

interface BannerProps {
  tone?: BannerTone;
  title?: string;
  message: string;
}

const TONES: Record<
  BannerTone,
  { background: string; text: string; icon: keyof typeof Ionicons.glyphMap }
> = {
  info: { background: colors.mint, text: colors.mintText, icon: 'shield-checkmark-outline' },
  error: { background: colors.dangerSoft, text: colors.danger, icon: 'alert-circle-outline' },
  success: { background: colors.mint, text: colors.mintText, icon: 'checkmark-circle-outline' },
};

/** Inline message box for form errors, success notes and safety tips (like "You're always in control"). */
export default function Banner({ tone = 'info', title, message }: BannerProps) {
  const palette = TONES[tone];

  return (
    <View
      accessibilityRole={tone === 'error' ? 'alert' : undefined}
      style={[styles.banner, { backgroundColor: palette.background }]}
    >
      <Ionicons name={palette.icon} size={20} color={palette.text} />
      <View style={styles.copy}>
        {title ? <Text style={[styles.title, { color: palette.text }]}>{title}</Text> : null}
        <Text style={[styles.message, { color: palette.text }]}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 14,
    borderRadius: radius.md,
    marginBottom: 16,
  },
  copy: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    marginBottom: 2,
  },
  message: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    lineHeight: 17,
  },
});
