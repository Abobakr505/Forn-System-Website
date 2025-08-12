import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSession, signOut } from '@/hooks/auth'; // Adjust the import path as necessary
import { supabase } from '@/integrations/supabase/client'; // Adjust the import path as necessary

interface AuthContextType {
  user: any | null; // Replace `any` with a proper type for your user object if available
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session on mount
    const checkSession = async () => {
      const { session, error } = await getSession();
      if (error) {
        console.error('Error fetching session:', error);
      }
      setUser(session?.user || null);
      setLoading(false);
    };

    checkSession();

    // Listen for auth state changes (e.g., sign-in, sign-out)
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
      setLoading(false);
    });

    // Cleanup listener on unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      console.error('Error signing out:', error);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut: handleSignOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};