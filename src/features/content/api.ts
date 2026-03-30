import { supabase } from '@/lib/supabase';
import { Tables } from '@/types/database.types';

export type SefirotPath = Tables<'sefirotic_paths'>;
export type PathContent = Tables<'path_content'>;

export type PathWithContent = SefirotPath & {
  content: PathContent[];
};

/**
 * Fetch all sefirotic paths ordered by display_order.
 */
export async function fetchPaths(): Promise<SefirotPath[]> {
  const { data, error } = await supabase
    .from('sefirotic_paths')
    .select('*')
    .order('display_order');

  if (error) throw error;
  return data;
}

/**
 * Fetch a single sefirotic path by slug.
 */
export async function fetchPathBySlug(slug: string): Promise<SefirotPath> {
  const { data, error } = await supabase
    .from('sefirotic_paths')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Fetch all content for a given path, ordered by display_order.
 */
export async function fetchPathContent(pathId: string): Promise<PathContent[]> {
  const { data, error } = await supabase
    .from('path_content')
    .select('*')
    .eq('path_id', pathId)
    .order('display_order');

  if (error) throw error;
  return data;
}

/**
 * Fetch a path with all its content in a single call.
 */
export async function fetchPathWithContent(slug: string): Promise<PathWithContent> {
  const { data, error } = await supabase
    .from('sefirotic_paths')
    .select('*, content:path_content(*)')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data as PathWithContent;
}

/**
 * Fetch all paths with their content (for browse mode).
 */
export async function fetchAllPathsWithContent(): Promise<PathWithContent[]> {
  const { data, error } = await supabase
    .from('sefirotic_paths')
    .select('*, content:path_content(*)')
    .order('display_order');

  if (error) throw error;
  return (data as PathWithContent[]).map((path) => ({
    ...path,
    content: [...path.content].sort((a, b) => a.display_order - b.display_order),
  }));
}
