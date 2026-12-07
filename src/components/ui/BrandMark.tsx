import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/theme';

interface BrandMarkProps {
  size?: number;
}

/**
 * The Team Matrix logo: a purple rounded square with two overlapping "people"
 * circles (yellow and coral), drawn with Views so it needs no image asset.
 */
export default function BrandMark({ size = 48 }: BrandMarkProps) {
  const head = size * 0.26;
  const body = size * 0.5;

  return (
    <View
      accessibilityLabel="Team Matrix logo"
      style={[styles.box, { width: size, height: size, borderRadius: size * 0.28 }]}
    >
      <View style={[styles.person, { left: size * 0.18, top: size * 0.2 }]}>
        <View style={[styles.head, { width: head, height: head, backgroundColor: '#FFD965' }]} />
        <View style={[styles.body, { width: body * 0.62, height: body * 0.38, borderColor: '#FFFFFF' }]} />
      </View>
      <View style={[styles.person, { right: size * 0.18, top: size * 0.2 }]}>
        <View style={[styles.head, { width: head, height: head, backgroundColor: '#FF7A72' }]} />
        <View style={[styles.body, { width: body * 0.62, height: body * 0.38, borderColor: '#FFFFFF' }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.primary,
    overflow: 'hidden',
  },
  person: {
    position: 'absolute',
    alignItems: 'center',
  },
  head: {
    borderRadius: radius.pill,
  },
  body: {
    marginTop: 3,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    borderWidth: 3,
    borderBottomWidth: 0,
  },
});
