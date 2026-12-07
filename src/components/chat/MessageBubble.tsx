import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { CHAT_COLORS } from '@/styles/chatTheme';
import type { ChatMessage } from '@/types/chat';

interface MessageBubbleProps {
  message: ChatMessage;
}

/** Renders an incoming or outgoing chat message bubble with its timestamp. */
export default function MessageBubble({ message }: MessageBubbleProps) {
  const isMe = message.sender === 'me';

  return (
    <View style={[styles.wrapper, isMe ? styles.wrapperMe : styles.wrapperThem]}>
      <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
        {message.attachmentLabel ? (
          <View
            style={[
              styles.attachmentChip,
              isMe ? styles.attachmentChipMe : styles.attachmentChipThem,
            ]}
          >
            <Ionicons
              name="attach-outline"
              size={13}
              color={isMe ? CHAT_COLORS.surface : CHAT_COLORS.primary}
            />
            <Text
              style={[
                styles.attachmentText,
                isMe ? styles.attachmentTextMe : styles.attachmentTextThem,
              ]}
            >
              {message.attachmentLabel}
            </Text>
          </View>
        ) : null}

        <Text style={[styles.text, isMe ? styles.textMe : styles.textThem]}>
          {message.text}
        </Text>
      </View>

      <Text style={[styles.timestamp, isMe ? styles.timestampMe : styles.timestampThem]}>
        {message.timestamp}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
    maxWidth: '82%',
  },
  wrapperMe: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  wrapperThem: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  bubbleMe: {
    backgroundColor: CHAT_COLORS.primary,
    borderBottomRightRadius: 6,
  },
  bubbleThem: {
    backgroundColor: CHAT_COLORS.surface,
    borderWidth: 1,
    borderColor: CHAT_COLORS.border,
    borderBottomLeftRadius: 6,
  },
  attachmentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    marginBottom: 6,
    alignSelf: 'flex-start',
  },
  attachmentChipMe: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  attachmentChipThem: {
    backgroundColor: CHAT_COLORS.primarySoft,
  },
  attachmentText: {
    fontSize: 12,
    fontWeight: '600',
  },
  attachmentTextMe: {
    color: CHAT_COLORS.surface,
  },
  attachmentTextThem: {
    color: CHAT_COLORS.primary,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  textMe: {
    color: CHAT_COLORS.surface,
  },
  textThem: {
    color: CHAT_COLORS.textPrimary,
  },
  timestamp: {
    marginTop: 5,
    fontSize: 10,
    color: CHAT_COLORS.textMuted,
  },
  timestampMe: {
    paddingRight: 4,
  },
  timestampThem: {
    paddingLeft: 4,
  },
});
