import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'welcome',
};

/** Stack navigator for signed-out screens (Welcome, Create account, Log in, Forgot password). */
export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="create-account" />
      <Stack.Screen name="login" />
      <Stack.Screen name="forgot-password" />
    </Stack>
  );
}
