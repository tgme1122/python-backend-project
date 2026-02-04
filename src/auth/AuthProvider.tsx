import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { UserOut } from "../type/user";
import { tokenStorage } from "./tokenStorage";
import { apiLogin, apiLogout } from "../api/auth.api";
import { http } from "../api/http";

type AuthState = {
  user: UserOut | null;
  isLoading: boolean;
  isAuthed: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
};

const AuthCtx = createContext<AuthState | null>(null);

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

async function fetchMe(): Promise<UserOut> {
  const { data } = await http.get<UserOut>("/users/me");
  return data;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserOut | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthed = !!tokenStorage.getAccess();
  const isAdmin = !!user?.roles?.includes("admin");

  const refreshMe = async () => {
    if (!tokenStorage.getAccess()) {
      setUser(null);
      return;
    }
    try {
      const me = await fetchMe();
      setUser(me);
    } catch {
      // token invalid bo‘lsa
      setUser(null);
    }
  };

  const login = async (email: string, password: string) => {
    const tokens = await apiLogin(email, password);
    tokenStorage.setTokens(tokens.access_token, tokens.refresh_token);
    await refreshMe();
  };

  const logout = async () => {
    try {
      if (tokenStorage.getAccess()) {
        await apiLogout();
      }
    } catch {
      // server logout fail bo‘lsa ham local tokenlarni o‘chiramiz
    } finally {
      tokenStorage.clear();
      setUser(null);
    }
  };

  useEffect(() => {
    (async () => {
      setIsLoading(true);
      await refreshMe();
      setIsLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo<AuthState>(
    () => ({ user, isLoading, isAuthed, isAdmin, login, logout, refreshMe }),
    [user, isLoading, isAuthed, isAdmin]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
