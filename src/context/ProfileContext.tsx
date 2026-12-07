import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useAuth } from '@/context/AuthContext';
import { createDefaultProfile, INITIAL_PROFILE } from '@/data/profile';
import { jsonStorage } from '@/lib/storage';
import type { CurrentUserProfile } from '@/types/user';

interface ProfileContextValue {
  profile: CurrentUserProfile;
  isLoaded: boolean;
  updateProfile: (updates: Partial<CurrentUserProfile>) => void;
  completeOnboarding: (finalUpdates?: Partial<CurrentUserProfile>) => void;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

function profileKey(accountId: string): string {
  return `matrix.profile.${accountId}`;
}

/**
 * Stores the signed-in student's profile per account in AsyncStorage so
 * onboarding progress and Edit Profile changes persist across restarts.
 */
export function ProfileProvider({ children }: { children: ReactNode }) {
  const { status, account } = useAuth();
  const [storedProfile, setStoredProfile] = useState<CurrentUserProfile>(INITIAL_PROFILE);
  const [loadedAccountId, setLoadedAccountId] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'signedIn' || !account) {
      return;
    }

    let active = true;
    jsonStorage
      .get<CurrentUserProfile | null>(profileKey(account.id), null)
      .then((saved) => {
        if (!active) return;
        setStoredProfile(saved ?? createDefaultProfile(account.fullName));
        setLoadedAccountId(account.id);
      });

    return () => {
      active = false;
    };
  }, [status, account]);

  const isLoaded = status === 'signedOut' || (Boolean(account) && loadedAccountId === account?.id);
  const profile = account && loadedAccountId === account.id ? storedProfile : INITIAL_PROFILE;

  const persist = useCallback(
    (next: CurrentUserProfile) => {
      if (account) {
        void jsonStorage.set(profileKey(account.id), next);
      }
    },
    [account]
  );

  const updateProfile = useCallback(
    (updates: Partial<CurrentUserProfile>) => {
      setStoredProfile((current) => {
        const next = { ...current, ...updates };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const completeOnboarding = useCallback(
    (finalUpdates?: Partial<CurrentUserProfile>) => {
      setStoredProfile((current) => {
        const next: CurrentUserProfile = {
          ...current,
          ...finalUpdates,
          onboardingComplete: true,
        };
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const value = useMemo<ProfileContextValue>(
    () => ({ profile, isLoaded, updateProfile, completeOnboarding }),
    [profile, isLoaded, updateProfile, completeOnboarding]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

/** Read and update the signed-in user's profile. Must be inside `<ProfileProvider>`. */
export function useProfile(): ProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider.');
  }
  return context;
}
