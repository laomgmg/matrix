import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChat } from '@/context/ChatContext';
import { colors } from '@/theme/tokens';

export default function BlockedAccountsScreen() {
  const { conversations, unblockConversation } = useChat();
  const blockedConversations = conversations.filter((item) => item.isBlocked);

  return (
    <SafeAreaView edges={['top', 'right', 'left']} style={styles.safeArea}>
      <View style={styles.topBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to settings"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>
        <Text style={styles.topTitle}>Blocked accounts</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {blockedConversations.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={30}
              color={colors.primary}
            />
            <Text style={styles.emptyTitle}>No blocked accounts</Text>
            <Text style={styles.emptySubtitle}>
              Anyone you block in Chat will appear here so you can unblock them
              anytime.
            </Text>
          </View>
        ) : (
          <View style={styles.card}>
            {blockedConversations.map((item, index) => (
              <View
                key={item.id}
                style={[styles.row, index > 0 && styles.borderTop]}
              >
                <Image
                  source={{ uri: item.avatarUrl }}
                  style={styles.avatar}
                />
                <Text style={styles.name}>{item.name}</Text>
                <Pressable
                  onPress={() => unblockConversation(item.id)}
                  style={styles.unblockButton}
                >
                  <Text style={styles.unblockText}>Unblock</Text>
                </Pressable>
              </View>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  topTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  spacer: {
    width: 40,
  },
  content: {
    padding: 20,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surfaceMuted,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  unblockButton: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  unblockText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
});
