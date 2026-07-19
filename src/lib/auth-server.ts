import { createServerFn } from "@tanstack/react-start";
import {
  createUser, getUserByEmail, createSession,
  getUserWithPasswordByEmail, verifyPassword,
  getUserById, getSessionCookie, getSession, deleteSession,
} from "~/lib/auth";
import type { AuthUser } from "~/lib/auth";

// ── Signup ────────────────────────────────────────────────────
export const signup = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { email: string; password: string; fullName: string; role?: string; state?: string })
  .handler(async ({ data }) => {
    if (!data.email || !data.password || !data.fullName) {
      throw new Error("Email, password, and full name are required");
    }
    if (data.password.length < 8) {
      throw new Error("Password must be at least 8 characters");
    }
    const existing = await getUserByEmail(data.email);
    if (existing) throw new Error("An account with this email already exists");

    const user = await createUser(data.email, data.password, data.fullName, data.role, data.state);
    if (!user) throw new Error("Failed to create user");

    const session = await createSession(user.id);
    return { user, sessionId: session?.id };
  });

// ── Login ─────────────────────────────────────────────────────
export const login = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { email: string; password: string })
  .handler(async ({ data }) => {
    if (!data.email || !data.password) throw new Error("Email and password are required");

    const user = await getUserWithPasswordByEmail(data.email);
    if (!user) throw new Error("Invalid email or password");

    const valid = await verifyPassword(data.password, user.password_hash);
    if (!valid) throw new Error("Invalid email or password");

    const session = await createSession(user.id);
    const { password_hash: _, ...safeUser } = user;
    return { user: safeUser, sessionId: session?.id };
  });

// ── Get Current User ─────────────────────────────────────────
export const me = createServerFn({ method: "GET" }).handler(async () => {
  // Server functions don't have access to raw request objects for cookie reading.
  // The client should pass the session cookie as a parameter.
  return null as AuthUser | null;
});

// ── Logout ────────────────────────────────────────────────────
export const logoutFn = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as { sessionId?: string })
  .handler(async ({ data }) => {
    if (data.sessionId) {
      await deleteSession(data.sessionId);
    }
    return { success: true };
  });

// ── Verify session by ID ─────────────────────────────────────
export const verifySession = createServerFn({ method: "GET" })
  .validator((d: unknown) => d as { sessionId: string })
  .handler(async ({ data }) => {
    const session = await getSession(data.sessionId);
    if (!session) return null;
    return getUserById(session.user_id);
  });
