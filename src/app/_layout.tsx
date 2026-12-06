import { Stack } from 'expo-router';
import { ProfileProvider } from '@/context/ProfileContext';

export default function RootLayout() {
  // The provider shares profile data with every route in the stack.
  return (
    <ProfileProvider>
      <Stack
        screenOptions={{
          headerTitle: 'CMatrix',
          headerShown: false
        }}
      />
    </ProfileProvider>
  );
}