import { supabase } from '@/lib/supabase';

/**
 * Save a completed assessment to the user_assessments table.
 */
export async function saveAssessment(
  userId: string,
  pathId: string,
  answers: Record<string, string>,
): Promise<void> {
  const { error } = await supabase.from('user_assessments').insert({
    user_id: userId,
    path_id: pathId,
    answers,
  });

  if (error) throw error;
}

/**
 * Fetch the most recent assessment for a user.
 * Returns null if no assessments exist.
 */
export async function fetchLatestAssessment(
  userId: string,
): Promise<{
  path_id: string;
  answers: Record<string, unknown>;
  created_at: string;
} | null> {
  const { data, error } = await supabase
    .from('user_assessments')
    .select('path_id, answers, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .single();

  if (error) throw error;
  return data ?? null;
}

/**
 * Fetch all assessments for a user, ordered by most recent first.
 */
export async function fetchAssessmentHistory(
  userId: string,
): Promise<
  Array<{
    id: string;
    path_id: string;
    answers: Record<string, unknown>;
    created_at: string;
  }>
> {
  const { data, error } = await supabase
    .from('user_assessments')
    .select('id, path_id, answers, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data ?? [];
}
