import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { CurrentUserProfile } from '@/types/user';
import { INITIAL_PROFILE } from '@/data/profile';

// Exposes the current profile and a way to update its fields.
interface ProfileContextValue {
  profile: CurrentUserProfile;
  updateProfile: (updates: Partial<CurrentUserProfile>) => void;
}

// Stores the shared profile value that the provider supplies to its children.
const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

// Describes the child tree that receives the shared profile state.
interface ProfileProviderProps {
  children: ReactNode;
}

// Shares the current profile in memory with all screens inside this provider.
export function ProfileProvider({ children }: ProfileProviderProps) {
  // Start with the design's mock profile; this state is not saved across restarts.
  const [profile, setProfile] = useState<CurrentUserProfile>(INITIAL_PROFILE);

  // Apply only supplied fields to the latest profile, keeping every other field unchanged.
  const updateProfile = (updates: Partial<CurrentUserProfile>) => {
    setProfile((currentProfile) => ({ ...currentProfile, ...updates }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

// Lets screens read and update the shared profile; throws if the provider is missing.
export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider.');
  }

  return context;
}
