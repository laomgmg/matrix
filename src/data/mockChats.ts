import type { Conversation } from '@/types/chat';

/** Initial conversations matching the Team Matrix Messages & Chat Figma screens. */
export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'nkechi',
    participantId: 'match-nkechi',
    name: 'Nkechi',
    avatarUrl: 'https://i.pravatar.cc/300?img=28',
    isVerified: true,
    isOnline: true,
    matchReason: 'Because you both love Campus Open Mic & Film',
    matchedDateLabel: 'Today',
    unreadCount: 2,
    lastActivityLabel: '2m',
    messages: [
      {
        id: 'nkechi-1',
        sender: 'them',
        text: 'Are you heading to the student union showcase tonight?',
        timestamp: '3:42 PM',
      },
      {
        id: 'nkechi-2',
        sender: 'me',
        text: 'Yes! Just wrapping up an assignment first.',
        timestamp: '3:45 PM',
      },
      {
        id: 'nkechi-3',
        sender: 'them',
        text: 'Save me a seat near the front if you get there early!',
        timestamp: '4:10 PM',
      },
      {
        id: 'nkechi-4',
        sender: 'them',
        text: 'The open mic was actually so good!',
        timestamp: '4:15 PM',
      },
    ],
  },
  {
    id: 'tobi',
    participantId: 'match-tobi',
    name: 'Tobi',
    avatarUrl: 'https://i.pravatar.cc/300?img=11',
    isVerified: true,
    isOnline: true,
    matchReason: 'Because you both love Afrobeats & Tech',
    matchedDateLabel: 'Today',
    unreadCount: 0,
    lastActivityLabel: '18m',
    messages: [
      {
        id: 'tobi-1',
        sender: 'them',
        text: 'What are you listening to while coding today?',
        timestamp: '3:50 PM',
      },
      {
        id: 'tobi-2',
        sender: 'me',
        text: "I'll send you the playlist",
        timestamp: '3:58 PM',
      },
    ],
  },
  {
    id: 'malik',
    participantId: 'match-malik',
    name: 'Malik',
    avatarUrl: 'https://i.pravatar.cc/300?img=12',
    isVerified: true,
    isOnline: true,
    matchReason: 'Because you both study Computer Science',
    matchedDateLabel: 'Today',
    unreadCount: 1,
    lastActivityLabel: '1h',
    messages: [
      {
        id: 'malik-1',
        sender: 'me',
        text: 'Did you get the notes from Dr. Adeyemi’s lecture?',
        timestamp: '2:40 PM',
      },
      {
        id: 'malik-2',
        sender: 'them',
        text: 'Library at 4?',
        timestamp: '3:05 PM',
      },
    ],
  },
  {
    id: 'zara',
    participantId: 'match-zara',
    name: 'Zara',
    avatarUrl: 'https://i.pravatar.cc/300?img=5',
    isVerified: true,
    isOnline: true,
    matchReason: 'Because you both love Reading & Design',
    matchedDateLabel: 'Yesterday',
    unreadCount: 0,
    lastActivityLabel: 'Yesterday',
    messages: [
      {
        id: 'zara-1',
        sender: 'me',
        text: 'Have you read Tomorrow, and Tomorrow, and Tomorrow yet?',
        timestamp: 'Yesterday',
      },
      {
        id: 'zara-2',
        sender: 'them',
        text: 'That book is now on my list',
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    id: 'amara',
    participantId: 'match-amara',
    name: 'Amara',
    avatarUrl: 'https://i.pravatar.cc/300?img=20',
    isVerified: true,
    isOnline: true,
    matchReason: 'Because you both love Afrobeats',
    matchedDateLabel: 'Today',
    unreadCount: 0,
    lastActivityLabel: '4:21 PM',
    isTyping: true,
    messages: [
      {
        id: 'amara-1',
        sender: 'them',
        text: 'Hey! I saw we both love Afrobeats',
        timestamp: '4:18 PM',
      },
      {
        id: 'amara-2',
        sender: 'me',
        text: "Instant green flag. What's on repeat right now?",
        timestamp: '4:20 PM',
      },
      {
        id: 'amara-3',
        sender: 'them',
        text: 'Definitely "Ozeba" lately. You?',
        timestamp: '4:21 PM',
      },
    ],
  },
];

/** Contextual auto-replies used to simulate live chat responses in local state. */
export const MOCK_AUTO_REPLIES = [
  'Haha, I totally agree! Are you on campus later?',
  'Love that energy! Let’s definitely catch up soon.',
  'Say less, sending you the details in a bit.',
  'That sounds awesome—count me in!',
];
