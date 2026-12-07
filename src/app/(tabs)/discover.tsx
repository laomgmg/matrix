import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDiscover } from '@/context/DiscoverContext';
import { colors } from '@/theme/tokens';

export default function DiscoverScreen() {
  const {
    candidates,
    currentIndex,
    likedUserIds,
    likeUser,
    passUser,
    resetDiscover,
  } = useDiscover();

  const user = candidates[currentIndex];

  const handleOpenProfile = () => {
    if (!user) return;
    router.push({
      pathname: '/user/[id]',
      params: { id: user.id },
    } as unknown as Href);
  };

  if (!user) {
    return (
      <SafeAreaView edges={['top', 'right', 'left']} style={styles.container}>
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconWrap}>
            <Ionicons name="heart-outline" size={32} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>You&apos;ve seen everyone!</Text>
          <Text style={styles.emptyText}>
            Come back later to discover more people, or start the deck again.
          </Text>

          <Pressable style={styles.restartButton} onPress={resetDiscover}>
            <Text style={styles.restartText}>Start Again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'right', 'left']} style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>matrix.</Text>
            <Text style={styles.subtitle}>Discover your connection</Text>
          </View>

          <Pressable
            onPress={() => router.push('/(tabs)/matches')}
            style={styles.likeCounter}
            accessibilityLabel={`${likedUserIds.length} liked profiles`}
          >
            <Ionicons name="heart" size={18} color={colors.primary} />
            <Text style={styles.counterText}>{likedUserIds.length}</Text>
          </Pressable>
        </View>

        {/* Section heading */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Discover</Text>
          <Text style={styles.profileCount}>
            {currentIndex + 1} / {candidates.length}
          </Text>
        </View>

        {/* Profile Card */}
        <Pressable
          onPress={handleOpenProfile}
          accessibilityRole="button"
          accessibilityLabel={`View ${user.name}'s full profile`}
          style={styles.card}
        >
          <Image
            source={{ uri: user.avatarUrl }}
            style={styles.profileImage}
            resizeMode="cover"
          />

          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {user.name}, {user.age}
              </Text>
              <View style={styles.viewHintPill}>
                <Text style={styles.viewHintText}>View profile</Text>
                <Ionicons
                  name="chevron-forward"
                  size={13}
                  color={colors.primary}
                />
              </View>
            </View>

            <Text style={styles.bio}>{user.bio}</Text>

            <View style={styles.divider} />

            <Text style={styles.valuesTitle}>A little about their values</Text>

            <View style={styles.valuesContainer}>
              {Object.entries(user.values).map(([key, value]) => (
                <View key={key} style={styles.valueTag}>
                  <Text style={styles.valueLabel}>
                    {key === 'kids'
                      ? '👶'
                      : key === 'money'
                        ? '💰'
                        : key === 'religion'
                          ? '🙏'
                          : '🌿'}{' '}
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </Pressable>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.passButton,
              pressed && styles.pressed,
            ]}
            onPress={() => passUser(user.id)}
          >
            <Ionicons name="close" size={20} color={colors.textPrimary} />
            <Text style={styles.passText}>Pass</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.likeButton,
              pressed && styles.pressed,
            ]}
            onPress={() => likeUser(user.id)}
          >
            <Ionicons name="heart" size={19} color={colors.surface} />
            <Text style={styles.likeText}>Like</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>Good connections start with a hello.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: -0.8,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  likeCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    gap: 6,
  },
  counterText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '700',
  },
  profileCount: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  profileImage: {
    width: '100%',
    height: 320,
    backgroundColor: colors.surfaceMuted,
  },
  profileInfo: {
    padding: 18,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    flex: 1,
  },
  viewHintPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  viewHintText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  bio: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  valuesTitle: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 11,
  },
  valuesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  valueTag: {
    backgroundColor: colors.surfaceMuted,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },
  valueLabel: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: 20,
  },
  passButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  likeButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  passText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  likeText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  footer: {
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 12,
    marginTop: 22,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyIconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 8,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  restartButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 22,
  },
  restartText: {
    color: colors.surface,
    fontWeight: '700',
    fontSize: 15,
  },
});
