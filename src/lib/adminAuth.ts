import { scryptSync, randomBytes, timingSafeEqual } from "crypto";
import { redis } from "./redis";

// Server-only helpers for the /admin login credentials.
// Stored in Redis under `admin:credentials`. The password is never stored in
// plain text — only a salted scrypt hash.

const ADMIN_CREDENTIALS_KEY = "admin:credentials";

// Used until the admin saves their own credentials from /admin/settings.
export const DEFAULT_ADMIN_ID = "admin";
const DEFAULT_ADMIN_PASSWORD = "admin123";

interface StoredAdminCredentials {
  id: string;
  salt: string;
  hash: string;
  updatedAt: string;
}

function hashPassword(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

async function getStoredCredentials(): Promise<StoredAdminCredentials | null> {
  try {
    return await redis.get<StoredAdminCredentials>(ADMIN_CREDENTIALS_KEY);
  } catch (error) {
    console.error("[GET_ADMIN_CREDENTIALS_ERROR]", error);
    return null;
  }
}

export async function getAdminInfo(): Promise<{ id: string; isDefault: boolean; updatedAt?: string }> {
  const stored = await getStoredCredentials();
  if (!stored) return { id: DEFAULT_ADMIN_ID, isDefault: true };
  return { id: stored.id, isDefault: false, updatedAt: stored.updatedAt };
}

export async function verifyAdminCredentials(id: string, password: string): Promise<boolean> {
  const stored = await getStoredCredentials();
  if (!stored) {
    return id === DEFAULT_ADMIN_ID && password === DEFAULT_ADMIN_PASSWORD;
  }
  if (id !== stored.id) return false;

  const expected = Buffer.from(stored.hash, "hex");
  const actual = Buffer.from(hashPassword(password, stored.salt), "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function saveAdminCredentials(id: string, password: string): Promise<void> {
  const salt = randomBytes(16).toString("hex");
  const record: StoredAdminCredentials = {
    id,
    salt,
    hash: hashPassword(password, salt),
    updatedAt: new Date().toISOString(),
  };
  await redis.set(ADMIN_CREDENTIALS_KEY, record);
}
