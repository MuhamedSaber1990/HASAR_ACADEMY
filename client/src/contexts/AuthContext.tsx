import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi, User } from '@/api/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (email: string, password: string, name: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data, error } = await authApi.me();
      if (data?.user) {
        setUser(data.user);
      } else if (error) {
        console.warn('Auth check failed:', error);
      }
    } catch (err) {
      console.warn('Auth check error:', err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const { data, error } = await authApi.login({ email, password });
    if (data?.user) {
      setUser(data.user);
      return {};
    }
    return { error: error || 'Invalid email or password' };
  };

  const register = async (email: string, password: string, name: string) => {
    const { data, error } = await authApi.register({ email, password, name });
    if (data?.user) {
      setUser(data.user);
      return {};
    }
    return { error: error || 'Registration failed. Please try again.' };
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.warn('Logout error:', err);
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
