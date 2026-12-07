import { Image, StyleSheet, Text, View } from 'react-native';
import { useProfile } from '@/context/ProfileContext';

const interestColors = ['#F0E7FF', '#FFE6E4', '#FFF1BD', '#DDF7F0'];

// Displays the shared profile details without edit or completeness controls.
export default function ProfileDetailsCard() {
  const { profile } = useProfile();
  // Build a short avatar fallback from the first letters of the user's name.
  const initials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.profileCard}>
      <View style={styles.banner}>
        <View style={styles.bannerCircleLeft} />
        <View style={styles.bannerCircleRight} />
      </View>

      <View style={styles.profileDetails}>
        {profile.photoUris[0] ? (
          <Image
            accessibilityLabel={`${profile.name}'s profile photo`}
            source={{ uri: profile.photoUris[0] }}
            style={styles.avatar}
          />
        ) : (
          <View
            accessibilityLabel={`${profile.name}'s profile photo placeholder`}
            style={[styles.avatar, styles.avatarPlaceholder]}
          >
            <Text style={styles.avatarInitials}>{initials}</Text>
          </View>
        )}

        <View style={styles.nameRow}>
          <Text style={styles.name}>{profile.name}, {profile.age}</Text>
          <Text accessibilityLabel="Sample profile check" style={styles.nameCheck}>✓</Text>
        </View>
        <Text style={styles.course}>{profile.department} · {profile.level}</Text>

        {profile.mockVerificationLabel ? (
          <View style={styles.verificationBadge}>
            <Text
              accessibilityLabel={`Illustrative mock label: ${profile.mockVerificationLabel}`}
              style={styles.verificationText}
            >
              ◇ {profile.mockVerificationLabel}
            </Text>
          </View>
        ) : null}

        <Text style={styles.bio}>{profile.bio}</Text>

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
  );
}

const styles = StyleSheet.create({
  profileCard: {
    overflow: 'hidden',
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    shadowColor: '#302C43',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  banner: {
    height: 82,
    overflow: 'hidden',
    backgroundColor: '#6938F5',
  },
  bannerCircleLeft: {
    position: 'absolute',
    left: -20,
    bottom: -30,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFD965',
  },
  bannerCircleRight: {
    position: 'absolute',
    top: -25,
    right: -5,
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FF626A',
  },
  profileDetails: {
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingBottom: 16,
  },
  avatar: {
    width: 82,
    height: 82,
    marginTop: -40,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    borderRadius: 41,
  },
  avatarPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8DFFF',
  },
  avatarInitials: {
    color: '#6938F5',
    fontSize: 25,
    fontWeight: '700',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 7,
  },
  name: {
    color: '#302C43',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  nameCheck: {
    width: 17,
    height: 17,
    overflow: 'hidden',
    borderRadius: 9,
    backgroundColor: '#6938F5',
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 17,
    textAlign: 'center',
  },
  course: {
    marginTop: 3,
    color: '#817C91',
    fontSize: 12,
    textAlign: 'center',
  },
  verificationBadge: {
    marginTop: 9,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#DDF7F0',
  },
  verificationText: {
    color: '#318574',
    fontSize: 10,
    fontWeight: '600',
  },
  bio: {
    marginTop: 14,
    color: '#817C91',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  interests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
  },
  interestChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
  },
  interestText: {
    color: '#514C61',
    fontSize: 11,
    fontWeight: '600',
  },
});
