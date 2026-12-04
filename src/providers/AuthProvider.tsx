import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import {
  clearStoredToken,
  createDemoJwt,
  getStoredToken,
  parseJwt,
  setStoredToken,
  type AuthUser,
} from "@/lib/auth";
import { loginRequest } from "@/lib/api";
import type { Role } from "@/lib/mock";

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isReady: boolean;
  login: (email: string, password: string) => Promise<{ fromMock: boolean }>;
  loginAsDemo: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    if (urlToken) {
      const parsed = parseJwt(urlToken);
      if (parsed) {
        setStoredToken(urlToken);
        setToken(urlToken);
        setUser(parsed);
        setIsReady(true);
        return;
      }
    }

    const saved = getStoredToken();
    if (saved) {
      const parsed = parseJwt(saved);
      if (parsed) {
        setToken(saved);
        setUser(parsed);
        setIsReady(true);
        return;
      }
      clearStoredToken();
    }

    setIsReady(true);
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await loginRequest(email, password);
      setStoredToken(res.token);
      setToken(res.token);
      setUser(res.user);
      navigate(`/${res.user.role}`);
      return { fromMock: res.fromMock };
    },
    [navigate]
  );

  const loginAsDemo = useCallback(
    (role: Role) => {
      const demoToken = createDemoJwt(role);
      const parsed = parseJwt(demoToken)!;
      setStoredToken(demoToken);
      setToken(demoToken);
      setUser(parsed);
      navigate(`/${role}`);
    },
    [navigate]
  );

  const logout = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
    navigate("/login");
  }, [navigate]);

  return (
    <AuthContext.Provider value={{ user, token, isReady, login, loginAsDemo, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam AuthProvider");
  return ctx;
}
