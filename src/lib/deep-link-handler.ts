import * as QueryParams from 'expo-auth-session/build/QueryParams';
import { supabase } from '@/lib/supabase';

/**
 * Extracts access_token and refresh_token from a deep link URL
 * and establishes a Supabase session.
 *
 * Used for email verification and password reset flows where
 * the user taps a link that opens the app with auth tokens
 * in the URL fragment/params.
 */
export async function createSessionFromUrl(url: string) {
  const { params, errorCode } = QueryParams.getQueryParams(url);

  if (errorCode) {
    throw new Error(`Deep link error: ${errorCode}`);
  }

  const { access_token, refresh_token } = params;

  if (!access_token || !refresh_token) {
    throw new Error('Missing access_token or refresh_token in URL');
  }

  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });

  if (error) {
    throw error;
  }

  return data.session;
}
