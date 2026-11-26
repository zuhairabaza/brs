import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/client';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    validateStoredAuth();
  }, []);

  async function validateStoredAuth() {
    try {
      const storedToken = await storage.getToken();
      const storedUser = await storage.getUser();
      if (storedToken && storedUser) {
        try {
          const res = await api.get('/auth/me');
          const freshUser = res.data;
          await storage.setUser(freshUser);
          setToken(storedToken);
          setUser(freshUser);
        } catch (e) {
          await storage.clear();
        }
      }
    } catch (e) {
      console.error('Failed to validate auth:', e);
    } finally {
      setIsLoading(false);
    }
  }

  async function login(username, password) {
    const res = await api.post('/auth/login', { username, password });
    const { token: newToken, user: userData } = res.data;
    await storage.setToken(newToken);
    await storage.setUser(userData);
    setToken(newToken);
    setUser(userData);
    return userData;
  }

  async function logout() {
    await storage.clear();
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, logout, isLoggedIn: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
