/** Represents a single message inside a conversation thread. */
export interface ChatMessage {
  id: string;
  sender: 'me' | 'them';
  text: string;
  timestamp: string;
  attachmentLabel?: string;
}

/** Represents a matched student conversation thread in Messages and Chat. */
export interface Conversation {
  id: string;
  participantId: string;
  name: string;
  avatarUrl: string;
  isVerified: boolean;
  isOnline: boolean;
  matchReason: string;
  matchedDateLabel: string;
  unreadCount: number;
  lastActivityLabel: string;
  isTyping?: boolean;
  isMuted?: boolean;
  isBlocked?: boolean;
  messages: ChatMessage[];
}
