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
import { useChat } from '@/context/ChatContext';
import { useDiscover } from '@/context/DiscoverContext';
import { colors } from '@/theme/tokens';
import type { UserProfile } from '@/types/user';

export default function MatchesScreen() {
  const { likedUsers } = useDiscover();
  const { startConversation } = useChat();

  const handleOpenProfile = (userId: string) => {
    router.push({
      pathname: '/user/[id]',
      params: { id: userId },
    } as unknown as Href);
  };

  const handleStartChat = (user: UserProfile) => {
    const conversationId = startConversation(user);
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  return (
    <SafeAreaView edges={['top', 'right', 'left']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>Matches</Text>
        <Text style={styles.subtitle}>
          People you liked in Discover appear here.
        </Text>

        {likedUsers.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIconWrap}>
              <Ionicons name="heart-outline" size={28} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>No matches yet</Text>
            <Text style={styles.emptyBody}>
              Tap Like on profiles in Discover to connect and start chatting.
            </Text>
            <Pressable
              style={styles.ctaButton}
              onPress={() => router.push('/(tabs)/discover')}
            >
              <Text style={styles.ctaText}>Go to Discover</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.list}>
            {likedUsers.map((user) => (
              <Pressable
                key={user.id}
                onPress={() => handleOpenProfile(user.id)}
                style={styles.card}
              >
                <Image
                  source={{ uri: user.avatarUrl }}
                  style={styles.avatar}
                />
                <View style={styles.info}>
                  <Text style={styles.name}>
                    {user.name}, {user.age}
                  </Text>
                  <Text numberOfLines={2} style={styles.bio}>
                    {user.bio}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Message ${user.name}`}
                  onPress={() => handleStartChat(user)}
                  style={styles.messageButton}
                >
                  <Ionicons
                    name="chatbubble-ellipses-outline"
                    size={18}
                    color={colors.surface}
                  />
                </Pressable>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  heading: {
    fontSize: 27,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 3,
    marginBottom: 20,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingVertical: 34,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  emptyBody: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 18,
  },
  ctaButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 14,
  },
  ctaText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: '700',
  },
  list: {
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surfaceMuted,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  bio: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 17,
  },
  messageButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
