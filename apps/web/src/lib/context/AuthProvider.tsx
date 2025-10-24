// src/lib/context/AuthProvider.tsx
"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import type { User, Session } from '@supabase/supabase-js'; // Import the correct types

// Define a cleaner type for our user state
type AuthUser = User | null;

// Define the context shape
type AuthContextType = {
  user: AuthUser;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
};

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create the provider component
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser>(null);
  const [loading, setLoading] = useState(true); // Start loading

  useEffect(() => {
    // 1. Check for an existing session on load
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };
    getSession();

    // 2. Listen for auth state changes (login, logout)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false); // Stop loading when auth state is confirmed
    });

    // 3. Clean up the listener on unmount
    return () => {
      listener.subscription?.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    // No need to set loading here, the listener will handle it
    const res = await supabase.auth.signInWithPassword({ email, password });
    return res;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // Show children only when not loading
  const value = { user, loading, signIn, signOut };
  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};

// Create the custom hook
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};