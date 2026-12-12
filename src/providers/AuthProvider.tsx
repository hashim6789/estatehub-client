"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getMe, loginUser, logoutUser, registerUser } from "@/src/services/auth.service";
import type { AuthUser, LoginRequest, RegisterRequest } from "@/src/types/auth.type";

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  login: (payload: LoginRequest) => Promise<AuthUser>;
  register: (payload: RegisterRequest) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const me = await getMe();
      setUser(me);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Bootstrap the session once on mount. State is only updated from the
  // promise callbacks below (never synchronously inside the effect body),
  // and the `active` flag drops late results after unmount — this keeps
  // react-hooks/set-state-in-effect and exhaustive-deps satisfied.
  useEffect(() => {
    let active = true;
    getMe()
      .then((me) => {
        if (active) setUser(me);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = async (payload: LoginRequest) => {
    const u = await loginUser(payload);
    setUser(u);
    return u;
  };

  const register = async (payload: RegisterRequest) => {
    const u = await registerUser(payload);
    return u;
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, refreshSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
