import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { authApi } from '../api/auth';
import { ApiError, setApiUrl as setHttpApiUrl, setToken as setHttpToken, setUnauthorizedHandler } from '../api/http';
import { DEFAULT_API_URL, resolveStoredApiUrl } from '../config';
import { storage } from '../utils/storage';
import type { User } from '../api/types';

interface AuthContextValue {
  isReady: boolean;
  isLoggedIn: boolean;
  user: User | null;
  apiUrl: string;
  campusId: number | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  updateApiUrl: (url: string) => Promise<void>;
  setCampusId: (id: number | null) => void;
  isCampusRestricted: boolean;
  isCollegeScoped: boolean;
  refreshMe: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [apiUrl, setApiUrlState] = useState(DEFAULT_API_URL);
  const [campusId, setCampusIdState] = useState<number | null>(null);

  // Bootstrap: load saved server URL + session from secure storage.
  useEffect(() => {
    (async () => {
      const savedUrl = await storage.getApiUrl();
      const url = resolveStoredApiUrl(savedUrl);
      setApiUrlState(url);
      setHttpApiUrl(url);
      if (url !== savedUrl) await storage.setApiUrl(url); // migrate old/invalid saved address

      const [token, userRaw] = await Promise.all([storage.getToken(), storage.getUserRaw()]);
      if (token && userRaw) {
        try {
          const parsedUser: User = JSON.parse(userRaw);
          setHttpToken(token);
          setUser(parsedUser);
          if (parsedUser.campus_id) setCampusIdState(parsedUser.campus_id);
        } catch {
          await storage.clearToken();
          await storage.clearUserRaw();
        }
      }
      setIsReady(true);
    })();
  }, []);

  const logout = useCallback(async () => {
    setHttpToken(null);
    setUser(null);
    setCampusIdState(null);
    await Promise.all([storage.clearToken(), storage.clearUserRaw()]);
  }, []);

  // Any 401 from the API clears the session and sends the user back to login.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
    });
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const login = useCallback(async (username: string, password: string) => {
    const res = await authApi.login(username, password);
    setHttpToken(res.token);
    await storage.setToken(res.token);
    await storage.setUserRaw(JSON.stringify(res.user));
    setUser(res.user);
    if (res.user.campus_id) setCampusIdState(res.user.campus_id);
  }, []);

  const refreshMe = useCallback(async () => {
    try {
      const fresh = await authApi.me();
      setUser(fresh);
      await storage.setUserRaw(JSON.stringify(fresh));
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) await logout();
    }
  }, [logout]);

  const updateApiUrl = useCallback(async (url: string) => {
    const trimmed = url.trim().replace(/\/+$/, '');
    setApiUrlState(trimmed);
    setHttpApiUrl(trimmed);
    await storage.setApiUrl(trimmed);
  }, []);

  const isCampusRestricted = !!user && (user.role === 'coordinator' || user.role === 'supervisor') && !!user.campus_id;
  const isCollegeScoped =
    !!user && (user.role === 'coordinator' || user.role === 'dean' || user.role === 'supervisor') && !!user.college_id;

  const setCampusId = useCallback(
    (id: number | null) => {
      if (isCampusRestricted) return; // locked to the user's own campus
      setCampusIdState(id);
    },
    [isCampusRestricted]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      isReady,
      isLoggedIn: !!user,
      user,
      apiUrl,
      campusId: isCampusRestricted ? (user?.campus_id ?? null) : campusId,
      login,
      logout,
      updateApiUrl,
      setCampusId,
      isCampusRestricted,
      isCollegeScoped,
      refreshMe,
    }),
    [isReady, user, apiUrl, campusId, isCampusRestricted, isCollegeScoped, login, logout, updateApiUrl, setCampusId, refreshMe]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
