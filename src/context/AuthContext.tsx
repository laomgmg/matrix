import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import * as authService from '@/lib/authService';
import type { Account } from '@/lib/authService';

/**
 * Holds who is signed in and exposes the auth actions to every screen.
 *
 * Session lifecycle:
 *   'loading'   → app just opened, checking secure storage for a saved session
 *   'signedOut' → no session: the Welcome / Login / Create account screens show
 *   'signedIn'  → `account` is set. If `account.emailVerified` is false, the
 *                 root layout sends the user to "Verify your student email".
 */

type AuthStatus = 'loading' | 'signedOut' | 'signedIn';

interface AuthContextValue {
  status: AuthStatus;
  account: Account | null;
  /**
   * The latest verification code. In a real app it would only arrive by email;
   * here the Verify screen shows it so the flow can be tested.
   */
  demoVerificationCode: string | null;
  signUp: (input: { fullName: string; email: string; password: string }) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  verifyEmail: (code: string) => Promise<void>;
  resendVerificationCode: () => Promise<void>;
  updateName: (fullName: string) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [account, setAccount] = useState<Account | null>(null);
  const [demoVerificationCode, setDemoVerificationCode] = useState<string | null>(null);

  // On launch, restore the saved session so returning users skip the login screen.
  useEffect(() => {
    authService
      .restoreSession()
      .then((restored) => {
        setAccount(restored);
        setStatus(restored ? 'signedIn' : 'signedOut');
      })
      .catch(() => setStatus('signedOut'));
  }, []);

  /** Saves the session and marks the user as signed in. */
  const startSession = useCallback(async (nextAccount: Account) => {
    await authService.saveSession(nextAccount.email);
    setAccount(nextAccount);
    setStatus('signedIn');
  }, []);

  const signUp = useCallback<AuthContextValue['signUp']>(
    async (input) => {
      const { account: created, verificationCode } = await authService.createAccount(input);
      setDemoVerificationCode(verificationCode);
      await startSession(created);
    },
    [startSession]
  );

  const signIn = useCallback<AuthContextValue['signIn']>(
    async (email, password) => {
      const signedIn = await authService.login(email, password);
      if (!signedIn.emailVerified) {
        // They never finished verifying: send a fresh code for the Verify screen.
        setDemoVerificationCode(await authService.sendVerificationCode(signedIn.email));
      }
      await startSession(signedIn);
    },
    [startSession]
  );

  const signOut = useCallback(async () => {
    await authService.clearSession();
    setAccount(null);
    setDemoVerificationCode(null);
    setStatus('signedOut');
  }, []);

  const verifyEmail = useCallback<AuthContextValue['verifyEmail']>(
    async (code) => {
      if (!account) return;
      const verified = await authService.verifyEmail(account.email, code);
      setDemoVerificationCode(null);
      setAccount(verified);
    },
    [account]
  );

  const resendVerificationCode = useCallback(async () => {
    if (!account) return;
    setDemoVerificationCode(await authService.sendVerificationCode(account.email));
  }, [account]);

  const updateName = useCallback<AuthContextValue['updateName']>(
    async (fullName) => {
      if (!account) return;
      setAccount(await authService.updateAccountName(account.email, fullName));
    },
    [account]
  );

  const changePassword = useCallback<AuthContextValue['changePassword']>(
    async (currentPassword, newPassword) => {
      if (!account) return;
      await authService.changePassword(account.email, currentPassword, newPassword);
    },
    [account]
  );

  const deleteAccount = useCallback(async () => {
    if (!account) return;
    await authService.deleteAccount(account.email);
    await signOut();
  }, [account, signOut]);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      account,
      demoVerificationCode,
      signUp,
      signIn,
      signOut,
      verifyEmail,
      resendVerificationCode,
      updateName,
      changePassword,
      deleteAccount,
    }),
    [
      status,
      account,
      demoVerificationCode,
      signUp,
      signIn,
      signOut,
      verifyEmail,
      resendVerificationCode,
      updateName,
      changePassword,
      deleteAccount,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Read auth state and actions. Must be used inside `<AuthProvider>`. */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
