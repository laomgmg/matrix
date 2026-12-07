import { Stack } from 'expo-router';
import { ChatProvider } from '@/context/ChatContext';
import { DiscoverProvider } from '@/context/DiscoverContext';
import { ProfileProvider } from '@/context/ProfileContext';
import { SessionProvider, useSession } from '@/context/SessionContext';

function RootNavigator() {
  const { session } = useSession();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={Boolean(session)}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="user/[id]" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="preview-profile" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <ProfileProvider>
        <DiscoverProvider>
          <ChatProvider>
            <RootNavigator />
          </ChatProvider>
        </DiscoverProvider>
      </ProfileProvider>
    </SessionProvider>
  );
}
