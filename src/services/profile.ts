import { supabase } from '../lib/supabase';
import type { ProfileRecord } from './auth';

export const updateProfile = async (userId: string, updates: Partial<ProfileRecord>): Promise<ProfileRecord> => {
  const { data, error } = await supabase.from('profiles').update({ ...updates, updated_at: new Date().toISOString() }).eq('id', userId).select('*').single();
  if (error || !data) throw new Error(error?.message || 'Profile update failed');
  return data as ProfileRecord;
};

export const uploadAvatar = async (userId: string, file: File): Promise<string> => {
  const filePath = `${userId}/${file.name}`;
  const { error: uploadError } = await supabase.storage.from('avatars').upload(filePath, file, { upsert: true });
  if (uploadError) throw new Error(uploadError.message);

  const { data } = supabase.storage.from('avatars').getPublicUrl(filePath);
  if (!data?.publicUrl) throw new Error('Avatar URL unavailable');

  await updateProfile(userId, { avatar_url: data.publicUrl });
  return data.publicUrl;
};
