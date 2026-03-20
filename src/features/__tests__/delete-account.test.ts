import { supabase } from '@/lib/supabase';

// We test the deleteAccount logic as a standalone function
// that the delete-account screen will use
import { deleteAccount } from '@/features/delete-account';

describe('deleteAccount', () => {
  const mockSignOut = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('calls supabase.rpc("delete_user_account") then signOut', async () => {
    (supabase.rpc as jest.Mock).mockResolvedValueOnce({ error: null });
    mockSignOut.mockResolvedValueOnce({ error: null });

    const result = await deleteAccount(mockSignOut);

    expect(supabase.rpc).toHaveBeenCalledWith('delete_user_account');
    expect(mockSignOut).toHaveBeenCalled();
    expect(result.error).toBeNull();
  });

  it('on success, signOut is called after rpc', async () => {
    const callOrder: string[] = [];

    (supabase.rpc as jest.Mock).mockImplementation(async () => {
      callOrder.push('rpc');
      return { error: null };
    });

    mockSignOut.mockImplementation(async () => {
      callOrder.push('signOut');
      return { error: null };
    });

    await deleteAccount(mockSignOut);

    expect(callOrder).toEqual(['rpc', 'signOut']);
  });

  it('on rpc error, error is surfaced and signOut is NOT called', async () => {
    const mockError = new Error('Database error');
    (supabase.rpc as jest.Mock).mockResolvedValueOnce({
      error: mockError,
    });

    const result = await deleteAccount(mockSignOut);

    expect(supabase.rpc).toHaveBeenCalledWith('delete_user_account');
    expect(mockSignOut).not.toHaveBeenCalled();
    expect(result.error).toBe(mockError);
  });
});
