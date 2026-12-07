import { Baloo2_600SemiBold, Baloo2_700Bold, useFonts } from '@expo-google-fonts/baloo-2';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ProfileProvider } from '@/context/ProfileContext';

SplashScreen.preventAutoHideAsync();

/**
 * Root navigator with `Stack.Protected` guards:
 *  - Signed-out users only see `(auth)` (Welcome, Create account, Log in, Forgot password).
 *  - Signed-in users with an unverified email only see `/verify-email`.
 *  - Verified users enter the main app.
 */
function RootNavigator() {
  const { status, account } = useAuth();
  const [fontsLoaded] = useFonts({
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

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
  const isVerified = status === 'signedIn' && Boolean(account?.emailVerified);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isSignedOut} redirectTo={isNeedsVerify ? '/verify-email' : '/'}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={isNeedsVerify} redirectTo={isSignedOut ? '/welcome' : '/'}>
        <Stack.Screen name="verify-email" />
      </Stack.Protected>

      <Stack.Protected guard={isVerified} redirectTo={isNeedsVerify ? '/verify-email' : '/welcome'}>
        <Stack.Screen name="index" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="discover" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="preview-profile" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </ProfileProvider>
    </AuthProvider>
  );
}
