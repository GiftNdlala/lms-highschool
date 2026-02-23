import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null); // 'student' | 'teacher' | 'parent' | 'principal' | 'moderator' | 'funder'

  const login = useCallback(({ token: jwt, role: newRole }) => {
    setToken(jwt || null);
    setRole(newRole || null);
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setRole(null);
  }, []);

  const value = useMemo(() => ({ token, role, login, logout, getToken: () => token }), [token, role, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
} 