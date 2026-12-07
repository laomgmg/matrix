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
import { MOCK_USERS } from '@/data/mockUsers';
import { jsonStorage } from '@/lib/storage';
import type { Intention, UserProfile } from '@/types/user';

export interface DiscoveryFilters {
  /** 'Any' or a level string like '300 Level'. */
  level: string;
  intention: Intention | 'all';
  /** 'All' or a department name. */
  department: string;
  interests: string[];
}

export const DEFAULT_FILTERS: DiscoveryFilters = {
  level: 'Any',
  intention: 'all',
  department: 'All',
  interests: [],
};

interface PersistedConnections {
  likedIds: string[];
  superLikedIds: string[];
  passedIds: string[];
  matchIds: string[];
  blockedIds: string[];
}

// Seed initial matches so the Matches screen is populated straight after onboarding.
const INITIAL_CONNECTIONS: PersistedConnections = {
  likedIds: ['3', '6', '10'],
  superLikedIds: [],
  passedIds: [],
  matchIds: ['3', '6', '10'],
  blockedIds: [],
};

interface ConnectionsContextValue {
  filters: DiscoveryFilters;
  activeFilterCount: number;
  setFilters: (next: DiscoveryFilters) => void;
  resetFilters: () => void;
  discoverQueue: UserProfile[];
  matches: UserProfile[];
  newMatches: UserProfile[];
  blockedUsers: UserProfile[];
  blockedIds: string[];
  isBlocked: (userId: string) => boolean;
  isMatched: (userId: string) => boolean;
  likeUser: (userId: string) => { matched: boolean; user?: UserProfile };
  superLikeUser: (userId: string) => { matched: boolean; user?: UserProfile };
  passUser: (userId: string) => void;
  resetPasses: () => void;
  blockUser: (userId: string) => void;
  unblockUser: (userId: string) => void;
}

const ConnectionsContext = createContext<ConnectionsContextValue | undefined>(undefined);

function connectionsKey(accountId: string): string {
  return `matrix.connections.${accountId}`;
}

/** Counts how many interests two users share. */
export function countSharedInterests(a: string[], b: string[]): number {
  const setA = new Set(a.map((item) => item.toLowerCase()));
  return b.filter((item) => setA.has(item.toLowerCase())).length;
}

/**
 * Manages discovery filters, likes, passes, matches, and blocked users per account.
 * Persists changes in AsyncStorage so matches and blocks survive app restarts.
 */
export function ConnectionsProvider({ children }: { children: ReactNode }) {
  const { status, account } = useAuth();
  const [state, setState] = useState<PersistedConnections>(INITIAL_CONNECTIONS);
  const [loadedAccountId, setLoadedAccountId] = useState<string | null>(null);
  const [filters, setFilters] = useState<DiscoveryFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    if (status !== 'signedIn' || !account) {
      return;
    }

    let active = true;
    jsonStorage
      .get<PersistedConnections | null>(connectionsKey(account.id), null)
      .then((saved) => {
        if (!active) return;
        setState(saved ?? INITIAL_CONNECTIONS);
        setLoadedAccountId(account.id);
      });

    return () => {
      active = false;
    };
  }, [status, account]);

  const current = useMemo(
    () => (account && loadedAccountId === account.id ? state : INITIAL_CONNECTIONS),
    [account, loadedAccountId, state]
  );

  const updateState = useCallback(
    (updater: (prev: PersistedConnections) => PersistedConnections) => {
      setState((prev) => {
        const next = updater(prev);
        if (account) {
          void jsonStorage.set(connectionsKey(account.id), next);
        }
        return next;
      });
    },
    [account]
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.level !== 'Any') count += 1;
    if (filters.intention !== 'all') count += 1;
    if (filters.department !== 'All') count += 1;
    if (filters.interests.length > 0) count += 1;
    return count;
  }, [filters]);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const discoverQueue = useMemo(() => {
    const excluded = new Set([...current.likedIds, ...current.passedIds, ...current.blockedIds]);
    return MOCK_USERS.filter((user) => {
      if (excluded.has(user.id)) return false;
      if (filters.level !== 'Any' && user.level !== filters.level) return false;
      if (filters.intention !== 'all' && user.intention !== filters.intention) return false;
      if (filters.department !== 'All' && user.department !== filters.department) return false;
      if (
        filters.interests.length > 0 &&
        !filters.interests.some((interest) => user.interests.includes(interest))
      ) {
        return false;
      }
      return true;
    });
  }, [current, filters]);

  const matches = useMemo(() => {
    const blocked = new Set(current.blockedIds);
    const matched = new Set(current.matchIds);
    return MOCK_USERS.filter((user) => matched.has(user.id) && !blocked.has(user.id));
  }, [current]);

  const newMatches = useMemo(() => {
    const blocked = new Set(current.blockedIds);
    const matched = new Set(current.matchIds);
    return MOCK_USERS.filter(
      (user) => user.likesYou && !matched.has(user.id) && !blocked.has(user.id)
    );
  }, [current]);

  const blockedUsers = useMemo(() => {
    const blocked = new Set(current.blockedIds);
    return MOCK_USERS.filter((user) => blocked.has(user.id));
  }, [current]);

  const isBlocked = useCallback(
    (userId: string) => current.blockedIds.includes(userId),
    [current.blockedIds]
  );

  const isMatched = useCallback(
    (userId: string) => current.matchIds.includes(userId) && !current.blockedIds.includes(userId),
    [current.matchIds, current.blockedIds]
  );

  const handlePositiveAction = useCallback(
    (userId: string, isSuper: boolean) => {
      const target = MOCK_USERS.find((u) => u.id === userId);
      if (!target) return { matched: false };

      const matched = target.likesYou;
      updateState((prev) => ({
        ...prev,
        likedIds: prev.likedIds.includes(userId) ? prev.likedIds : [...prev.likedIds, userId],
        superLikedIds:
          isSuper && !prev.superLikedIds.includes(userId)
            ? [...prev.superLikedIds, userId]
            : prev.superLikedIds,
        passedIds: prev.passedIds.filter((id) => id !== userId),
        matchIds:
          matched && !prev.matchIds.includes(userId) ? [...prev.matchIds, userId] : prev.matchIds,
      }));

      return { matched, user: target };
    },
    [updateState]
  );

  const likeUser = useCallback(
    (userId: string) => handlePositiveAction(userId, false),
    [handlePositiveAction]
  );

  const superLikeUser = useCallback(
    (userId: string) => handlePositiveAction(userId, true),
    [handlePositiveAction]
  );

  const passUser = useCallback(
    (userId: string) => {
      updateState((prev) => ({
        ...prev,
        passedIds: prev.passedIds.includes(userId) ? prev.passedIds : [...prev.passedIds, userId],
      }));
    },
    [updateState]
  );

  const resetPasses = useCallback(() => {
    updateState((prev) => ({ ...prev, passedIds: [] }));
  }, [updateState]);

  const blockUser = useCallback(
    (userId: string) => {
      updateState((prev) => ({
        ...prev,
        blockedIds: prev.blockedIds.includes(userId)
          ? prev.blockedIds
          : [...prev.blockedIds, userId],
        matchIds: prev.matchIds.filter((id) => id !== userId),
      }));
    },
    [updateState]
  );

  const unblockUser = useCallback(
    (userId: string) => {
      updateState((prev) => ({
        ...prev,
        blockedIds: prev.blockedIds.filter((id) => id !== userId),
      }));
    },
    [updateState]
  );

  const value = useMemo<ConnectionsContextValue>(
    () => ({
      filters,
      activeFilterCount,
      setFilters,
      resetFilters,
      discoverQueue,
      matches,
      newMatches,
      blockedUsers,
      blockedIds: current.blockedIds,
      isBlocked,
      isMatched,
      likeUser,
      superLikeUser,
      passUser,
      resetPasses,
      blockUser,
      unblockUser,
    }),
    [
      filters,
      activeFilterCount,
      resetFilters,
      discoverQueue,
      matches,
      newMatches,
      blockedUsers,
      current.blockedIds,
      isBlocked,
      isMatched,
      likeUser,
      superLikeUser,
      passUser,
      resetPasses,
      blockUser,
      unblockUser,
    ]
  );

  return <ConnectionsContext.Provider value={value}>{children}</ConnectionsContext.Provider>;
}

/** Read and update matches, likes, filters, and blocked accounts. */
export function useConnections(): ConnectionsContextValue {
  const context = useContext(ConnectionsContext);
  if (!context) {
    throw new Error('useConnections must be used within a ConnectionsProvider.');
  }
  return context;
}
