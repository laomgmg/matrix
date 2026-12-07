import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { MOCK_USERS } from '@/data/mockUsers';
import type { UserProfile } from '@/types/user';

interface DiscoverContextValue {
  candidates: UserProfile[];
  currentIndex: number;
  likedUserIds: string[];
  likedUsers: UserProfile[];
  likeUser: (userId: string) => void;
  passUser: (userId: string) => void;
  resetDiscover: () => void;
}

const DiscoverContext = createContext<DiscoverContextValue | undefined>(undefined);

/** Shares discovery deck progress and liked profiles across Discover, Matches, and User Detail. */
export function DiscoverProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedUserIds, setLikedUserIds] = useState<string[]>([]);

  const likeUser = useCallback((userId: string) => {
    setLikedUserIds((prev) => (prev.includes(userId) ? prev : [...prev, userId]));
    setCurrentIndex((prev) => {
      const current = MOCK_USERS[prev];
      return current?.id === userId ? prev + 1 : prev;
    });
  }, []);

  const passUser = useCallback((userId: string) => {
    setCurrentIndex((prev) => {
      const current = MOCK_USERS[prev];
      return current?.id === userId ? prev + 1 : prev;
    });
  }, []);

  const resetDiscover = useCallback(() => {
    setCurrentIndex(0);
    setLikedUserIds([]);
  }, []);

  const likedUsers = useMemo(
    () => MOCK_USERS.filter((user) => likedUserIds.includes(user.id)),
    [likedUserIds]
  );

  const value = useMemo(
    () => ({
      candidates: MOCK_USERS,
      currentIndex,
      likedUserIds,
      likedUsers,
      likeUser,
      passUser,
      resetDiscover,
    }),
    [currentIndex, likedUserIds, likedUsers, likeUser, passUser, resetDiscover]
  );

  return (
    <DiscoverContext.Provider value={value}>
      {children}
    </DiscoverContext.Provider>
  );
}

/** Accesses discovery deck state and liked matches; must be used inside DiscoverProvider. */
export function useDiscover() {
  const context = useContext(DiscoverContext);
  if (!context) {
    throw new Error('useDiscover must be used within a DiscoverProvider.');
  }
  return context;
}
