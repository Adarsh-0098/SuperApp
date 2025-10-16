
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  metadata: {
      creationTime?: string;
      lastSignInTime?: string;
  }
  role?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (user: Omit<User, 'role'>) => void;
  logout: () => void;
  setUserRole: (role: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('fmcg-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('fmcg-user');
    } finally {
        setLoading(false);
    }
  }, []);

  const login = (userData: Omit<User, 'role'>) => {
    const newUser = { ...userData };
    localStorage.setItem('fmcg-user', JSON.stringify(newUser));
    setUser(newUser);
    router.push('/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('fmcg-user');
    setUser(null);
    router.push('/login');
  };

  const setUserRole = (role: string) => {
    if (user) {
      const updatedUser = { ...user, role };
      localStorage.setItem('fmcg-user', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUserRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
