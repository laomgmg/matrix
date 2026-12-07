import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface AuthSession {
  email: string;
  name: string;
}

interface SessionContextValue {
  session: AuthSession | null;
  signIn: (email: string, name?: string) => void;
  signUp: (params: { name: string; email: string }) => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

/** Provides local session state to guard authenticated routes and support sign-in/out. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null);

  const signIn = useCallback((email: string, name?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const fallbackName = cleanEmail.split('@')[0] || 'Matrix Student';
    setSession({
      email: cleanEmail,
      name: name?.trim() || fallbackName,
    });
  }, []);

  const signUp = useCallback(({ name, email }: { name: string; email: string }) => {
    setSession({
      email: email.trim().toLowerCase(),
      name: name.trim(),
    });
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
  }, []);

  const value = useMemo(
    () => ({ session, signIn, signUp, signOut }),
    [session, signIn, signUp, signOut]
  );

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

/** Accesses the current auth session; must be used inside SessionProvider. */
export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider.');
  }
  return context;
}
