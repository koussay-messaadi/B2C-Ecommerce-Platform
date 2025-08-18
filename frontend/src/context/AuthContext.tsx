import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { login as apiLogin, logout as apiLogout } from '../api/auth';

interface AuthValue {
  user: User | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('b2c_user');
    return raw ? (JSON.parse(raw) as User) : null;
  });

  const signIn = async (email: string, password: string) => {
    const next = await apiLogin(email, password);
    localStorage.setItem('b2c_user', JSON.stringify(next));
    setUser(next);
  };

  const signOut = () => {
    apiLogout();
    localStorage.removeItem('b2c_user');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
