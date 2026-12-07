import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ProfileDetailsCard from '@/components/profile/ProfileDetailsCard';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import { useProfile } from '@/context/ProfileContext';
import { colors, fonts, radius } from '@/theme';
import type { CurrentUserProfile } from '@/types/user';

/** Calculates real profile completeness and suggests the next improvement. */
function getCompleteness(profile: CurrentUserProfile): { percent: number; tip: string } {
  let score = 0;
  if (profile.name.trim()) score += 15;
  if (profile.department && profile.level) score += 15;
  if (profile.intention) score += 10;
  if (profile.photoUris.length >= 1) score += 20;
  if (profile.photoUris.length >= 2) score += 10;
  if (profile.bio.trim().length > 0) score += 15;
  if (profile.interests.length >= 3) score += 15;

  let tip = 'Your profile is complete and ready!';
  if (profile.photoUris.length === 0) {
    tip = 'Add a profile photo to stand out.';
  } else if (profile.photoUris.length === 1) {
    tip = 'Add one more photo to stand out.';
  } else if (!profile.bio.trim()) {
    tip = 'Write a short bio so matches know your vibe.';
  } else if (profile.interests.length < 3) {
    tip = 'Pick at least 3 interests for better matches.';
  }

  return { percent: Math.min(score, 100), tip };
}

/**
 * My profile tab screen (matches image14.png).
 * Shows the student's card, dynamic completeness indicator, and Edit / Preview actions.
 */
export default function ProfileScreen() {
  const { profile } = useProfile();
  const { percent, tip } = getCompleteness(profile);

  return (
    <Screen edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>My profile</Text>
        <IconButton
          icon="create-outline"
          accessibilityLabel="Edit profile"
          onPress={() => router.push('/edit-profile')}
        />
      </View>

      <ProfileDetailsCard />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Profile completeness ${percent} percent. ${tip}`}
        onPress={() => router.push('/edit-profile')}
        style={styles.completenessCard}
      >
        <View style={styles.progressCircle}>
          <Text style={styles.progressText}>{percent}%</Text>
        </View>
        <View style={styles.completenessCopy}>
          <Text style={styles.completenessTitle}>
            {percent >= 80 ? 'Your profile is looking good!' : 'Finish setting up your profile'}
          </Text>
          <Text style={styles.completenessCaption}>{tip}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textPrimary} />
      </Pressable>

      <View style={styles.actions}>
        <Button
          label="Edit profile"
          icon="create-outline"
          onPress={() => router.push('/edit-profile')}
          style={styles.flexButton}
        />
        <Button
          label="Preview profile"
          variant="secondary"
          icon="eye-outline"
          onPress={() => router.push('/preview-profile')}
          style={styles.flexButton}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 14,
  },
  pageTitle: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.textPrimary,
  },
  completenessCard: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.yellow,
  },
  progressCircle: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3.5,
    borderColor: colors.primary,
    borderRadius: 22,
    backgroundColor: colors.surface,
  },
  progressText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.textPrimary,
  },
  completenessCopy: {
    flex: 1,
  },
  completenessTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
  },
  completenessCaption: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  flexButton: {
    flex: 1,
  },
});
