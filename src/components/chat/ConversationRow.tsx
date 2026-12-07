import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { CHAT_COLORS } from '@/styles/chatTheme';
import type { Conversation } from '@/types/chat';

interface ConversationRowProps {
  conversation: Conversation;
  showDivider: boolean;
  onPress: () => void;
}

/** Single conversation preview row inside the Messages card. */
export default function ConversationRow({
  conversation,
  showDivider,
  onPress,
}: ConversationRowProps) {
  const lastMessage = conversation.messages[conversation.messages.length - 1];
  const hasUnread = conversation.unreadCount > 0;

  let previewText = `You matched with ${conversation.name}! Say hi`;
  if (conversation.isTyping) {
    previewText = 'Typing...';
  } else if (lastMessage) {
    previewText =
      lastMessage.sender === 'me'
        ? `You: ${lastMessage.text}`
        : lastMessage.text;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open chat with ${conversation.name}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        showDivider && styles.divider,
        pressed && styles.pressedRow,
      ]}
    >
      <View style={styles.avatarWrap}>
        <Image
          source={{ uri: conversation.avatarUrl }}
          style={styles.avatar}
        />
        {conversation.isOnline ? <View style={styles.onlineDot} /> : null}
      </View>

      <View style={styles.body}>
        <View style={styles.topLine}>
          <View style={styles.nameRow}>
            <Text numberOfLines={1} style={styles.name}>
              {conversation.name}
            </Text>
            {conversation.isVerified ? (
              <Ionicons
                name="checkmark-circle"
                size={15}
                color={CHAT_COLORS.primary}
              />
            ) : null}
            {conversation.isMuted ? (
              <Ionicons
                name="volume-mute-outline"
                size={13}
                color={CHAT_COLORS.textMuted}
              />
            ) : null}
          </View>
          <Text style={styles.time}>{conversation.lastActivityLabel}</Text>
        </View>

        <View style={styles.bottomLine}>
          <Text
            numberOfLines={1}
            style={[
              styles.preview,
              hasUnread && styles.unreadPreview,
              conversation.isTyping && styles.typingPreview,
            ]}
          >
            {previewText}
          </Text>
          {hasUnread ? (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>
                {conversation.unreadCount > 99 ? '99+' : conversation.unreadCount}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  pressedRow: {
    backgroundColor: '#FAF7FD',
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: CHAT_COLORS.border,
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: CHAT_COLORS.surfaceMuted,
  },
  onlineDot: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: CHAT_COLORS.online,
    borderWidth: 2,
    borderColor: CHAT_COLORS.surface,
  },
  body: {
    flex: 1,
    gap: 5,
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  nameRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: CHAT_COLORS.textPrimary,
    flexShrink: 1,
  },
  time: {
    fontSize: 11,
    color: CHAT_COLORS.textMuted,
  },
  bottomLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  preview: {
    flex: 1,
    fontSize: 13,
    color: CHAT_COLORS.textSecondary,
  },
  unreadPreview: {
    color: CHAT_COLORS.textPrimary,
    fontWeight: '600',
  },
  typingPreview: {
    color: CHAT_COLORS.primary,
    fontWeight: '600',
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    backgroundColor: CHAT_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadCount: {
    fontSize: 11,
    fontWeight: '700',
    color: CHAT_COLORS.surface,
  },
});
