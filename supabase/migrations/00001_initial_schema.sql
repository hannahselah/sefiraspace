-- Phase 1: Initial database schema for Sefiraspace
-- Creates profiles table with RLS, auto-profile trigger, and account deletion function
-- SEC-01: All tables have RLS enabled from day one
-- SEC-04: Database schema enforces user isolation via RLS policies

-- =============================================================================
-- Profiles table
-- =============================================================================
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Enable RLS immediately (never create a table without RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- =============================================================================
-- RLS Policies
-- Using (select auth.uid()) subquery wrapper for performance (evaluates once per query)
-- =============================================================================
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- Note: INSERT is handled by the trigger (SECURITY DEFINER), not by client RLS.
-- No INSERT policy needed on profiles for the client.

-- =============================================================================
-- Auto-create profile on signup
-- =============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (new.id, new.raw_user_meta_data->>'display_name');
  RETURN new;
END;
$$;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================================================
-- Auto-update updated_at timestamp
-- =============================================================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  new.updated_at = NOW();
  RETURN new;
END;
$$;

CREATE OR REPLACE TRIGGER on_profile_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- =============================================================================
-- Account deletion function (callable via RPC)
-- Uses SECURITY DEFINER to delete from auth.users; CASCADE handles the rest
-- =============================================================================
CREATE OR REPLACE FUNCTION public.delete_user_account()
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER SET search_path = ''
AS $$
  DELETE FROM auth.users WHERE id = auth.uid();
$$;
