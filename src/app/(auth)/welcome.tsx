import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import Screen from '@/components/ui/Screen';
import { colors, fonts } from '@/theme';

// Decorative student photos shown in the welcome collage (matching image8.png).
const COLLAGE_PHOTOS = [
  { name: 'Tunde', uri: 'https://i.pravatar.cc/300?img=11', size: 88 },
  { name: 'Amara', uri: 'https://i.pravatar.cc/300?img=20', size: 122 },
  { name: 'Nkechi', uri: 'https://i.pravatar.cc/300?img=28', size: 82 },
];

/**
 * Welcome screen: the first screen new or signed-out students see.
 * Gives them a clear choice to create an account or log in.
 */
export default function WelcomeScreen() {
  return (
    <Screen
      footer={
        <View style={styles.footer}>
          <Button
            label="Create my account"
            icon="arrow-forward"
            onPress={() => router.push('/create-account')}
          />
          <Button
            label="I already have an account"
            variant="secondary"
            onPress={() => router.push('/login')}
          />
          <Text style={styles.legal}>
            By continuing, you agree to our Community Guidelines.
          </Text>
        </View>
      }
    >
      <View style={styles.brandBar}>
        <BrandMark size={38} />
        <Text style={styles.brandName}>Team Matrix</Text>
      </View>

      {/* Decorative campus connection collage */}
      <View style={styles.collage}>
        <View style={styles.blobTopRight} />
        <View style={styles.blobBottomLeft} />

        {/* Subtle dashed connector line between avatars */}
        <View style={styles.connectorLine} />

        <View style={[styles.photoCard, styles.topLeftCard]}>
          <Avatar
            name={COLLAGE_PHOTOS[0].name}
            uri={COLLAGE_PHOTOS[0].uri}
            size={COLLAGE_PHOTOS[0].size}
            rounded={COLLAGE_PHOTOS[0].size / 2}
          />
        </View>

        <View style={[styles.photoCard, styles.rightCard]}>
          <Avatar
            name={COLLAGE_PHOTOS[1].name}
            uri={COLLAGE_PHOTOS[1].uri}
            size={COLLAGE_PHOTOS[1].size}
            rounded={COLLAGE_PHOTOS[1].size / 2}
          />
        </View>

        <View style={[styles.photoCard, styles.bottomLeftCard]}>
          <Avatar
            name={COLLAGE_PHOTOS[2].name}
            uri={COLLAGE_PHOTOS[2].uri}
            size={COLLAGE_PHOTOS[2].size}
            rounded={COLLAGE_PHOTOS[2].size / 2}
          />
        </View>

        <View style={styles.sparkleBadge}>
          <Ionicons name="sparkles-outline" size={20} color="#F2AE1C" />
        </View>
        <View style={styles.heartBadge}>
          <Ionicons name="heart-outline" size={20} color={colors.danger} />
        </View>
      </View>

      <Text style={styles.eyebrow}>MADE FOR STUDENTS</Text>

      <Text style={styles.headline}>Your people are</Text>
      <View style={styles.highlightWrap}>
        <Text style={[styles.headline, styles.headlineAccent]}>out there.</Text>
        <View style={styles.underline} />
      </View>

      <Text style={styles.subtitle}>
        Meet people who get your vibe, share your interests, and make campus feel more connected.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
    marginBottom: 14,
  },
  brandName: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
  },
  collage: {
    height: 250,
    position: 'relative',
    marginBottom: 18,
  },
  blobTopRight: {
    position: 'absolute',
    top: 4,
    right: -20,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primarySoft,
    opacity: 0.75,
  },
  blobBottomLeft: {
    position: 'absolute',
    bottom: 24,
    left: -24,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.yellow,
    opacity: 0.55,
  },
  connectorLine: {
    position: 'absolute',
    top: 90,
    left: 72,
    width: 115,
    height: 92,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#8FDAC4',
    borderBottomLeftRadius: 36,
    transform: [{ rotate: '-18deg' }],
  },
  photoCard: {
    position: 'absolute',
    padding: 5,
    borderRadius: 999,
    backgroundColor: colors.surface,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  topLeftCard: {
    top: 8,
    left: 14,
  },
  rightCard: {
    top: 24,
    right: 12,
  },
  bottomLeftCard: {
    bottom: 6,
    left: 62,
  },
  sparkleBadge: {
    position: 'absolute',
    top: 12,
    right: 16,
  },
  heartBadge: {
    position: 'absolute',
    bottom: 34,
    right: 32,
  },
  eyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.primary,
    marginBottom: 8,
  },
  headline: {
    fontFamily: fonts.heading,
    fontSize: 36,
    lineHeight: 41,
    color: colors.textPrimary,
  },
  highlightWrap: {
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  headlineAccent: {
    color: colors.primary,
  },
  underline: {
    height: 5,
    borderRadius: 3,
    backgroundColor: '#FFD166',
    marginTop: 2,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  footer: {
    gap: 10,
  },
  legal: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
});
