describe('Supabase client configuration', () => {
  beforeEach(() => {
    jest.resetModules();
    // Set environment variables before import
    process.env.EXPO_PUBLIC_SUPABASE_URL = 'https://test-project.supabase.co';
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key';
  });

  it('calls createClient with correct URL and anon key', () => {
    const { createClient } = require('@supabase/supabase-js');
    require('../supabase');

    expect(createClient).toHaveBeenCalledWith(
      'https://test-project.supabase.co',
      'test-anon-key',
      expect.any(Object),
    );
  });

  it('sets detectSessionInUrl to false (critical for React Native)', () => {
    const { createClient } = require('@supabase/supabase-js');
    require('../supabase');

    const config = createClient.mock.calls[0][2];
    expect(config.auth.detectSessionInUrl).toBe(false);
  });

  it('sets persistSession to true', () => {
    const { createClient } = require('@supabase/supabase-js');
    require('../supabase');

    const config = createClient.mock.calls[0][2];
    expect(config.auth.persistSession).toBe(true);
  });

  it('uses AsyncStorage as storage adapter', () => {
    const { createClient } = require('@supabase/supabase-js');
    const AsyncStorage = require('@react-native-async-storage/async-storage');
    require('../supabase');

    const config = createClient.mock.calls[0][2];
    expect(config.auth.storage).toBe(AsyncStorage);
  });

  it('enables autoRefreshToken', () => {
    const { createClient } = require('@supabase/supabase-js');
    require('../supabase');

    const config = createClient.mock.calls[0][2];
    expect(config.auth.autoRefreshToken).toBe(true);
  });
});
