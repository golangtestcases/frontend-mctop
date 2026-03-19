import { users } from "@/lib/mock/users";
import type { User } from "@/lib/types";

const MOCK_AUTH_COOKIE_NAME = "mctop_mock_auth_session";
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const DEFAULT_COUNTRY = "US";

const usersByEmail = new Map<string, User>();
const usersByUsername = new Map<string, User>();

users.forEach((user) => {
  usersByEmail.set(normalizeEmail(user.email), user);
  usersByUsername.set(normalizeUsername(user.username), user);
});

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

function sanitizeUsername(value: string): string {
  const sanitized = normalizeUsername(value)
    .replace(/[^a-z0-9_]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");

  return sanitized || "player";
}

function createDisplayName(username: string): string {
  return username
    .split(/[_\-.]/g)
    .filter(Boolean)
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(" ");
}

function simpleHash(value: string): string {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return Math.abs(hash).toString(36);
}

function inferIdentityFromCredential(rawCredential: string): {
  email: string;
  username: string;
} {
  const credential = rawCredential.trim();
  if (!credential) {
    return {
      email: "",
      username: "",
    };
  }

  if (credential.includes("@")) {
    const normalizedEmail = normalizeEmail(credential);
    const localPart = normalizedEmail.split("@")[0] ?? normalizedEmail;

    return {
      email: normalizedEmail,
      username: sanitizeUsername(localPart),
    };
  }

  const username = sanitizeUsername(credential);
  return {
    email: `${username}@mock.local`,
    username,
  };
}

function cacheUser(user: User): User {
  usersByEmail.set(normalizeEmail(user.email), user);
  usersByUsername.set(normalizeUsername(user.username), user);
  return user;
}

function ensureUniqueUsername(baseUsername: string): string {
  if (!usersByUsername.has(baseUsername)) {
    return baseUsername;
  }

  let suffix = 2;
  while (usersByUsername.has(`${baseUsername}_${suffix}`)) {
    suffix += 1;
  }

  return `${baseUsername}_${suffix}`;
}

function createGeneratedUser(email: string, username: string): User {
  const emailLocalPart = email.split("@")[0] ?? "player";
  const safeUsername = ensureUniqueUsername(
    sanitizeUsername(username || emailLocalPart),
  );
  const displayName = createDisplayName(safeUsername);

  return {
    id: `usr_mock_${simpleHash(email || safeUsername)}`,
    username: safeUsername,
    displayName: displayName || "Player",
    email: email || `${safeUsername}@mock.local`,
    avatarUrl: "",
    country: DEFAULT_COUNTRY,
    role: "owner",
    verified: false,
    joinedAt: new Date().toISOString(),
    favoriteServerIds: [],
  };
}

function createCookieString(name: string, value: string, maxAgeSeconds: number): string {
  return `${name}=${value}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
}

function readCookieFromString(cookieHeader: string, name: string): string | null {
  const prefix = `${name}=`;
  const parts = cookieHeader.split(";").map((entry) => entry.trim());
  const matchedPart = parts.find((entry) => entry.startsWith(prefix));

  return matchedPart ? matchedPart.slice(prefix.length) : null;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function parseSessionUser(rawCookieValue: string): User | null {
  try {
    const parsed = JSON.parse(safeDecode(rawCookieValue)) as Partial<User>;
    if (
      !parsed ||
      typeof parsed.id !== "string" ||
      typeof parsed.username !== "string" ||
      typeof parsed.displayName !== "string" ||
      typeof parsed.email !== "string" ||
      typeof parsed.country !== "string" ||
      (parsed.role !== "guest" &&
        parsed.role !== "user" &&
        parsed.role !== "owner" &&
        parsed.role !== "admin") ||
      typeof parsed.verified !== "boolean" ||
      typeof parsed.joinedAt !== "string" ||
      !Array.isArray(parsed.favoriteServerIds)
    ) {
      return null;
    }

    const user: User = {
      id: parsed.id,
      username: parsed.username,
      displayName: parsed.displayName,
      email: parsed.email,
      avatarUrl: typeof parsed.avatarUrl === "string" ? parsed.avatarUrl : "",
      country: parsed.country,
      role: parsed.role,
      verified: parsed.verified,
      joinedAt: parsed.joinedAt,
      favoriteServerIds: parsed.favoriteServerIds.filter(
        (value): value is string => typeof value === "string",
      ),
    };

    return cacheUser(user);
  } catch {
    return null;
  }
}

async function readCookieValue(name: string): Promise<string | null> {
  if (typeof document !== "undefined") {
    return readCookieFromString(document.cookie, name);
  }

  try {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    return cookieStore.get(name)?.value ?? null;
  } catch {
    return null;
  }
}

export function resolveMockUserFromLoginCredential(credential: string): User | null {
  const identity = inferIdentityFromCredential(credential);
  if (!identity.email && !identity.username) {
    return null;
  }

  const existingByEmail = identity.email
    ? usersByEmail.get(normalizeEmail(identity.email))
    : null;
  if (existingByEmail) {
    return existingByEmail;
  }

  const existingByUsername = identity.username
    ? usersByUsername.get(normalizeUsername(identity.username))
    : null;
  if (existingByUsername) {
    return existingByUsername;
  }

  return cacheUser(createGeneratedUser(identity.email, identity.username));
}

export function registerMockUser(username: string, email: string): User | null {
  const normalizedEmail = normalizeEmail(email);
  const normalizedUsername = sanitizeUsername(username);

  if (!normalizedEmail || !normalizedUsername) {
    return null;
  }

  const existingByEmail = usersByEmail.get(normalizedEmail);
  if (existingByEmail) {
    return existingByEmail;
  }

  const safeUsername = ensureUniqueUsername(normalizedUsername);
  return cacheUser(createGeneratedUser(normalizedEmail, safeUsername));
}

export async function getMockSessionUser(): Promise<User | null> {
  const cookieValue = await readCookieValue(MOCK_AUTH_COOKIE_NAME);
  if (!cookieValue) {
    return null;
  }

  return parseSessionUser(cookieValue);
}

export function persistMockSessionUser(user: User): void {
  if (typeof document === "undefined") {
    return;
  }

  const serialized = encodeURIComponent(JSON.stringify(user));
  document.cookie = createCookieString(
    MOCK_AUTH_COOKIE_NAME,
    serialized,
    COOKIE_MAX_AGE_SECONDS,
  );
}

export function clearMockSessionUser(): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = createCookieString(MOCK_AUTH_COOKIE_NAME, "", 0);
}
