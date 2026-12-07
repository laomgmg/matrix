import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams, type Href } from 'expo-router';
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
import { MOCK_USERS } from '@/data/mockUsers';
import { colors } from '@/theme/tokens';

export default function UserProfileDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { likedUserIds, likeUser, passUser } = useDiscover();
  const { startConversation } = useChat();

  const user = MOCK_USERS.find((item) => item.id === id);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/discover');
    }
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
          </Pressable>
        </View>
        <View style={styles.missingContainer}>
          <Text style={styles.missingTitle}>Profile not found</Text>
          <Pressable style={styles.primaryButton} onPress={handleBack}>
            <Text style={styles.primaryButtonText}>Return to Discover</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isLiked = likedUserIds.includes(user.id);

  const handleLike = () => {
    likeUser(user.id);
    handleBack();
  };

  const handlePass = () => {
    passUser(user.id);
    handleBack();
  };

  const handleMessage = () => {
    if (!isLiked) {
      likeUser(user.id);
    }
    const conversationId = startConversation(user);
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Image
            source={{ uri: user.avatarUrl }}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={styles.floatingBack}
          >
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>
              {user.name}, {user.age}
            </Text>
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark" size={12} color={colors.surface} />
            </View>
          </View>

          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bio}>{user.bio}</Text>

          <Text style={styles.sectionTitle}>Values</Text>
          <View style={styles.valuesGrid}>
            {Object.entries(user.values).map(([key, value]) => (
              <View key={key} style={styles.valueChip}>
                <Text style={styles.valueKey}>{key.toUpperCase()}</Text>
                <Text style={styles.valueVal}>{value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actions}>
            {!isLiked ? (
              <Pressable style={styles.passButton} onPress={handlePass}>
                <Ionicons name="close" size={20} color={colors.textPrimary} />
                <Text style={styles.passText}>Pass</Text>
              </Pressable>
            ) : null}

            <Pressable
              style={[styles.primaryButton, styles.flexButton]}
              onPress={isLiked ? handleMessage : handleLike}
            >
              <Ionicons
                name={isLiked ? 'chatbubble-ellipses-outline' : 'heart'}
                size={18}
                color={colors.surface}
              />
              <Text style={styles.primaryButtonText}>
                {isLiked ? 'Message' : 'Like'}
              </Text>
            </Pressable>

            {!isLiked ? (
              <Pressable
                style={styles.messageOnlyButton}
                onPress={handleMessage}
                accessibilityLabel={`Message ${user.name}`}
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color={colors.primary}
                />
              </Pressable>
            ) : null}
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
    paddingBottom: 32,
  },
  topBar: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    position: 'relative',
    height: 360,
    backgroundColor: colors.surfaceMuted,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  floatingBack: {
    position: 'absolute',
    top: 14,
    left: 14,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  name: {
    fontSize: 25,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  verifiedBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 8,
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  valuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  valueChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minWidth: '47%',
  },
  valueKey: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 2,
  },
  valueVal: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  flexButton: {
    flex: 1,
  },
  passButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 15,
  },
  passText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingVertical: 15,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.surface,
  },
  messageOnlyButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
