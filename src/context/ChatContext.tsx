import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_CONVERSATIONS, MOCK_AUTO_REPLIES } from '@/data/mockChats';
import type { ChatMessage, Conversation } from '@/types/chat';
import type { UserProfile } from '@/types/user';

interface ChatContextValue {
  conversations: Conversation[];
  totalUnreadCount: number;
  getConversation: (conversationId: string) => Conversation | undefined;
  sendMessage: (
    conversationId: string,
    text: string,
    attachmentLabel?: string
  ) => void;
  markAsRead: (conversationId: string) => void;
  startConversation: (user: UserProfile) => string;
  toggleMute: (conversationId: string) => void;
  blockConversation: (conversationId: string) => void;
  unblockByParticipantId: (participantId: string) => void;
  deleteConversation: (conversationId: string) => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

/** Formats the current local time as e.g. "4:22 PM". */
function formatCurrentTime(): string {
  return new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/** Provides in-memory conversation state and simulated live replies across chat routes. */
export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_CONVERSATIONS
  );
  const replyTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>[]>>(
    new Map()
  );

  // Clear any pending simulated typing/reply timers when the provider unmounts.
  useEffect(() => {
    const timersMap = replyTimersRef.current;
    return () => {
      timersMap.forEach((timers) => timers.forEach(clearTimeout));
      timersMap.clear();
    };
  }, []);

  const clearTimersForConversation = useCallback((conversationId: string) => {
    const existing = replyTimersRef.current.get(conversationId);
    if (existing) {
      existing.forEach(clearTimeout);
      replyTimersRef.current.delete(conversationId);
    }
  }, []);

  const totalUnreadCount = useMemo(
    () =>
      conversations
        .filter((item) => !item.isBlocked)
        .reduce((sum, item) => sum + item.unreadCount, 0),
    [conversations]
  );

  const getConversation = useCallback(
    (conversationId: string) =>
      conversations.find((item) => item.id === conversationId),
    [conversations]
  );

  const markAsRead = useCallback((conversationId: string) => {
    setConversations((current) =>
      current.map((item) =>
        item.id === conversationId && item.unreadCount > 0
          ? { ...item, unreadCount: 0 }
          : item
      )
    );
  }, []);

  const sendMessage = useCallback(
    (conversationId: string, text: string, attachmentLabel?: string) => {
      const trimmed = text.trim();
      if (!trimmed && !attachmentLabel) {
        return;
      }

      const outgoing: ChatMessage = {
        id: `${conversationId}-${Date.now()}`,
        sender: 'me',
        text: trimmed || `Shared ${attachmentLabel}`,
        timestamp: formatCurrentTime(),
        attachmentLabel,
      };

      setConversations((current) => {
        const updated = current.map((item) =>
          item.id === conversationId
            ? {
                ...item,
                unreadCount: 0,
                isTyping: false,
                lastActivityLabel: 'Just now',
                messages: [...item.messages, outgoing],
              }
            : item
        );
        const target = updated.find((item) => item.id === conversationId);
        if (!target) {
          return updated;
        }
        return [target, ...updated.filter((item) => item.id !== conversationId)];
      });

      // Trigger a realistic brief typing state followed by a simulated reply.
      clearTimersForConversation(conversationId);
      const typingStart = setTimeout(() => {
        setConversations((current) =>
          current.map((item) =>
            item.id === conversationId && !item.isBlocked
              ? { ...item, isTyping: true }
              : item
          )
        );
      }, 450);

      const replyDeliver = setTimeout(() => {
        const replyText =
          MOCK_AUTO_REPLIES[Math.floor(Math.random() * MOCK_AUTO_REPLIES.length)];
        const incoming: ChatMessage = {
          id: `${conversationId}-reply-${Date.now()}`,
          sender: 'them',
          text: replyText,
          timestamp: formatCurrentTime(),
        };

        setConversations((current) =>
          current.map((item) =>
            item.id === conversationId && !item.isBlocked
              ? {
                  ...item,
                  isTyping: false,
                  lastActivityLabel: 'Just now',
                  messages: [...item.messages, incoming],
                }
              : item
          )
        );
      }, 1900);

      replyTimersRef.current.set(conversationId, [typingStart, replyDeliver]);
    },
    [clearTimersForConversation]
  );

  const startConversation = useCallback(
    (user: UserProfile): string => {
      const existing = conversations.find(
        (item) => item.participantId === user.id || item.name === user.name
      );
      if (existing) {
        if (existing.isBlocked) {
          setConversations((current) =>
            current.map((item) =>
              item.id === existing.id ? { ...item, isBlocked: false } : item
            )
          );
        }
        return existing.id;
      }

      const firstName = user.name.split(' ')[0];
      const newId = `user-${user.id}`;
      const newConversation: Conversation = {
        id: newId,
        participantId: user.id,
        name: firstName,
        avatarUrl: user.photos[0] ?? '',
        isVerified: user.isVerified,
        isOnline: user.isOnline,
        matchReason:
          user.interests.length > 0
            ? `Because you both love ${user.interests.slice(0, 2).join(' & ')}`
            : `Both on campus in ${user.department}`,
        matchedDateLabel: 'Today',
        unreadCount: 0,
        lastActivityLabel: 'New',
        messages: [],
      };

      setConversations((current) => [newConversation, ...current]);
      return newId;
    },
    [conversations]
  );

  const toggleMute = useCallback((conversationId: string) => {
    setConversations((current) =>
      current.map((item) =>
        item.id === conversationId ? { ...item, isMuted: !item.isMuted } : item
      )
    );
  }, []);

  const blockConversation = useCallback(
    (conversationId: string) => {
      clearTimersForConversation(conversationId);
      setConversations((current) =>
        current.map((item) =>
          item.id === conversationId
            ? { ...item, isBlocked: true, isTyping: false, unreadCount: 0 }
            : item
        )
      );
    },
    [clearTimersForConversation]
  );

  const unblockByParticipantId = useCallback((participantId: string) => {
    setConversations((current) =>
      current.map((item) =>
        item.participantId === participantId || item.id === participantId
          ? { ...item, isBlocked: false }
          : item
      )
    );
  }, []);

  const deleteConversation = useCallback(
    (conversationId: string) => {
      clearTimersForConversation(conversationId);
      setConversations((current) =>
        current.filter((item) => item.id !== conversationId)
      );
    },
    [clearTimersForConversation]
  );

  return (
    <ChatContext.Provider
      value={{
        conversations,
        totalUnreadCount,
        getConversation,
        sendMessage,
        markAsRead,
        startConversation,
        toggleMute,
        blockConversation,
        unblockByParticipantId,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

/** Accesses shared chat state; must be used inside ChatProvider. */
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider.');
  }
  return context;
}
