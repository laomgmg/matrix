import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfile } from '@/context/ProfileContext';

const interestColors = ['#F0E7FF', '#FFE6E4', '#FFF1BD', '#DDF7F0'];

// Presents the shared profile information in the read-only preview design.
export default function ProfilePreviewContent() {
  const { profile } = useProfile();
  // Measure the hero after layout so server and client start with the same styles.
  const [heroWidth, setHeroWidth] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Return directly to My Profile without exposing editing controls in this view.
  const returnToProfile = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  // Track which shared profile photo is visible in the horizontal gallery.
  const updateActivePhoto = (offsetX: number) => {
    if (heroWidth > 0) {
      setActivePhotoIndex(Math.round(offsetX / heroWidth));
    }
  };

  // Build initials from the real profile name for the no-photo fallback.
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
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
                    style={[
                      styles.photoPage,
                      heroWidth > 0 ? { width: heroWidth } : null,
                    ]}
                  >
                    <Image
                      accessibilityLabel={`${profile.name}'s profile photo ${index + 1}`}
                      resizeMode="cover"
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

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back to My Profile"
              hitSlop={8}
              onPress={returnToProfile}
              style={styles.backButton}
            >
              <Text style={styles.backIcon}>‹</Text>
            </Pressable>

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
              <Text style={styles.name}>{profile.name}, {profile.age}</Text>
              {profile.mockVerificationLabel ? (
                <View
                  accessibilityLabel={`Mock verification indicator: ${profile.mockVerificationLabel}`}
                  style={styles.verifiedMark}
                >
                  <Text style={styles.verifiedCheck}>✓</Text>
                </View>
              ) : null}
            </View>

            <Text style={styles.course}>
              {profile.course} · {profile.level}
            </Text>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>About me</Text>
              <Text style={styles.bio}>{profile.bio}</Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Interests</Text>
              <View style={styles.interests}>
                {profile.interests.map((interest, index) => (
                  <View
                    key={interest}
                    style={[
                      styles.interestChip,
                      { backgroundColor: interestColors[index % interestColors.length] },
                    ]}
                  >
                    <Text style={styles.interestText}>{interest}</Text>
                  </View>
                ))}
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
    backgroundColor: '#FFF9F3',
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 20,
  },
  pageContent: {
    width: '100%',
    maxWidth: 560,
    flexGrow: 1,
    backgroundColor: '#FFF9F3',
  },
  photoHero: {
    position: 'relative',
    overflow: 'hidden',
    aspectRatio: 0.91,
    maxHeight: 460,
    backgroundColor: '#D8C8B2',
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
    backgroundColor: '#E8DFFF',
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
    color: '#49337E',
    fontSize: 74,
    fontWeight: '700',
  },
  backButton: {
    position: 'absolute',
    top: 12,
    left: 14,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
  },
  backIcon: {
    marginTop: -4,
    color: '#302C43',
    fontSize: 29,
    lineHeight: 34,
  },
  photoCount: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: 'rgba(38, 34, 48, 0.7)',
  },
  photoCountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  details: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 28,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  name: {
    color: '#302C43',
    fontSize: 22,
    fontWeight: '700',
  },
  verifiedMark: {
    width: 17,
    height: 17,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#6938F5',
  },
  verifiedCheck: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  course: {
    marginTop: 4,
    color: '#817C91',
    fontSize: 12,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    marginBottom: 7,
    color: '#302C43',
    fontSize: 14,
    fontWeight: '700',
  },
  bio: {
    color: '#6E697A',
    fontSize: 12,
    lineHeight: 19,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 17,
  },
  interestText: {
    color: '#514C61',
    fontSize: 11,
    fontWeight: '600',
  },
});
