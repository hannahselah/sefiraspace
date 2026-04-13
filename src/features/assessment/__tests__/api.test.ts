import { supabase } from '@/lib/supabase';
import {
  saveAssessment,
  fetchLatestAssessment,
  fetchAssessmentHistory,
} from '../api';

// Helper to create a chainable mock that resolves at the end
function mockQuery(resolvedValue: { data: unknown; error: unknown }) {
  return () =>
    new Proxy(
      {},
      {
        get: (_target, prop) => {
          if (prop === 'then') {
            return (resolve: (val: unknown) => void) => resolve(resolvedValue);
          }
          return jest.fn().mockReturnValue(
            new Proxy(
              {},
              {
                get: (_t, p) => {
                  if (p === 'then') {
                    return (resolve: (val: unknown) => void) =>
                      resolve(resolvedValue);
                  }
                  return jest.fn().mockReturnValue(
                    new Proxy(
                      {},
                      {
                        get: (_t2, p2) => {
                          if (p2 === 'then') {
                            return (resolve: (val: unknown) => void) =>
                              resolve(resolvedValue);
                          }
                          return jest
                            .fn()
                            .mockReturnValue(resolvedValue);
                        },
                      },
                    ),
                  );
                },
              },
            ),
          );
        },
      },
    );
}

const mockAssessment = {
  id: 'assessment-1',
  user_id: 'user-1',
  path_id: 'path-1',
  answers: { q1: 'a1', q2: 'a2' },
  created_at: '2026-01-01T00:00:00Z',
};

describe('Assessment API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveAssessment', () => {
    it('calls supabase insert on user_assessments', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error: null })(),
      );

      await saveAssessment('user-1', 'path-1', { q1: 'a1', q2: 'a2' });

      expect(supabase.from).toHaveBeenCalledWith('user_assessments');
    });

    it('throws on error', async () => {
      const error = { message: 'Insert failed' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })(),
      );

      await expect(
        saveAssessment('user-1', 'path-1', { q1: 'a1' }),
      ).rejects.toEqual(error);
    });
  });

  describe('fetchLatestAssessment', () => {
    it('returns most recent assessment for user', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: mockAssessment, error: null })(),
      );

      const result = await fetchLatestAssessment('user-1');

      expect(supabase.from).toHaveBeenCalledWith('user_assessments');
      expect(result).toEqual(mockAssessment);
    });

    it('returns null when no assessments exist', async () => {
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error: null })(),
      );

      const result = await fetchLatestAssessment('user-1');
      expect(result).toBeNull();
    });

    it('throws on error', async () => {
      const error = { message: 'Query failed' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })(),
      );

      await expect(fetchLatestAssessment('user-1')).rejects.toEqual(error);
    });
  });

  describe('fetchAssessmentHistory', () => {
    it('returns all assessments ordered by created_at desc', async () => {
      const history = [mockAssessment, { ...mockAssessment, id: 'assessment-2' }];
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: history, error: null })(),
      );

      const result = await fetchAssessmentHistory('user-1');

      expect(supabase.from).toHaveBeenCalledWith('user_assessments');
      expect(result).toEqual(history);
    });

    it('throws on error', async () => {
      const error = { message: 'Query failed' };
      (supabase.from as jest.Mock).mockReturnValue(
        mockQuery({ data: null, error })(),
      );

      await expect(fetchAssessmentHistory('user-1')).rejects.toEqual(error);
    });
  });
});
