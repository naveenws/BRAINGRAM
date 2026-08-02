import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export interface ProfileRecord {
  id: string;
  username: string;
  email: string;
  avatar_url?: string | null;
  xp: number;
  level: number;
  coins: number;
  streak: number;
  created_at: string;
  updated_at: string;
}

export const getCurrentSession = async () => supabase.auth.getSession();

export const signUpWithEmail = async (email: string, password: string, displayName: string): Promise<User> => {
  const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: displayName } } });
  if (error || !data.user) throw new Error(error?.message || 'Sign up failed');
  return data.user;
};

export const signInWithEmailPassword = async (email: string, password: string): Promise<User> => {
  await supabase.auth.signOut({ scope: 'global' }).catch(() => undefined);

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    const message = error?.message || 'Login failed';
    throw new Error(message);
  }

  if (!data.session) {
    throw new Error('No session was created. Please confirm your email or try again.');
  }

  return data.user;
};

export const signOut = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
};

export const sendPasswordResetEmail = async (email: string): Promise<void> => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
  if (error) throw new Error(error.message);
};

export const signInWithGoogle = async (): Promise<void> => {
  const redirectTo = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173';
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo }
  });

  if (error) {
    const message = error.message || 'Google Sign-In failed.';
    const friendlyMessage = /not configured|provider|oauth/i.test(message)
      ? 'Google Sign-In is not configured yet. Finish the Supabase/Google OAuth setup in the dashboard or use email/password instead.'
      : message;
    throw new Error(friendlyMessage);
  }
};

export const signInWithPhoneOtp = async (phoneNumber: string): Promise<void> => {
  const { error } = await supabase.auth.signInWithOtp({ phone: phoneNumber });
  if (error) throw new Error(error.message);
};

export const verifyPhoneOtp = async (phoneNumber: string, token: string): Promise<User> => {
  const { data, error } = await supabase.auth.verifyOtp({ phone: phoneNumber, token, type: 'sms' });
  if (error || !data.user) throw new Error(error?.message || 'OTP verification failed');
  return data.user;
};

export const ensureProfile = async (user: User): Promise<ProfileRecord> => {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle();
  if (error) throw new Error(error.message);
  if (data) return data as ProfileRecord;

  const newProfile = {
    id: user.id,
    username: user.user_metadata?.full_name?.replace(/\s+/g, '').toLowerCase() || user.email?.split('@')[0] || 'learner',
    email: user.email || '',
    avatar_url: user.user_metadata?.avatar_url || null,
    xp: 0,
    level: 1,
    coins: 120,
    streak: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  const { data: inserted, error: insertError } = await supabase.from('profiles').insert([newProfile]).select('*').single();
  if (insertError) throw new Error(insertError.message);
  return inserted as ProfileRecord;
};

export const getProfileById = async (userId: string): Promise<ProfileRecord | null> => {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw new Error(error.message);
  return data as ProfileRecord | null;
};
