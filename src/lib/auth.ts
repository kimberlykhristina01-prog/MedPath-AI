// ── Types ────────────────────────────────────────────────────
export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: string | null;
  state: string | null;
  avatar_url: string | null;
  created_at: string;
}

export interface Session {
  id: string;
  user_id: string;
  expires_at: string;
  created_at: string;
}

// ── DB Helpers (call team-db CLI) ────────────────────────────
async function db<T = unknown>(sql: string): Promise<T[]> {
  try {
    // Use dynamic require to avoid bundling issues
    const { execSync } = await import("node:child_process");
    const stdout = execSync(`team-db ${JSON.stringify(sql)}`, {
      encoding: "utf-8",
      timeout: 10000,
      maxBuffer: 10 * 1024 * 1024,
    }).trim();
    if (!stdout || stdout === "[]") return [];
    return JSON.parse(stdout) as T[];
  } catch (err) {
    console.error("team-db failed:", err);
    return [];
  }
}

// ── Password Helpers ─────────────────────────────────────────
export async function hashPassword(password: string): Promise<string> {
  return Bun.password.hash(password, { algorithm: "bcrypt", cost: 10 });
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return Bun.password.verify(password, hash);
}

// ── User Operations ──────────────────────────────────────────
export async function createUser(
  email: string,
  password: string,
  fullName: string,
  role?: string,
  state?: string,
): Promise<AuthUser | null> {
  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);
  const now = new Date().toISOString();
  const roleVal = role ? `'${role.replace(/'/g, "''")}'` : "NULL";
  const stateVal = state ? `'${state.replace(/'/g, "''")}'` : "NULL";

  const sql = `INSERT INTO users (id, email, password_hash, full_name, role, state, created_at, updated_at) VALUES ('${id}', '${email.replace(/'/g, "''")}', '${passwordHash.replace(/'/g, "''")}', '${fullName.replace(/'/g, "''")}', ${roleVal}, ${stateVal}, '${now}', '${now}')`;

  await db(sql);
  return getUserById(id);
}

export async function getUserByEmail(email: string): Promise<AuthUser | null> {
  const rows = await db<AuthUser>(
    `SELECT id, email, password_hash, full_name, role, state, avatar_url, created_at FROM users WHERE email = '${email.replace(/'/g, "''")}'`,
  );
  return rows[0] ?? null;
}

export async function getUserById(id: string): Promise<AuthUser | null> {
  const rows = await db<AuthUser>(
    `SELECT id, email, full_name, role, state, avatar_url, created_at FROM users WHERE id = '${id}'`,
  );
  return rows[0] ?? null;
}

export async function getUserWithPasswordByEmail(email: string): Promise<(AuthUser & { password_hash: string }) | null> {
  const rows = await db<AuthUser & { password_hash: string }>(
    `SELECT id, email, password_hash, full_name, role, state, avatar_url, created_at FROM users WHERE email = '${email.replace(/'/g, "''")}'`,
  );
  return rows[0] ?? null;
}

// ── Session Operations ───────────────────────────────────────
export async function createSession(userId: string): Promise<Session | null> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  // Session expires in 30 days
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

  await db(
    `INSERT INTO user_sessions (id, user_id, expires_at, created_at) VALUES ('${id}', '${userId}', '${expiresAt}', '${now}')`,
  );
  return { id, user_id: userId, expires_at: expiresAt, created_at: now };
}

export async function getSession(sessionId: string): Promise<Session | null> {
  const rows = await db<Session>(
    `SELECT id, user_id, expires_at, created_at FROM user_sessions WHERE id = '${sessionId}' AND expires_at > datetime('now')`,
  );
  return rows[0] ?? null;
}

export async function deleteSession(sessionId: string): Promise<void> {
  await db(`DELETE FROM user_sessions WHERE id = '${sessionId}'`);
}

export async function deleteUserSessions(userId: string): Promise<void> {
  await db(`DELETE FROM user_sessions WHERE user_id = '${userId}'`);
}

// ── Cookie Helpers ───────────────────────────────────────────
const SESSION_COOKIE = "medpath_session";

export function setSessionCookie(headers: Headers, sessionId: string): void {
  headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=${sessionId}; HttpOnly; Path=/; Max-Age=${30 * 24 * 60 * 60}; SameSite=Lax; Secure`,
  );
}

export function clearSessionCookie(headers: Headers): void {
  headers.append(
    "Set-Cookie",
    `${SESSION_COOKIE}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax; Secure`,
  );
}

export function getSessionCookie(request: Request): string | null {
  const cookie = request.headers.get("cookie");
  if (!cookie) return null;
  const match = cookie.match(new RegExp(`${SESSION_COOKIE}=([^;]+)`));
  return match ? match[1] : null;
}

// Auth server functions are in auth-server.ts
