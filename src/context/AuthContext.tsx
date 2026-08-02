import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import {
  signUpWithEmail,
  signInWithEmailPassword,
  signOut as supabaseSignOut,
  sendPasswordResetEmail,
  signInWithGoogle,
  signInWithPhoneOtp,
  verifyPhoneOtp,
  getCurrentSession,
  ensureProfile,
  getProfileById,
  type ProfileRecord
} from '../services/auth';
import { updateProfile, uploadAvatar } from '../services/profile';

interface AuthContextValue {
  user: User | null;
  profile: ProfileRecord | null;
  loading: boolean;
  authError: string | null;
  setAuthError: (message: string | null) => void;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  signInWithGoogleProvider: () => Promise<void>;
  sendPhoneCode: (phoneNumber: string) => Promise<void>;
  confirmPhoneCode: (code: string) => Promise<void>;
  updateProfileDetails: (updates: Partial<ProfileRecord>) => Promise<void>;
  uploadPhoto: (file: File) => Promise<string>;
  pendingPhoneConfirmation: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [pendingPhoneConfirmation, setPendingPhoneConfirmation] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initialiseAuth = async () => {
      try {
        setLoading(true);
        const { data: sessionData } = await getCurrentSession();
        const currentUser = sessionData.session?.user ?? null;
        if (!isMounted) return;

        if (currentUser) {
          setUser(currentUser);
          const existingProfile = await getProfileById(currentUser.id);
          if (!isMounted) return;
          setProfile(existingProfile ?? (await ensureProfile(currentUser)));
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (error) {
        console.warn('Unable to initialize authentication.', error);
        if (isMounted) {
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    void initialiseAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      try {
        const currentUser = session?.user ?? null;
        if (!isMounted) return;

        if (currentUser) {
          setUser(currentUser);
          const existingProfile = await getProfileById(currentUser.id);
          if (!isMounted) return;
          setProfile(existingProfile ?? (await ensureProfile(currentUser)));
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (error) {
        console.warn('Unable to sync authentication state.', error);
        if (isMounted) {
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    setAuthError(null);
    try {
      const nextUser = await signUpWithEmail(email, password, displayName);
      setUser(nextUser);
      const nextProfile = await getProfileById(nextUser.id);
      setProfile(nextProfile || null);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const signIn = async (email: string, password: string) => {
    setAuthError(null);
    try {
      const nextUser = await signInWithEmailPassword(email, password);
      setUser(nextUser);
      const nextProfile = await getProfileById(nextUser.id);
      setProfile(nextProfile || null);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const signOut = async () => {
    await supabaseSignOut();
    setUser(null);
    setProfile(null);
    setPendingPhoneConfirmation(null);
  };

  const forgotPassword = async (email: string) => {
    setAuthError(null);
    await sendPasswordResetEmail(email);
  };

  const signInWithGoogleProvider = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const sendPhoneCode = async (phoneNumber: string) => {
    setAuthError(null);
    try {
      await signInWithPhoneOtp(phoneNumber);
      setPendingPhoneConfirmation(phoneNumber);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const confirmPhoneCode = async (code: string) => {
    if (!pendingPhoneConfirmation) throw new Error('No pending phone verification');
    const nextUser = await verifyPhoneOtp(pendingPhoneConfirmation, code);
    setUser(nextUser);
    const nextProfile = await getProfileById(nextUser.id);
    setProfile(nextProfile || null);
    setPendingPhoneConfirmation(null);
  };

  const updateProfileDetails = async (updates: Partial<ProfileRecord>) => {
    if (!user) throw new Error('No authenticated user');
    const nextProfile = await updateProfile(user.id, updates);
    setProfile(nextProfile);
  };

  const uploadPhoto = async (file: File) => {
    if (!user) throw new Error('No authenticated user');
    const photoUrl = await uploadAvatar(user.id, file);
    setProfile((current) => current ? { ...current, avatar_url: photoUrl } : current);
    return photoUrl;
  };

  const value = useMemo<AuthContextValue>(() => ({
    user,
    profile,
    loading,
    authError,
    setAuthError,
    signUp,
    signIn,
    signOut,
    forgotPassword,
    signInWithGoogleProvider,
    sendPhoneCode,
    confirmPhoneCode,
    updateProfileDetails,
    uploadPhoto,
    pendingPhoneConfirmation
  }), [user, profile, loading, authError, pendingPhoneConfirmation]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside an AuthProvider');
  return context;
};
