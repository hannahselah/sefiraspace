import { supabase } from '@/lib/supabase';
import {
  fetchPaths,
  fetchPathBySlug,
  fetchPathContent,
  fetchPathWithContent,
  fetchAllPathsWithContent,
} from '../api';

// Helper to create a chainable mock that resolves at the end
function mockQuery(resolvedValue: { data: unknown; error: unknown }) {
  const chain: Record<string, jest.Mock> = {};
  const handler = () => new Proxy(chain, {
    get: (_target, prop) => {
      if (prop === 'then') {
        return (resolve: (val: unknown) => void) => resolve(resolvedValue);
      }
      return jest.fn().mockReturnValue(new Proxy({}, {
        get: (_t, p) => {
          if (p === 'then') {
            return (resolve: (val: unknown) => void) => resolve(resolvedValue);
          }
          return jest.fn().mockReturnValue(new Proxy({}, {
            get: (_t2, p2) => {
              if (p2 === 'then') {
                return (resolve: (val: unknown) => void) => resolve(resolvedValue);
              }
              return jest.fn().mockReturnValue(new Proxy({}, {
                get: (_t3, p3) => {
                  if (p3 === 'then') {
                    return (resolve: (val: unknown) => void) => resolve(resolvedValue);
                  }
                  return jest.fn().mockReturnValue(resolvedValue);
                },
              }));
            },
          }));
        },
      }));
    },
  });
  return handler;
}

const mockPaths = [
  {
    id: 'path-1',
    slug: 'chesed-gevurah',
    name: 'Chesed & Gevurah',
    sefirah_a: 'Chesed',
    sefirah_b: 'Gevurah',
    core_dynamic: 'Love & Boundaries',
    description: 'The sacred balance...',
    educational_context: 'Chesed is loving-kindness...',
    display_order: 1,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'path-2',
    slug: 'chochmah-chesed',
    name: 'Chochmah & Chesed',
    sefirah_a: 'Chochmah',
    sefirah_b: 'Chesed',
    core_dynamic: 'Wisdom & Loving-Kindness',
    description: 'The flow from intuitive wisdom...',
    educational_context: 'Chochmah is wisdom...',
    display_order: 2,
    created_at: '2026-01-01T00:00:00Z',
  },
];

const mockContent = [
  {
    id: 'content-1',
    path_id: 'path-1',
    content_type: 'video' as const,
    title: 'Balancing Give & Receive',
    description: 'A gentle yoga practice...',
    media_url: null,
    journal_prompt: null,
    duration_seconds: 1800,
    is_placeholder: true,
    display_order: 1,
    created_at: '2026-01-01T00:00:00Z',
  },
  {
    id: 'content-2',
    path_id: 'path-1',
    content_type: 'audio' as const,
    title: 'The Heart\'s Boundaries',
    description: 'A guided meditation...',
    media_url: null,
    journal_prompt: null,
    duration_seconds: 900,
    is_placeholder: true,
    display_order: 2,
    created_at: '2026-01-01T00:00:00Z',
  },
];

describe('Content API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('fetchPaths', () => {
    it('returns paths ordered by display_order', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: mockPaths, error: null })()
      );

      const result = await fetchPaths();

      expect(supabase.from).toHaveBeenCalledWith('sefirotic_paths');
      expect(result).toEqual(mockPaths);
    });

    it('throws on error', async () => {
      const error = { message: 'Database error', code: '42P01' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })()
      );

      await expect(fetchPaths()).rejects.toEqual(error);
    });
  });

  describe('fetchPathBySlug', () => {
    it('fetches a single path by slug', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: mockPaths[0], error: null })()
      );

      const result = await fetchPathBySlug('chesed-gevurah');

      expect(supabase.from).toHaveBeenCalledWith('sefirotic_paths');
      expect(result).toEqual(mockPaths[0]);
    });

    it('throws on error', async () => {
      const error = { message: 'Not found', code: 'PGRST116' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })()
      );

      await expect(fetchPathBySlug('nonexistent')).rejects.toEqual(error);
    });
  });

  describe('fetchPathContent', () => {
    it('fetches content for a path', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: mockContent, error: null })()
      );

      const result = await fetchPathContent('path-1');

      expect(supabase.from).toHaveBeenCalledWith('path_content');
      expect(result).toEqual(mockContent);
    });

    it('throws on error', async () => {
      const error = { message: 'Database error' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })()
      );

      await expect(fetchPathContent('path-1')).rejects.toEqual(error);
    });
  });

  describe('fetchPathWithContent', () => {
    it('fetches a path with nested content', async () => {
      const pathWithContent = { ...mockPaths[0], content: mockContent };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: pathWithContent, error: null })()
      );

      const result = await fetchPathWithContent('chesed-gevurah');

      expect(supabase.from).toHaveBeenCalledWith('sefirotic_paths');
      expect(result).toEqual(pathWithContent);
    });
  });

  describe('fetchAllPathsWithContent', () => {
    it('fetches all paths with content sorted by display_order', async () => {
      const allPaths = mockPaths.map((p) => ({
        ...p,
        content: mockContent.map((c) => ({ ...c, path_id: p.id })),
      }));
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: allPaths, error: null })()
      );

      const result = await fetchAllPathsWithContent();

      expect(supabase.from).toHaveBeenCalledWith('sefirotic_paths');
      expect(result).toHaveLength(2);
      expect(result[0].content).toHaveLength(2);
    });
  });
});
