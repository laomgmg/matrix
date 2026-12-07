import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Small storage wrappers so the rest of the app never touches storage APIs directly.
 *
 * - `secureStorage` holds secrets (accounts with password hashes, the session).
 *   It prefers the device keychain/keystore via expo-secure-store, and falls back
 *   to AsyncStorage on web or if SecureStore is unavailable on a test device/build.
 * - `jsonStorage` holds ordinary app data (profiles, likes, chats) as JSON in AsyncStorage.
 */

const isWeb = Platform.OS === 'web';

export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    if (!isWeb) {
      try {
        const value = await SecureStore.getItemAsync(key);
        if (value !== null) return value;
      } catch {
        // Fall through to AsyncStorage if SecureStore is unavailable.
      }
    }
    return AsyncStorage.getItem(key);
  },
  async setItem(key: string, value: string): Promise<void> {
    if (!isWeb) {
      try {
        await SecureStore.setItemAsync(key, value);
        return;
      } catch {
        // Fall through to AsyncStorage if SecureStore is unavailable.
      }
    }
    await AsyncStorage.setItem(key, value);
  },
  async removeItem(key: string): Promise<void> {
    if (!isWeb) {
      try {
        await SecureStore.deleteItemAsync(key);
      } catch {
        // Ignore SecureStore deletion errors and also clear fallback storage.
      }
    }
    await AsyncStorage.removeItem(key);
  },
};

export const jsonStorage = {
  /** Reads and parses a JSON value. Returns `fallback` if nothing is saved or the data is corrupt. */
  async get<T>(key: string, fallback: T): Promise<T> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  async set<T>(key: string, value: T): Promise<void> {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },
};
