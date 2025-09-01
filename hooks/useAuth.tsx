
import React, { createContext, useContext, useState, useMemo } from 'react';
import type { User, Role } from '../types';
import { MOCK_USERS } from '../services/mockApiService';

interface AuthContextType {
  user: User | null;
  login: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (role: Role) => {
    const userToLogin = MOCK_USERS.find(u => u.role === role);
    if (userToLogin) {
      setUser(userToLogin);
    } else {
      console.error("No mock user found for role:", role);
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
