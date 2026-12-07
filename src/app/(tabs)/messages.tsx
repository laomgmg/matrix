import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConversationRow from '@/components/chat/ConversationRow';
import NewMessageModal from '@/components/chat/NewMessageModal';
import { useChat } from '@/context/ChatContext';
import { useConnections } from '@/context/ConnectionsContext';
import { CHAT_COLORS } from '@/styles/chatTheme';
import type { UserProfile } from '@/types/user';

/** Displays the searchable list of active conversations matching the Figma design. */
export default function MessagesScreen() {
  const { conversations, startConversation } = useChat();
  const { blockedIds } = useConnections();
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const visibleConversations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return conversations.filter((item) => {
      if (item.isBlocked || blockedIds.includes(item.participantId)) {
        return false;
      }
      if (!query) {
        return true;
      }
      const lastMsg =
        item.messages[item.messages.length - 1]?.text.toLowerCase() ?? '';
      return (
        item.name.toLowerCase().includes(query) || lastMsg.includes(query)
      );
    });
  }, [conversations, blockedIds, searchQuery]);

  const handleOpenChat = (conversationId: string) => {
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  const handleSelectNewMatch = (user: UserProfile) => {
    setIsComposeOpen(false);
    const conversationId = startConversation(user);
    handleOpenChat(conversationId);
  };

  return (
    <SafeAreaView
      edges={['top', 'right', 'left']}
      style={styles.safeArea}
    >
      <View style={styles.screen}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={styles.title}>Messages</Text>
              <Text style={styles.subtitle}>Keep the good energy going.</Text>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Start a new conversation"
              onPress={() => setIsComposeOpen(true)}
              style={({ pressed }) => [
                styles.composeButton,
                pressed && styles.composeButtonPressed,
              ]}
            >
              <Ionicons
                name="create-outline"
                size={20}
                color={CHAT_COLORS.textPrimary}
              />
            </Pressable>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons
              name="search-outline"
              size={18}
              color={CHAT_COLORS.textSecondary}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search conversations"
              placeholderTextColor={CHAT_COLORS.textMuted}
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
            />
            {searchQuery.length > 0 ? (
              <Pressable
                accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')}
                hitSlop={8}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={CHAT_COLORS.textMuted}
                />
              </Pressable>
            ) : null}
          </View>

          {/* Conversation List Card */}
          {visibleConversations.length > 0 ? (
            <View style={styles.card}>
              {visibleConversations.map((conversation, index) => (
                <ConversationRow
                  key={conversation.id}
                  conversation={conversation}
                  showDivider={index !== visibleConversations.length - 1}
                  onPress={() => handleOpenChat(conversation.id)}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyCard}>
              <View style={styles.emptyIconWrap}>
                <Ionicons
                  name="chatbubbles-outline"
                  size={26}
                  color={CHAT_COLORS.primary}
                />
              </View>
              <Text style={styles.emptyTitle}>
                {searchQuery.trim()
                  ? 'No matching conversations'
                  : 'No messages yet'}
              </Text>
              <Text style={styles.emptyBody}>
                {searchQuery.trim()
                  ? 'Try searching for another name or message keyword.'
                  : 'Tap the compose button above to start chatting with a match.'}
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      <NewMessageModal
        visible={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        onSelectUser={handleSelectNewMatch}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CHAT_COLORS.background,
  },
  screen: {
    flex: 1,
    backgroundColor: CHAT_COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  headerCopy: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: CHAT_COLORS.textPrimary,
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 12,
    color: CHAT_COLORS.textSecondary,
    marginTop: 2,
  },
  composeButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: CHAT_COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
  },
  composeButtonPressed: {
    backgroundColor: CHAT_COLORS.primarySoft,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CHAT_COLORS.surfaceMuted,
    borderRadius: 16,
    height: 46,
    paddingHorizontal: 14,
    gap: 9,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: CHAT_COLORS.textPrimary,
    paddingVertical: 0,
  },
  card: {
    backgroundColor: CHAT_COLORS.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
  },
  emptyCard: {
    backgroundColor: CHAT_COLORS.surface,
    borderRadius: 20,
    paddingVertical: 34,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
  },
  emptyIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: CHAT_COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
    marginBottom: 4,
  },
  emptyBody: {
    fontSize: 13,
    color: CHAT_COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },
});
