// ============================================================================
// Authentication Context
// ============================================================================
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types';
import { supabase, getCurrentUser, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAdmin: boolean;
  signUp: (email: string, password: string, name: string) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_AUTH_STORAGE_KEY = 'organic_harvest_demo_auth_user';

const demoUsers: Array<User & { password: string }> = [
  {
    id: 'demo-customer-1',
    email: 'demo@organicharvest.com',
    password: 'demo123',
    name: 'Demo Customer',
    role: 'customer',
  },
  {
    id: 'demo-admin-1',
    email: 'admin@organicharvest.com',
    password: 'admin123',
    name: 'Demo Admin',
    role: 'admin',
  },
];

const createDemoAuthError = (message: string) => ({ message });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      try {
        const rawUser = localStorage.getItem(DEMO_AUTH_STORAGE_KEY);
        if (rawUser) {
          setUser(JSON.parse(rawUser) as User);
        }
      } catch (error) {
        console.error('Error loading demo auth session:', error);
      } finally {
        setIsLoading(false);
      }
      return;
    }

    // Check for existing session
    const checkSession = async () => {
      try {
        const profile = await getCurrentUser();
        setUser(profile);
      } catch (error) {
        console.error('Error checking session:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const profile = await getCurrentUser();
        setUser(profile);
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, name: string) => {
    if (!isSupabaseConfigured) {
      return {
        error: createDemoAuthError('Sign up is disabled in demo mode. Use demo credentials to sign in.'),
      };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });

      if (!error && data.user) {
        // Create user profile
        await (supabase.from('users') as any).insert({
          id: data.user.id,
          email,
          name,
          role: 'customer',
        });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      const matchedUser = demoUsers.find(
        demoUser => demoUser.email.toLowerCase() === email.trim().toLowerCase() && demoUser.password === password
      );

      if (!matchedUser) {
        return {
          error: createDemoAuthError('Invalid demo credentials. Try demo@organicharvest.com / demo123.'),
        };
      }

      const { password: _password, ...sessionUser } = matchedUser;
      setUser(sessionUser);
      localStorage.setItem(DEMO_AUTH_STORAGE_KEY, JSON.stringify(sessionUser));

      return { error: null };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      localStorage.removeItem(DEMO_AUTH_STORAGE_KEY);
      setUser(null);
      return;
    }

    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAdmin: user?.role === 'admin',
    signUp,
    signIn,
    signOut,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
