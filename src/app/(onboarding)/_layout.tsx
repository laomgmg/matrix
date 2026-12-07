import { Stack } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'profile-basics',
};

/** Stack navigator for the 4-step student onboarding flow. */
export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="profile-basics" />
      <Stack.Screen name="campus-life" />
      <Stack.Screen name="interests" />
      <Stack.Screen name="intentions" />
    </Stack>
  );
}
