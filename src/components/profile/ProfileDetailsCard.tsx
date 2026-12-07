import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import Chip from '@/components/ui/Chip';
import { useProfile } from '@/context/ProfileContext';
import { pickProfilePhoto } from '@/lib/imagePicker';
import { colors, fonts, radius } from '@/theme';

/**
 * Displays the signed-in student's profile card (matches image14.png)
 * with a quick camera button to update their main photo.
 */
export default function ProfileDetailsCard() {
  const { profile, updateProfile } = useProfile();

  const handleChangeMainPhoto = async () => {
    const uri = await pickProfilePhoto();
    if (!uri) return;
    updateProfile({
      photoUris: [uri, ...profile.photoUris.slice(1)],
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.banner}>
        <View style={styles.bannerCircleLeft} />
        <View style={styles.bannerCircleRight} />
      </View>

      <View style={styles.details}>
        <View style={styles.avatarWrap}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Update main profile photo"
            onPress={handleChangeMainPhoto}
            style={styles.avatarFrame}
          >
            <Avatar name={profile.name || 'Student'} uri={profile.photoUris[0]} size={86} rounded={26} />
            <View style={styles.cameraBadge}>
              <Ionicons name="camera-outline" size={14} color={colors.textOnPrimary} />
            </View>
          </Pressable>
        </View>

        <View style={styles.nameRow}>
          <Text style={styles.name}>
            {profile.name || 'Student'}, {profile.age}
          </Text>
          <Ionicons name="checkmark-circle" size={19} color={colors.primary} />
        </View>

        <Text style={styles.course}>
          {profile.department} · {profile.level}
        </Text>

        {profile.mockVerificationLabel ? (
          <View style={styles.verificationBadge}>
            <Ionicons name="shield-checkmark-outline" size={13} color={colors.mintText} />
            <Text style={styles.verificationText}>{profile.mockVerificationLabel}</Text>
          </View>
        ) : null}

        {profile.bio ? (
          <Text style={styles.bio}>{profile.bio}</Text>
        ) : (
          <Text style={styles.emptyBio}>Add a short bio in Edit profile so people know your vibe.</Text>
        )}

        <View style={styles.interests}>
          {profile.interests.map((interest, index) => (
            <Chip key={interest} label={interest} colorIndex={index} size="sm" />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  banner: {
    height: 86,
    overflow: 'hidden',
    backgroundColor: colors.primary,
  },
  bannerCircleLeft: {
    position: 'absolute',
    left: -20,
    bottom: -30,
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#FFD965',
  },
  bannerCircleRight: {
    position: 'absolute',
    top: -26,
    right: -10,
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FF6B78',
  },
  details: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 20,
  },
  avatarWrap: {
    marginTop: -44,
    marginBottom: 8,
  },
  avatarFrame: {
    padding: 4,
    borderRadius: 30,
    backgroundColor: colors.surface,
    position: 'relative',
  },
  cameraBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.surface,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.textPrimary,
  },
  course: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  verificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.mint,
  },
  verificationText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.mintText,
  },
  bio: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 14,
  },
  emptyBio: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 14,
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
});
