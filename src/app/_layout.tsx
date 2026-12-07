import { Baloo2_600SemiBold, Baloo2_700Bold, useFonts } from '@expo-google-fonts/baloo-2';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';
import { Stack, type Href } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ChatProvider } from '@/context/ChatContext';
import { ConnectionsProvider } from '@/context/ConnectionsContext';
import { ProfileProvider, useProfile } from '@/context/ProfileContext';
import { SettingsProvider } from '@/context/SettingsContext';

SplashScreen.preventAutoHideAsync();

/**
 * Root navigator with 4 mutually exclusive `Stack.Protected` stages:
 *  1. Signed out      -> `(auth)`
 *  2. Needs email     -> `/verify-email`
 *  3. Needs setup     -> `(onboarding)`
 *  4. Ready           -> main app screens
 */
function RootNavigator() {
  const { status, account } = useAuth();
  const { profile, isLoaded: profileLoaded } = useProfile();
  const [fontsLoaded] = useFonts({
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  // Wait for fonts and initial session restore before hiding splash, but never unmount
  // the navigator when signing in/out so Stack.Protected transitions cleanly.
  const isReady = fontsLoaded && status !== 'loading';

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  if (!isReady) {
    return null;
  }

  const isSignedOut = status === 'signedOut';
  const isNeedsVerify = status === 'signedIn' && !account?.emailVerified;
  const isNeedsOnboarding =
    status === 'signedIn' &&
    Boolean(account?.emailVerified) &&
    (!profileLoaded || !profile.onboardingComplete);
  const isAppReady =
    status === 'signedIn' &&
    Boolean(account?.emailVerified) &&
    profileLoaded &&
    profile.onboardingComplete;

  const authedRedirect = (isNeedsVerify
    ? '/verify-email'
    : isNeedsOnboarding
      ? '/profile-basics'
      : '/') as Href;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isSignedOut} redirectTo={authedRedirect}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isNeedsVerify} redirectTo={(isSignedOut ? '/welcome' : authedRedirect) as Href}>
        <Stack.Screen name="verify-email" />
      </Stack.Protected>

      <Stack.Protected
        guard={isNeedsOnboarding}
        redirectTo={(isSignedOut ? '/welcome' : isNeedsVerify ? '/verify-email' : '/') as Href}
      >
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>

      <Stack.Protected
        guard={isAppReady}
        redirectTo={(
          isSignedOut ? '/welcome' : isNeedsVerify ? '/verify-email' : '/profile-basics'
        ) as Href}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="chat/[id]" />
        <Stack.Screen name="profile/[id]" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="preview-profile" />
        <Stack.Screen name="settings/account" />
        <Stack.Screen name="settings/discovery" />
        <Stack.Screen name="settings/privacy" />
        <Stack.Screen name="settings/blocked" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <SettingsProvider>
          <ConnectionsProvider>
            <ChatProvider>
              <StatusBar style="dark" />
              <RootNavigator />
            </ChatProvider>
          </ConnectionsProvider>
        </SettingsProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}
