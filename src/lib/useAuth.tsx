import { createContext, useContext, useState, useEffect, type ReactNode, useCallback } from "react";
import type { AuthUser } from "~/lib/auth";
import { signup, login, logoutFn, verifySession } from "~/lib/auth-server";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  signup: (email: string, password: string, fullName: string, role?: string, state?: string) => Promise<{ error?: string }>;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  signup: async () => ({ error: "Not initialized" }),
  login: async () => ({ error: "Not initialized" }),
  logout: async () => {},
  refresh: async () => {},
});

const SESSION_KEY = "medpath_sid";

function getSessionId(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`${SESSION_KEY}=([^;]+)`));
  return match ? match[1] : null;
}

function setSessionId(id: string) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toUTCString();
  document.cookie = `${SESSION_KEY}=${id}; expires=${expires}; path=/; SameSite=Lax; Secure`;
}

function clearSessionId() {
  if (typeof document === "undefined") return;
  document.cookie = `${SESSION_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const sid = getSessionId();
      if (!sid) {
        setUser(null);
        setLoading(false);
        return;
      }
      const u = await verifySession({ data: { sessionId: sid } });
      setUser(u ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSignup = useCallback(async (email: string, password: string, fullName: string, role?: string, state?: string) => {
    try {
      const result = await signup({ data: { email, password, fullName, role, state } });
      if (result.sessionId) {
        setSessionId(result.sessionId);
      }
      setUser(result.user);
      return {};
    } catch (err: any) {
      return { error: err.message || "Signup failed" };
    }
  }, []);

  const handleLogin = useCallback(async (email: string, password: string) => {
    try {
      const result = await login({ data: { email, password } });
      if (result.sessionId) {
        setSessionId(result.sessionId);
      }
      setUser(result.user);
      return {};
    } catch (err: any) {
      return { error: err.message || "Login failed" };
    }
  }, []);

  const handleLogout = useCallback(async () => {
    const sid = getSessionId();
    if (sid) {
      await logoutFn({ data: { sessionId: sid } });
    }
    clearSessionId();
    setUser(null);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <AuthContext.Provider value={{ user, loading, signup: handleSignup, login: handleLogin, logout: handleLogout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
