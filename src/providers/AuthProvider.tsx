"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getMe, loginUser, logoutUser, registerUser } from "@/src/services/auth.service";
import { ApiError, AUTH_EXPIRED_EVENT } from "@/src/configs";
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

  const handleSessionError = useCallback((err: unknown) => {
    // Only a real 401 means "logged out"; transient network/5xx blips keep the user.
    if (err instanceof ApiError && err.status === 401) {
      setUser(null);
    }
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const me = await getMe();
      setUser(me);
    } catch (err) {
      handleSessionError(err);
    } finally {
      setIsLoading(false);
    }
  }, [handleSessionError]);

  // apiClient dispatches this when a refresh attempt fails: session is really gone.
  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, []);

  useEffect(() => {
    let active = true;
    getMe()
      .then((me) => {
        if (active) setUser(me);
      })
      .catch((err) => {
        if (active) handleSessionError(err);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [handleSessionError]);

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
