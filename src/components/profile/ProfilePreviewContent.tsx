import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Chip from '@/components/ui/Chip';
import IconButton from '@/components/ui/IconButton';
import { useProfile } from '@/context/ProfileContext';
import { colors, fonts, radius } from '@/theme';
import { INTENTION_LABELS } from '@/types/user';

/** Presents the signed-in student's own profile in the public full-profile style. */
export default function ProfilePreviewContent() {
  const { profile } = useProfile();
  const [heroWidth, setHeroWidth] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const returnToProfile = () =>
    router.canGoBack() ? router.back() : router.replace('/profile');

  const updateActivePhoto = (offsetX: number) => {
    if (heroWidth > 0) {
      setActivePhotoIndex(Math.round(offsetX / heroWidth));
    }
  };

  const initials = (profile.name || 'Student')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.pageContent}>
          <View
            onLayout={(event) => setHeroWidth(event.nativeEvent.layout.width)}
            style={styles.photoHero}
          >
            {profile.photoUris.length > 0 ? (
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                style={StyleSheet.absoluteFill}
                onMomentumScrollEnd={(event) =>
                  updateActivePhoto(event.nativeEvent.contentOffset.x)
                }
              >
                {profile.photoUris.map((photoUri, index) => (
                  <View
                    key={`${photoUri}-${index}`}
                    style={[styles.photoPage, heroWidth > 0 ? { width: heroWidth } : null]}
                  >
                    <Image
                      accessibilityLabel={`${profile.name}'s profile photo ${index + 1}`}
                      contentFit="cover"
                      source={{ uri: photoUri }}
                      style={styles.photo}
                    />
                  </View>
                ))}
              </ScrollView>
            ) : (
              <View
                accessibilityLabel={`Initials placeholder for ${profile.name}; no profile photo is set`}
                style={styles.photoFallback}
              >
                <View style={styles.fallbackCircleTop} />
                <View style={styles.fallbackCircleBottom} />
                <Text style={styles.fallbackInitials}>{initials}</Text>
              </View>
            )}

            <View style={styles.backWrap}>
              <IconButton
                icon="arrow-back"
                accessibilityLabel="Back to My Profile"
                onPress={returnToProfile}
              />
            </View>

            {profile.photoUris.length > 1 ? (
              <View style={styles.photoCount}>
                <Text style={styles.photoCountText}>
                  {activePhotoIndex + 1}/{profile.photoUris.length}
                </Text>
              </View>
            ) : null}
          </View>

          <View style={styles.details}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {profile.name || 'Student'}, {profile.age}
              </Text>
              <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
            </View>

            <Text style={styles.course}>
              {profile.department} · {profile.level}
            </Text>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>About me</Text>
              <Text style={styles.bio}>
                {profile.bio || 'No bio added yet.'}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Interests</Text>
              <View style={styles.interests}>
                {profile.interests.map((interest, index) => (
                  <Chip key={interest} label={interest} colorIndex={index} size="sm" />
                ))}
              </View>
            </View>

            <View style={styles.lookingForCard}>
              <View style={styles.lookingForIcon}>
                <Ionicons name="heart-outline" size={20} color={colors.pinkText} />
              </View>
              <View>
                <Text style={styles.lookingForEyebrow}>LOOKING FOR</Text>
                <Text style={styles.lookingForValue}>
                  {INTENTION_LABELS[profile.intention]}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 24,
  },
  pageContent: {
    width: '100%',
    maxWidth: 560,
    flexGrow: 1,
    backgroundColor: colors.background,
  },
  photoHero: {
    position: 'relative',
    overflow: 'hidden',
    aspectRatio: 0.91,
    maxHeight: 440,
    backgroundColor: colors.surfaceMuted,
  },
  photoPage: {
    width: '100%',
    height: '100%',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  photoFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
  },
  fallbackCircleTop: {
    position: 'absolute',
    top: -50,
    right: -25,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#FFD965',
  },
  fallbackCircleBottom: {
    position: 'absolute',
    bottom: -100,
    left: -45,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#FF8B82',
  },
  fallbackInitials: {
    fontFamily: fonts.heading,
    color: '#49337E',
    fontSize: 74,
  },
  backWrap: {
    position: 'absolute',
    top: 14,
    left: 16,
  },
  photoCount: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(37, 33, 59, 0.72)',
  },
  photoCountText: {
    fontFamily: fonts.bodyExtraBold,
    color: colors.textOnPrimary,
    fontSize: 11,
  },
  details: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontFamily: fonts.heading,
    color: colors.textPrimary,
    fontSize: 26,
  },
  course: {
    fontFamily: fonts.body,
    marginTop: 2,
    color: colors.textSecondary,
    fontSize: 13,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontFamily: fonts.bodyExtraBold,
    marginBottom: 7,
    color: colors.textPrimary,
    fontSize: 15,
  },
  bio: {
    fontFamily: fonts.body,
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  lookingForCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.pink,
    borderRadius: radius.lg,
    padding: 16,
    marginTop: 22,
  },
  lookingForIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lookingForEyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 10,
    letterSpacing: 1.1,
    color: colors.textMuted,
  },
  lookingForValue: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 14,
    color: colors.textPrimary,
    marginTop: 2,
  },
});
