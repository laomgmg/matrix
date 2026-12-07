import { Stack } from 'expo-router';
import { ChatProvider } from '@/context/ChatContext';
import { ProfileProvider } from '@/context/ProfileContext';

export default function RootLayout() {
  return (
    <ProfileProvider>
      <ChatProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="messages" />
          <Stack.Screen name="chat/[id]" />
          <Stack.Screen name="settings" />
        </Stack>
      </ChatProvider>
    </ProfileProvider>
  );
}
