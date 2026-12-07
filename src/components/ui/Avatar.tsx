import { Image } from 'expo-image';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { colors, fonts } from '@/theme';

interface AvatarProps {
  name: string;
  uri?: string;
  size?: number;
  /** Corner radius; defaults to a rounded square like the designs. Pass size/2 for a circle. */
  rounded?: number;
  /** Show a green "online" dot in the bottom-right corner. */
  showOnline?: boolean;
  style?: ViewStyle;
}

/** Turns "Nkechi Okafor" into "NO" for the no-photo fallback. */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/** Profile photo, or the person's initials on a purple tile if there's no photo. */
export default function Avatar({ name, uri, size = 52, rounded, showOnline = false, style }: AvatarProps) {
  const borderRadius = rounded ?? size * 0.32;

  return (
    <View style={[{ width: size, height: size }, style]}>
      {uri ? (
        <Image
          accessibilityLabel={`${name}'s photo`}
          source={{ uri }}
          contentFit="cover"
          transition={150}
          style={{ width: size, height: size, borderRadius }}
        />
      ) : (
        <View
          accessibilityLabel={`${name}'s initials`}
          style={[styles.fallback, { width: size, height: size, borderRadius }]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.36 }]}>{getInitials(name)}</Text>
        </View>
      )}
      {showOnline ? <View style={styles.onlineDot} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  initials: {
    fontFamily: fonts.heading,
    color: colors.primary,
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.surface,
  },
});
