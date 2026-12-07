import * as Crypto from 'expo-crypto';
import { jsonStorage, secureStorage } from '@/lib/storage';
import { normalizeEmail } from '@/lib/validation';

/**
 * Mock authentication service.
 *
 * There's no backend yet, so accounts live on the device:
 *  - Each account is saved in secure storage under a key derived from its email.
 *  - Passwords are never stored in plain text. We store a random salt and the
 *    SHA-256 hash of (salt + password), then compare hashes at login.
 *  - Email verification and password reset use 4-digit codes. A real backend would
 *    email the code; here the functions *return* the code so the UI can show it
 *    as a demo hint.
 *
 * Every function is async and throws `AuthError` with a readable message, the same
 * way a real API call would. To move to Firebase/Supabase later, rewrite this file
 * and keep the function signatures.
 */

export interface Account {
  id: string;
  fullName: string;
  email: string;
  emailVerified: boolean;
  createdAt: string;
}

/** What's actually stored: the public account plus the password secret. */
interface StoredAccount extends Account {
  passwordHash: string;
  salt: string;
}

type CodePurpose = 'verify-email' | 'reset-password';

interface PendingCode {
  code: string;
  purpose: CodePurpose;
  expiresAt: number;
}

/** Thrown for expected failures (wrong password, email taken...). `message` is safe to show users. */
export class AuthError extends Error {}

const SESSION_KEY = 'matrix.session';
const CODES_KEY = 'matrix.pendingCodes';
const CODE_LIFETIME_MS = 10 * 60 * 1000; // codes expire after 10 minutes

// ---------- internal helpers ----------

/** Fallback non-cryptographic digest used only if native/WebCrypto SHA-256 is unavailable (e.g. HTTP web). */
function fallbackHash(value: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 0x01000193);
    h2 = Math.imul(h2 ^ (ch + i), 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`.repeat(4);
}

async function sha256(value: string): Promise<string> {
  try {
    return await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, value);
  } catch {
    return fallbackHash(value);
  }
}

function randomId(): string {
  try {
    return Crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

/** SecureStore keys may only contain letters, numbers, ".", "-" and "_", so we hash the email. */
async function accountKey(email: string): Promise<string> {
  const digest = await sha256(normalizeEmail(email));
  return `matrix.account.${digest.slice(0, 32)}`;
}

async function readAccount(email: string): Promise<StoredAccount | null> {
  const raw = await secureStorage.getItem(await accountKey(email));
  return raw ? (JSON.parse(raw) as StoredAccount) : null;
}

async function writeAccount(account: StoredAccount): Promise<void> {
  await secureStorage.setItem(await accountKey(account.email), JSON.stringify(account));
}

async function hashPassword(password: string, salt: string): Promise<string> {
  return sha256(`${salt}:${password}`);
}

function toPublicAccount({ passwordHash: _hash, salt: _salt, ...account }: StoredAccount): Account {
  return account;
}

/** Random 4-digit string from "0000" to "9999". */
function generateCode(): string {
  try {
    const [a, b] = Crypto.getRandomBytes(2);
    return String(((a << 8) | b) % 10000).padStart(4, '0');
  } catch {
    return String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  }
}

async function saveCode(email: string, purpose: CodePurpose): Promise<string> {
  const codes = await jsonStorage.get<Record<string, PendingCode>>(CODES_KEY, {});
  const code = generateCode();
  codes[normalizeEmail(email)] = { code, purpose, expiresAt: Date.now() + CODE_LIFETIME_MS };
  await jsonStorage.set(CODES_KEY, codes);
  return code;
}

/** Checks a code and deletes it once used, so each code works only once. */
async function consumeCode(email: string, purpose: CodePurpose, code: string): Promise<void> {
  const codes = await jsonStorage.get<Record<string, PendingCode>>(CODES_KEY, {});
  const key = normalizeEmail(email);
  const pending = codes[key];

  if (!pending || pending.purpose !== purpose) {
    throw new AuthError('No code was requested for this email. Tap "Resend code".');
  }
  if (Date.now() > pending.expiresAt) {
    throw new AuthError('That code has expired. Request a new one.');
  }
  if (pending.code !== code.trim()) {
    throw new AuthError('That code is not correct. Check it and try again.');
  }

  delete codes[key];
  await jsonStorage.set(CODES_KEY, codes);
}

// ---------- public API ----------

export async function createAccount(input: {
  fullName: string;
  email: string;
  password: string;
}): Promise<{ account: Account; verificationCode: string }> {
  const email = normalizeEmail(input.email);
  if (await readAccount(email)) {
    throw new AuthError('An account with this email already exists. Try logging in.');
  }

  const salt = randomId();
  const stored: StoredAccount = {
    id: randomId(),
    fullName: input.fullName.trim(),
    email,
    emailVerified: false,
    createdAt: new Date().toISOString(),
    salt,
    passwordHash: await hashPassword(input.password, salt),
  };

  await writeAccount(stored);
  const verificationCode = await saveCode(email, 'verify-email');
  return { account: toPublicAccount(stored), verificationCode };
}

export async function login(emailInput: string, password: string): Promise<Account> {
  const stored = await readAccount(emailInput);
  // Same message for "no account" and "wrong password" so nobody can find out which emails are registered.
  const invalid = new AuthError('Incorrect email or password.');
  if (!stored) throw invalid;

  const hash = await hashPassword(password, stored.salt);
  if (hash !== stored.passwordHash) throw invalid;

  return toPublicAccount(stored);
}

export async function sendVerificationCode(email: string): Promise<string> {
  return saveCode(email, 'verify-email');
}

export async function verifyEmail(email: string, code: string): Promise<Account> {
  const stored = await readAccount(email);
  if (!stored) throw new AuthError('Account not found.');

  await consumeCode(email, 'verify-email', code);
  const updated = { ...stored, emailVerified: true };
  await writeAccount(updated);
  return toPublicAccount(updated);
}

/** Starts "Forgot password". Returns the reset code (demo only); `null` if no account uses that email. */
export async function requestPasswordReset(email: string): Promise<string | null> {
  const stored = await readAccount(email);
  if (!stored) return null;
  return saveCode(email, 'reset-password');
}

export async function resetPassword(email: string, code: string, newPassword: string): Promise<void> {
  const stored = await readAccount(email);
  if (!stored) throw new AuthError('Account not found.');

  await consumeCode(email, 'reset-password', code);
  const salt = randomId();
  await writeAccount({ ...stored, salt, passwordHash: await hashPassword(newPassword, salt) });
}

export async function changePassword(
  email: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const stored = await readAccount(email);
  if (!stored) throw new AuthError('Account not found.');
  if ((await hashPassword(currentPassword, stored.salt)) !== stored.passwordHash) {
    throw new AuthError('Your current password is not correct.');
  }
  const salt = randomId();
  await writeAccount({ ...stored, salt, passwordHash: await hashPassword(newPassword, salt) });
}

export async function updateAccountName(email: string, fullName: string): Promise<Account> {
  const stored = await readAccount(email);
  if (!stored) throw new AuthError('Account not found.');
  const updated = { ...stored, fullName: fullName.trim() };
  await writeAccount(updated);
  return toPublicAccount(updated);
}

export async function deleteAccount(email: string): Promise<void> {
  await secureStorage.removeItem(await accountKey(email));
}

// ---------- session ----------

/** The session is the signed-in account's email. We reload the account from storage on startup. */
export async function saveSession(email: string): Promise<void> {
  await secureStorage.setItem(SESSION_KEY, normalizeEmail(email));
}

export async function clearSession(): Promise<void> {
  await secureStorage.removeItem(SESSION_KEY);
}

export async function restoreSession(): Promise<Account | null> {
  const email = await secureStorage.getItem(SESSION_KEY);
  if (!email) return null;
  const stored = await readAccount(email);
  return stored ? toPublicAccount(stored) : null;
}
