import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MessageBubble from '@/components/chat/MessageBubble';
import TypingIndicator from '@/components/chat/TypingIndicator';
import { useChat } from '@/context/ChatContext';
import { useConnections } from '@/context/ConnectionsContext';
import { useProfile } from '@/context/ProfileContext';
import { CHAT_COLORS } from '@/styles/chatTheme';
import type { ChatMessage } from '@/types/chat';

const QUICK_EMOJIS = ['😄', '🔥', '❤️', '🎶', '✨', '🙌', '☕', '📚'];
const QUICK_ATTACHMENTS = [
  'Campus Coffee Spot',
  'Afrobeats Playlist',
  'Study Session Pin',
];

/** Active conversation detail screen matching the Team Matrix Figma design. */
export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile } = useProfile();
  const {
    getConversation,
    markAsRead,
    sendMessage,
    toggleMute,
    blockConversation,
    deleteConversation,
  } = useChat();
  const { blockUser } = useConnections();

  const conversation = id ? getConversation(id) : undefined;
  const [draft, setDraft] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<string | null>(
    null
  );
  const [activeTray, setActiveTray] = useState<'emoji' | 'attach' | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  useEffect(() => {
    if (id && conversation && conversation.unreadCount > 0) {
      markAsRead(id);
    }
  }, [id, conversation, markAsRead]);

  useEffect(() => {
    if (!conversation) {
      return;
    }
    const timer = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 80);
    return () => clearTimeout(timer);
  }, [conversation?.messages.length, conversation?.isTyping, conversation]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/messages');
    }
  };

  if (!conversation || conversation.isBlocked) {
    return (
      <SafeAreaView
        edges={['top', 'right', 'bottom', 'left']}
        style={styles.safeArea}
      >
        <View style={styles.topBar}>
          <Pressable
            accessibilityLabel="Back to messages"
            onPress={handleBack}
            style={styles.iconButton}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={CHAT_COLORS.textPrimary}
            />
          </Pressable>
          <Text style={styles.missingHeaderTitle}>Conversation</Text>
          <View style={styles.iconButton} />
        </View>
        <View style={styles.missingBody}>
          <Text style={styles.missingTitle}>Conversation unavailable</Text>
          <Text style={styles.missingSubtitle}>
            This chat may have been blocked or removed.
          </Text>
          <Pressable
            onPress={() => router.replace('/messages')}
            style={styles.returnButton}
          >
            <Text style={styles.returnButtonText}>Back to Messages</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const canSend = draft.trim().length > 0 || Boolean(pendingAttachment);

  const handleSend = () => {
    if (!canSend) {
      return;
    }
    sendMessage(conversation.id, draft, pendingAttachment ?? undefined);
    setDraft('');
    setPendingAttachment(null);
    setActiveTray(null);
  };

  const handleBlock = () => {
    setIsMenuOpen(false);
    Alert.alert(
      `Block ${conversation.name}?`,
      'They will no longer appear in your messages list.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Block',
          style: 'destructive',
          onPress: () => {
            blockConversation(conversation.id);
            blockUser(conversation.participantId);
            router.replace('/messages');
          },
        },
      ]
    );
  };

  const handleDelete = () => {
    setIsMenuOpen(false);
    Alert.alert(
      'Delete conversation?',
      'This removes the local chat history from your inbox.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteConversation(conversation.id);
            router.replace('/messages');
          },
        },
      ]
    );
  };

  const userInitials = profile.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const myPhotoUri = profile.photoUris[0];

  return (
    <SafeAreaView
      edges={['top', 'right', 'bottom', 'left']}
      style={styles.safeArea}
    >
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBack}
            style={styles.iconButton}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={CHAT_COLORS.textPrimary}
            />
          </Pressable>

          <View style={styles.profileSummary}>
            <Image
              source={{ uri: conversation.avatarUrl }}
              style={styles.headerAvatar}
            />
            <View style={styles.headerTextWrap}>
              <Text numberOfLines={1} style={styles.headerName}>
                {conversation.name}
              </Text>
              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDot,
                    !conversation.isOnline && styles.statusDotOffline,
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    !conversation.isOnline && styles.statusTextOffline,
                  ]}
                >
                  {conversation.isOnline ? 'Online' : 'Offline'}
                </Text>
              </View>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Conversation options"
            onPress={() => setIsMenuOpen(true)}
            style={styles.iconButton}
          >
            <Ionicons
              name="ellipsis-horizontal"
              size={22}
              color={CHAT_COLORS.textPrimary}
            />
          </Pressable>
        </View>

        {/* Safety Banner */}
        <View style={styles.safetyBanner}>
          <Ionicons
            name="shield-checkmark-outline"
            size={15}
            color={CHAT_COLORS.safetyBannerText}
          />
          <Text style={styles.safetyText}>
            Keep personal details private until you feel comfortable.
          </Text>
        </View>

        {/* Message List */}
        <FlatList
          ref={listRef}
          data={conversation.messages}
          keyExtractor={(item) => item.id}
          style={styles.messageList}
          contentContainerStyle={styles.messageListContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            <View style={styles.matchHeader}>
              <View style={styles.datePill}>
                <Text style={styles.datePillText}>
                  {conversation.matchedDateLabel}
                </Text>
              </View>

              <View style={styles.matchAvatars}>
                <Image
                  source={{ uri: conversation.avatarUrl }}
                  style={styles.matchAvatar}
                />
                <View style={styles.heartBadge}>
                  <Ionicons
                    name="heart-outline"
                    size={16}
                    color={CHAT_COLORS.danger}
                  />
                </View>
                {myPhotoUri ? (
                  <Image
                    source={{ uri: myPhotoUri }}
                    style={styles.matchAvatar}
                  />
                ) : (
                  <View style={[styles.matchAvatar, styles.initialsAvatar]}>
                    <Text style={styles.initialsText}>{userInitials}</Text>
                  </View>
                )}
              </View>

              <Text style={styles.matchTitle}>
                You matched with {conversation.name}
              </Text>
              <Text style={styles.matchReason}>{conversation.matchReason}</Text>
            </View>
          }
          renderItem={({ item }) => <MessageBubble message={item} />}
          ListFooterComponent={
            conversation.isTyping ? <TypingIndicator /> : undefined
          }
        />

        {/* Optional Attachment / Emoji Tray */}
        {activeTray === 'emoji' ? (
          <View style={styles.tray}>
            {QUICK_EMOJIS.map((emoji) => (
              <Pressable
                key={emoji}
                onPress={() => setDraft((prev) => `${prev}${emoji}`)}
                style={styles.emojiButton}
              >
                <Text style={styles.emojiText}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {activeTray === 'attach' ? (
          <View style={styles.tray}>
            {QUICK_ATTACHMENTS.map((label) => {
              const selected = pendingAttachment === label;
              return (
                <Pressable
                  key={label}
                  onPress={() => {
                    setPendingAttachment(selected ? null : label);
                    setActiveTray(null);
                  }}
                  style={[
                    styles.attachOption,
                    selected && styles.attachOptionSelected,
                  ]}
                >
                  <Ionicons
                    name="attach-outline"
                    size={14}
                    color={selected ? CHAT_COLORS.surface : CHAT_COLORS.primary}
                  />
                  <Text
                    style={[
                      styles.attachOptionText,
                      selected && styles.attachOptionTextSelected,
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {pendingAttachment ? (
          <View style={styles.pendingAttachmentBar}>
            <Ionicons
              name="attach-outline"
              size={14}
              color={CHAT_COLORS.primary}
            />
            <Text style={styles.pendingAttachmentText}>
              Attached: {pendingAttachment}
            </Text>
            <Pressable
              accessibilityLabel="Remove attachment"
              onPress={() => setPendingAttachment(null)}
            >
              <Ionicons
                name="close-circle"
                size={16}
                color={CHAT_COLORS.textMuted}
              />
            </Pressable>
          </View>
        ) : null}

        {/* Bottom Composer */}
        <View style={styles.composerBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add attachment"
            onPress={() =>
              setActiveTray((curr) => (curr === 'attach' ? null : 'attach'))
            }
            style={styles.attachButton}
          >
            <Ionicons
              name="attach-outline"
              size={22}
              color={
                activeTray === 'attach' || pendingAttachment
                  ? CHAT_COLORS.primary
                  : CHAT_COLORS.textMuted
              }
            />
          </Pressable>

          <View style={styles.inputPill}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Write a message..."
              placeholderTextColor={CHAT_COLORS.textMuted}
              style={styles.textInput}
              multiline
              maxLength={500}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Toggle emoji picker"
              onPress={() =>
                setActiveTray((curr) => (curr === 'emoji' ? null : 'emoji'))
              }
              hitSlop={6}
            >
              <Ionicons
                name="happy-outline"
                size={21}
                color={
                  activeTray === 'emoji'
                    ? CHAT_COLORS.primary
                    : CHAT_COLORS.textSecondary
                }
              />
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Send message"
            onPress={handleSend}
            disabled={!canSend}
            style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
          >
            <Ionicons
              name="paper-plane-outline"
              size={20}
              color={CHAT_COLORS.surface}
            />
          </Pressable>
        </View>
      </KeyboardAvoidingView>

      {/* Options Menu Modal */}
      <Modal
        animationType="fade"
        transparent
        visible={isMenuOpen}
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <Pressable
          style={styles.menuBackdrop}
          onPress={() => setIsMenuOpen(false)}
        >
          <View style={styles.menuCard}>
            <Pressable
              onPress={() => {
                toggleMute(conversation.id);
                setIsMenuOpen(false);
              }}
              style={styles.menuItem}
            >
              <Ionicons
                name={
                  conversation.isMuted
                    ? 'notifications-outline'
                    : 'volume-mute-outline'
                }
                size={19}
                color={CHAT_COLORS.textPrimary}
              />
              <Text style={styles.menuItemText}>
                {conversation.isMuted
                  ? 'Unmute notifications'
                  : 'Mute notifications'}
              </Text>
            </Pressable>

            <Pressable onPress={handleBlock} style={styles.menuItem}>
              <Ionicons
                name="ban-outline"
                size={19}
                color={CHAT_COLORS.danger}
              />
              <Text style={[styles.menuItemText, styles.menuItemDanger]}>
                Block {conversation.name}
              </Text>
            </Pressable>

            <Pressable onPress={handleDelete} style={styles.menuItem}>
              <Ionicons
                name="trash-outline"
                size={19}
                color={CHAT_COLORS.danger}
              />
              <Text style={[styles.menuItemText, styles.menuItemDanger]}>
                Delete conversation
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CHAT_COLORS.surface,
  },
  flex: {
    flex: 1,
  },
  topBar: {
    height: 60,
    backgroundColor: CHAT_COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: CHAT_COLORS.border,
  },
  iconButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
  },
  profileSummary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 6,
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: CHAT_COLORS.surfaceMuted,
  },
  headerTextWrap: {
    flex: 1,
  },
  headerName: {
    fontSize: 15,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 1,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: CHAT_COLORS.online,
  },
  statusDotOffline: {
    backgroundColor: CHAT_COLORS.textMuted,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: CHAT_COLORS.online,
  },
  statusTextOffline: {
    color: CHAT_COLORS.textMuted,
  },
  safetyBanner: {
    backgroundColor: CHAT_COLORS.safetyBannerBg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  safetyText: {
    fontSize: 11,
    fontWeight: '500',
    color: CHAT_COLORS.safetyBannerText,
  },
  messageList: {
    flex: 1,
    backgroundColor: CHAT_COLORS.background,
  },
  messageListContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 14,
  },
  matchHeader: {
    alignItems: 'center',
    marginBottom: 22,
  },
  datePill: {
    backgroundColor: CHAT_COLORS.pillBackground,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 18,
  },
  datePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: CHAT_COLORS.textSubtle,
  },
  matchAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  matchAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: CHAT_COLORS.surface,
    backgroundColor: CHAT_COLORS.surfaceMuted,
  },
  initialsAvatar: {
    backgroundColor: CHAT_COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    fontSize: 14,
    fontWeight: '700',
    color: CHAT_COLORS.primary,
  },
  heartBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: CHAT_COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -4,
    zIndex: 1,
  },
  matchTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
  },
  matchReason: {
    fontSize: 11,
    color: CHAT_COLORS.textSecondary,
    marginTop: 3,
    textAlign: 'center',
  },
  tray: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    backgroundColor: CHAT_COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: CHAT_COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  emojiButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: CHAT_COLORS.inputSurface,
  },
  emojiText: {
    fontSize: 18,
  },
  attachOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: CHAT_COLORS.primarySoft,
  },
  attachOptionSelected: {
    backgroundColor: CHAT_COLORS.primary,
  },
  attachOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: CHAT_COLORS.primary,
  },
  attachOptionTextSelected: {
    color: CHAT_COLORS.surface,
  },
  pendingAttachmentBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: CHAT_COLORS.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 7,
  },
  pendingAttachmentText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: CHAT_COLORS.primary,
  },
  composerBar: {
    backgroundColor: CHAT_COLORS.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: CHAT_COLORS.border,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  attachButton: {
    width: 36,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputPill: {
    flex: 1,
    minHeight: 44,
    maxHeight: 108,
    backgroundColor: CHAT_COLORS.inputSurface,
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 12,
    paddingVertical: 6,
    gap: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: CHAT_COLORS.textPrimary,
    paddingVertical: 4,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: CHAT_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    opacity: 0.5,
  },
  menuBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(48, 40, 61, 0.25)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    paddingTop: 64,
    paddingRight: 16,
  },
  menuCard: {
    width: 220,
    backgroundColor: CHAT_COLORS.surface,
    borderRadius: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  menuItemText: {
    fontSize: 14,
    fontWeight: '600',
    color: CHAT_COLORS.textPrimary,
  },
  menuItemDanger: {
    color: CHAT_COLORS.danger,
  },
  missingHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
  },
  missingBody: {
    flex: 1,
    backgroundColor: CHAT_COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  missingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
    marginBottom: 6,
  },
  missingSubtitle: {
    fontSize: 13,
    color: CHAT_COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 18,
  },
  returnButton: {
    backgroundColor: CHAT_COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14,
  },
  returnButtonText: {
    color: CHAT_COLORS.surface,
    fontSize: 14,
    fontWeight: '700',
  },
});
