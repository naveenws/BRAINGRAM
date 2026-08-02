import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../firebase/config';
import {
  confirmPhoneOTP,
  ensureUserProfile,
  loadUserProfile,
  logout,
  sendPhoneOTP,
  sendResetEmail,
  signInWithEmailPassword,
  signInWithGoogle,
  signUpWithEmail,
  updateUserProfile,
  uploadProfilePhoto,
  type UserProfile
} from '../firebase/authService';
import type { ConfirmationResult } from 'firebase/auth';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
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
  updateProfileDetails: (updates: Partial<UserProfile>) => Promise<void>;
  uploadPhoto: (file: File) => Promise<string>;
  pendingPhoneConfirmation: ConfirmationResult | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [pendingPhoneConfirmation, setPendingPhoneConfirmation] = useState<ConfirmationResult | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      if (currentUser) {
        setUser(currentUser);
        const existingProfile = await loadUserProfile(currentUser.uid);
        if (existingProfile) {
          setProfile(existingProfile);
        } else {
          const freshProfile = await ensureUserProfile(currentUser, 'email');
          setProfile(freshProfile);
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    setAuthError(null);
    try {
      const nextUser = await signUpWithEmail(email, password, displayName);
      setUser(nextUser);
      const nextProfile = await loadUserProfile(nextUser.uid);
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
      const nextProfile = await loadUserProfile(nextUser.uid);
      setProfile(nextProfile || null);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const signOut = async () => {
    await logout();
    setUser(null);
    setProfile(null);
    setPendingPhoneConfirmation(null);
  };

  const forgotPassword = async (email: string) => {
    setAuthError(null);
    await sendResetEmail(email);
  };

  const signInWithGoogleProvider = async () => {
    setAuthError(null);
    try {
      const nextUser = await signInWithGoogle();
      setUser(nextUser);
      const nextProfile = await loadUserProfile(nextUser.uid);
      setProfile(nextProfile || null);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const sendPhoneCode = async (phoneNumber: string) => {
    setAuthError(null);
    try {
      const confirmation = await sendPhoneOTP(phoneNumber);
      setPendingPhoneConfirmation(confirmation);
    } catch (error) {
      setAuthError((error as Error).message);
      throw error;
    }
  };

  const confirmPhoneCode = async (code: string) => {
    if (!pendingPhoneConfirmation) throw new Error('No pending phone verification');
    const nextUser = await confirmPhoneOTP(pendingPhoneConfirmation, code);
    setUser(nextUser);
    const nextProfile = await loadUserProfile(nextUser.uid);
    setProfile(nextProfile || null);
    setPendingPhoneConfirmation(null);
  };

  const updateProfileDetails = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error('No authenticated user');
    const nextProfile = await updateUserProfile(updates, user);
    setProfile(nextProfile);
  };

  const uploadPhoto = async (file: File) => {
    if (!user) throw new Error('No authenticated user');
    const photoUrl = await uploadProfilePhoto(user, file);
    setProfile((current) => current ? { ...current, photoURL: photoUrl } : current);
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
