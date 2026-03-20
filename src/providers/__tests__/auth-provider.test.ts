import { renderHook, act, waitFor } from '@testing-library/react-native';
import React from 'react';
import { AppState, AppStateStatus } from 'react-native';

// We need to capture the mock supabase client
const mockGetSession = jest.fn().mockResolvedValue({
  data: { session: null },
  error: null,
});
const mockSignUp = jest.fn().mockResolvedValue({
  data: { user: { id: 'test-user' }, session: null },
  error: null,
});
const mockSignInWithPassword = jest.fn().mockResolvedValue({
  data: { user: { id: 'test-user' }, session: { access_token: 'token' } },
  error: null,
});
const mockSignOut = jest.fn().mockResolvedValue({ error: null });
const mockResetPasswordForEmail = jest.fn().mockResolvedValue({ error: null });
const mockUpdateUser = jest.fn().mockResolvedValue({
  data: { user: { id: 'test-user' } },
  error: null,
});
const mockStartAutoRefresh = jest.fn();
const mockStopAutoRefresh = jest.fn();

let authStateCallback: ((event: string, session: any) => void) | null = null;
const mockUnsubscribe = jest.fn();
const mockOnAuthStateChange = jest.fn((callback) => {
  authStateCallback = callback;
  return {
    data: { subscription: { unsubscribe: mockUnsubscribe } },
  };
});

jest.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: (...args: any[]) => mockGetSession(...args),
      signUp: (...args: any[]) => mockSignUp(...args),
      signInWithPassword: (...args: any[]) => mockSignInWithPassword(...args),
      signOut: (...args: any[]) => mockSignOut(...args),
      resetPasswordForEmail: (...args: any[]) => mockResetPasswordForEmail(...args),
      updateUser: (...args: any[]) => mockUpdateUser(...args),
      onAuthStateChange: (...args: any[]) => mockOnAuthStateChange(...args),
      startAutoRefresh: (...args: any[]) => mockStartAutoRefresh(...args),
      stopAutoRefresh: (...args: any[]) => mockStopAutoRefresh(...args),
    },
  },
}));

// Mock AppState
let appStateChangeHandler: ((state: AppStateStatus) => void) | null = null;
const mockAddEventListener = jest.fn((event: string, handler: (state: AppStateStatus) => void) => {
  if (event === 'change') {
    appStateChangeHandler = handler;
  }
  return { remove: jest.fn() };
});

jest.spyOn(AppState, 'addEventListener').mockImplementation(mockAddEventListener);

// Import after mocking
import { AuthProvider, useAuth } from '@/providers/auth-provider';

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return React.createElement(AuthProvider, null, children);
  };
}

describe('AuthProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    authStateCallback = null;
    appStateChangeHandler = null;
    mockGetSession.mockResolvedValue({
      data: { session: null },
      error: null,
    });
  });

  describe('initialization', () => {
    it('calls getSession on mount and sets isLoading to false', async () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      // Initially loading
      expect(result.current.isLoading).toBe(true);

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(mockGetSession).toHaveBeenCalledTimes(1);
      expect(result.current.session).toBeNull();
    });

    it('registers onAuthStateChange listener on mount', async () => {
      renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(mockOnAuthStateChange).toHaveBeenCalledTimes(1);
      });

      expect(mockOnAuthStateChange).toHaveBeenCalledWith(expect.any(Function));
    });

    it('updates session when onAuthStateChange fires', async () => {
      const mockSession = { access_token: 'test-token', user: { id: 'u1' } };

      const { result } = renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Simulate auth state change
      act(() => {
        authStateCallback?.('SIGNED_IN', mockSession);
      });

      expect(result.current.session).toBe(mockSession);
    });
  });

  describe('signUp', () => {
    it('calls supabase.auth.signUp with email and password', async () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      await act(async () => {
        await result.current.signUp('test@example.com', 'password123');
      });

      expect(mockSignUp).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
        options: expect.any(Object),
      });
    });
  });

  describe('signIn', () => {
    it('calls supabase.auth.signInWithPassword with email and password', async () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      await act(async () => {
        await result.current.signIn('test@example.com', 'password123');
      });

      expect(mockSignInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });

  describe('signOut', () => {
    it('calls supabase.auth.signOut', async () => {
      const { result } = renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      await act(async () => {
        await result.current.signOut();
      });

      expect(mockSignOut).toHaveBeenCalledTimes(1);
    });
  });

  describe('AppState auto-refresh', () => {
    it('calls startAutoRefresh when app becomes active and stopAutoRefresh when backgrounded', async () => {
      renderHook(() => useAuth(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => {
        expect(mockAddEventListener).toHaveBeenCalledWith('change', expect.any(Function));
      });

      // Simulate app becoming active
      act(() => {
        appStateChangeHandler?.('active' as AppStateStatus);
      });

      expect(mockStartAutoRefresh).toHaveBeenCalled();

      // Simulate app going to background
      act(() => {
        appStateChangeHandler?.('background' as AppStateStatus);
      });

      expect(mockStopAutoRefresh).toHaveBeenCalled();
    });
  });
});

describe('useAuth', () => {
  it('throws when used outside AuthProvider', () => {
    // Suppress console.error for this test
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useAuth());
    }).toThrow('useAuth must be used within an AuthProvider');

    spy.mockRestore();
  });
});
