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
import { jsonStorage } from '@/lib/storage';
import type { Gender } from '@/types/user';

export interface AppSettings {
  notifications: {
    newMatches: boolean;
    messages: boolean;
    discoverTips: boolean;
  };
  privacy: {
    discoverable: boolean;
    showOnlineStatus: boolean;
    showDepartment: boolean;
    readReceipts: boolean;
  };
  discovery: {
    preferredGender: Gender | 'Everyone';
    sameDepartmentFirst: boolean;
    onCampusOnly: boolean;
  };
}

const DEFAULT_SETTINGS: AppSettings = {
  notifications: {
    newMatches: true,
    messages: true,
    discoverTips: false,
  },
  privacy: {
    discoverable: true,
    showOnlineStatus: true,
    showDepartment: true,
    readReceipts: true,
  },
  discovery: {
    preferredGender: 'Everyone',
    sameDepartmentFirst: false,
    onCampusOnly: true,
  },
};

interface SettingsContextValue {
  settings: AppSettings;
  updateNotifications: (patch: Partial<AppSettings['notifications']>) => void;
  updatePrivacy: (patch: Partial<AppSettings['privacy']>) => void;
  updateDiscovery: (patch: Partial<AppSettings['discovery']>) => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

function settingsKey(accountId: string): string {
  return `matrix.settings.${accountId}`;
}

/** Stores notification, privacy, and discovery preferences per account in AsyncStorage. */
export function SettingsProvider({ children }: { children: ReactNode }) {
  const { status, account } = useAuth();
  const [stored, setStored] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loadedAccountId, setLoadedAccountId] = useState<string | null>(null);

  useEffect(() => {
    if (status !== 'signedIn' || !account) {
      return;
    }

    let active = true;
    jsonStorage.get<AppSettings | null>(settingsKey(account.id), null).then((saved) => {
      if (!active) return;
      setStored(saved ?? DEFAULT_SETTINGS);
      setLoadedAccountId(account.id);
    });

    return () => {
      active = false;
    };
  }, [status, account]);

  const settings = account && loadedAccountId === account.id ? stored : DEFAULT_SETTINGS;

  const updateSection = useCallback(
    <K extends keyof AppSettings>(section: K, patch: Partial<AppSettings[K]>) => {
      setStored((prev) => {
        const next: AppSettings = {
          ...prev,
          [section]: { ...prev[section], ...patch },
        };
        if (account) {
          void jsonStorage.set(settingsKey(account.id), next);
        }
        return next;
      });
    },
    [account]
  );

  const updateNotifications = useCallback(
    (patch: Partial<AppSettings['notifications']>) => updateSection('notifications', patch),
    [updateSection]
  );

  const updatePrivacy = useCallback(
    (patch: Partial<AppSettings['privacy']>) => updateSection('privacy', patch),
    [updateSection]
  );

  const updateDiscovery = useCallback(
    (patch: Partial<AppSettings['discovery']>) => updateSection('discovery', patch),
    [updateSection]
  );

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, updateNotifications, updatePrivacy, updateDiscovery }),
    [settings, updateNotifications, updatePrivacy, updateDiscovery]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

/** Read and update notification, privacy, and discovery settings. */
export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider.');
  }
  return context;
}
