import { supabase } from '@/lib/supabase';

/**
 * Permanently deletes the user's account and all associated data.
 *
 * Calls the `delete_user_account` Supabase RPC function, which cascades
 * deletion to all user data (profiles, practice history, journals).
 * On success, calls signOut to clear the local session.
 *
 * @param signOut - The signOut function from useAuth()
 * @returns An object with `error` (null on success, Error on failure)
 */
export async function deleteAccount(
  signOut: () => Promise<{ error: Error | null } | void>,
): Promise<{ error: Error | null }> {
  const { error } = await supabase.rpc('delete_user_account');

  if (error) {
    return { error };
  }

  await signOut();
  return { error: null };
}
