import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '@/theme';

interface PageTitleProps {
  /** Small purple uppercase label above the title, e.g. "JOIN THE MATRIX". */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

/** The eyebrow + big rounded title + grey subtitle block used at the top of most screens. */
export default function PageTitle({ eyebrow, title, subtitle, align = 'left' }: PageTitleProps) {
  const textAlign = align;

  return (
    <View style={styles.wrapper}>
      {eyebrow ? <Text style={[styles.eyebrow, { textAlign }]}>{eyebrow}</Text> : null}
      <Text accessibilityRole="header" style={[styles.title, { textAlign }]}>
        {title}
      </Text>
      {subtitle ? <Text style={[styles.subtitle, { textAlign }]}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 22,
  },
  eyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    letterSpacing: 1.6,
    color: colors.primary,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 32,
    lineHeight: 38,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: 6,
  },
});
