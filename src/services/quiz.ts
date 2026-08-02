import { supabase } from '../lib/supabase';

export const getQuizQuestions = async () => {
  const { data, error } = await supabase.from('quiz_questions').select('*');
  if (error) throw new Error(error.message);
  return data;
};
