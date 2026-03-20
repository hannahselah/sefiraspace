# Phase 1: Foundation and Auth - Research

**Researched:** 2026-03-11
**Domain:** Expo project scaffolding, Supabase auth integration, RLS-enforced database schema, design system tokens, tab navigation
**Confidence:** HIGH

## Summary

Phase 1 establishes the entire technical foundation: an Expo SDK 53 project with file-based routing, a Supabase backend with RLS-enforced tables, a complete email/password auth flow (signup, verification, login, password reset, session persistence, logout), an auth-gated app shell with tab navigation, a calming design system, and settings screens including account deletion and privacy policy display. This is a greenfield project -- the worktree currently contains only a README.

The Supabase + Expo integration is well-documented with official guides from both Expo and Supabase. The auth-gated routing pattern uses Expo Router's `Stack.Protected` API (SDK 53+), which is the declarative replacement for the older redirect-based approach. The database schema must have RLS enabled on every table from day one -- 83% of Supabase security incidents involve RLS misconfiguration.

**Primary recommendation:** Use `Stack.Protected` guard pattern for auth gating, `AsyncStorage` with `detectSessionInUrl: false` for Supabase session persistence, a PostgreSQL trigger to auto-create profiles on signup, `ON DELETE CASCADE` foreign keys for clean account deletion, and a centralized theme token system for the pastel design language.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| AUTH-01 | User can sign up with email and password | Supabase `signUp({ email, password })` -- official React Native quickstart pattern |
| AUTH-02 | User receives email verification after signup | Supabase default behavior; requires deep link handling with custom URL scheme |
| AUTH-03 | User can log in with email and password | Supabase `signInWithPassword({ email, password })` -- standard pattern |
| AUTH-04 | User can reset password via email link | Supabase `resetPasswordForEmail()` with `redirectTo` + deep link token extraction |
| AUTH-05 | User session persists across app restarts | AsyncStorage adapter for Supabase client + AppState auto-refresh pattern |
| AUTH-06 | User can log out | Supabase `signOut()` + auth state listener clears session |
| SEC-01 | All Supabase tables have RLS enabled from day one | RLS policies using `(select auth.uid()) = user_id` on every table |
| SEC-04 | Database schema enforces user isolation | Foreign keys to `auth.users`, RLS policies, `ON DELETE CASCADE` |
| UX-01 | App uses pastel palette (soft lavenders, gentle teals, warm golds) | Centralized theme tokens in `theme/colors.ts` |
| UX-02 | Subtle sacred geometry used as background/design motif | SVG patterns or `expo-linear-gradient` backgrounds with geometric overlays |
| UX-03 | Typography is clean, readable, spiritual but not ornate | `expo-font` with Google Fonts; typography scale in `theme/typography.ts` |
| UX-04 | Tone of copy is warm, reflective, inviting | Copy constants file with UI text; warm language in auth screens and errors |
| NAV-03 | Tab-based navigation with clear access to assessment, browse, profile, and settings | Expo Router `(tabs)/_layout.tsx` with `Tabs` component from `expo-router` |
| SETT-01 | User can manage account (email, password) | Supabase `updateUser({ email })` and `updateUser({ password })` |
| SETT-03 | Settings displays privacy policy and encryption info prominently | Static screen in settings with privacy policy text and encryption explanation |
| SETT-04 | User can delete their account and all associated data | Security definer PostgreSQL function + `ON DELETE CASCADE` + client `signOut()` |
</phase_requirements>

## Standard Stack

### Core (Phase 1 Specific)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Expo SDK | 53 | App framework, build tooling | Stable, React Native 0.79, New Architecture default, wide library compat |
| Expo Router | v5 (SDK 53) | File-based navigation, auth-gated routing | `Stack.Protected` guard API for declarative auth gating |
| @supabase/supabase-js | latest | Backend client (auth, database, storage) | Official Expo integration guide; pure JS, no native deps |
| @react-native-async-storage/async-storage | 2.1.x | Supabase session persistence | Official Supabase storage adapter for React Native |
| expo-secure-store | SDK 53 bundled | Sensitive data storage (future encryption keys) | iOS Keychain / Android Keystore; used by Expo Router auth example |
| expo-font | SDK 53 bundled | Custom typography loading | `useFonts` hook with SplashScreen integration |
| expo-splash-screen | SDK 53 bundled | Loading screen while fonts/auth resolve | `preventAutoHideAsync()` pattern |
| expo-linear-gradient | SDK 53 compatible | Gradient backgrounds for calming UI | Smooth pastel transitions; native rendering |
| expo-linking | SDK 53 bundled | Deep link handling for email verification/password reset | Required for Supabase auth email flows |
| expo-web-browser | SDK 53 bundled | OAuth browser session (future) and auth redirect completion | `maybeCompleteAuthSession()` for web compat |
| react-native-safe-area-context | 5.x | Safe area insets (notch, dynamic island) | Required by Expo Router layouts |
| react-native-screens | ~4.x | Native screen containers | Required by Expo Router |
| TypeScript | 5.x | Type safety | Ships with Expo; non-negotiable |

### Supporting (Phase 1 Specific)

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @expo/vector-icons | SDK 53 bundled | Tab bar icons | Tab layout icon rendering |
| expo-status-bar | SDK 53 bundled | Status bar styling | Match status bar to pastel theme |
| expo-constants | SDK 53 bundled | Environment variable access | `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| AsyncStorage for Supabase sessions | expo-secure-store with encryption wrapper | More secure but adds complexity; AsyncStorage is the official Supabase adapter |
| expo-sqlite/localStorage polyfill | AsyncStorage | Newer Supabase approach but less battle-tested on React Native |
| Stack.Protected guard pattern | Redirect-based auth (useSegments + useRouter) | Redirect pattern still works but is the older approach; Stack.Protected is declarative and cleaner |
| StyleSheet.create + theme tokens | NativeWind / Tailwind | Tailwind adds dependency for a single-dev project with custom palette; raw StyleSheet is simpler |
| Security definer function for account deletion | Edge Function with service_role | Edge Function is more flexible but more infrastructure; security definer is simpler for this use case |

### Installation

```bash
# Create project
npx create-expo-app@latest sefiraspace --template default@sdk-53

# Supabase
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage

# UI essentials (most are SDK-bundled but explicit install ensures versions)
npx expo install expo-linear-gradient expo-font expo-splash-screen expo-secure-store
npx expo install expo-linking expo-web-browser expo-constants expo-status-bar
npx expo install react-native-safe-area-context react-native-screens

# Dev tooling
npx expo install expo-dev-client
```

Note: Use `npx expo install` for all Expo-managed packages to get SDK 53-compatible versions.

## Architecture Patterns

### Recommended Project Structure (Phase 1)

```
src/
  app/                            # Expo Router file-based routes
    _layout.tsx                   # Root layout: providers, splash, fonts, auth guard
    +not-found.tsx                # 404 handler
    (auth)/                       # Unauthenticated route group
      _layout.tsx                 # Auth stack layout (no tabs)
      login.tsx                   # Login screen
      register.tsx                # Registration screen
      forgot-password.tsx         # Password reset request
      reset-password.tsx          # New password entry (from deep link)
      verify-email.tsx            # Email verification pending screen
    (tabs)/                       # Authenticated tab navigator
      _layout.tsx                 # Tab layout with icons and pastel styling
      index.tsx                   # Home screen (placeholder for Phase 2)
      assess.tsx                  # Assessment tab (placeholder for Phase 2)
      browse.tsx                  # Browse paths (placeholder for Phase 2)
      profile.tsx                 # Profile tab (placeholder for Phase 2)
    settings/                     # Settings screens (outside tabs, stacked)
      _layout.tsx                 # Settings stack layout
      index.tsx                   # Settings main screen
      account.tsx                 # Account management (email, password)
      privacy-policy.tsx          # Privacy policy display
      delete-account.tsx          # Account deletion confirmation
  lib/                            # Core infrastructure
    supabase.ts                   # Singleton Supabase client with AsyncStorage adapter
    constants.ts                  # App-wide constants (app name, URLs)
  providers/                      # React Context providers
    auth-provider.tsx             # Supabase Auth state management (onAuthStateChange)
  hooks/                          # Shared custom hooks
    use-auth.ts                   # Auth state access hook (wraps context)
  types/                          # TypeScript types
    database.types.ts             # Supabase generated types (from CLI)
  theme/                          # Design system tokens
    colors.ts                     # Pastel palette definitions
    typography.ts                 # Font families, sizes, weights
    spacing.ts                    # Spacing scale (4, 8, 12, 16, 24, 32, 48)
    shadows.ts                    # Subtle shadow definitions
    index.ts                      # Re-export all tokens
  components/                     # Shared UI components
    ui/                           # Design system primitives
      themed-text.tsx             # Text component consuming typography tokens
      themed-button.tsx           # Button with pastel styling variants
      themed-input.tsx            # TextInput with consistent styling
      sacred-geometry-bg.tsx      # Reusable sacred geometry background pattern
      loading-indicator.tsx       # Calming loading state
    layout/
      safe-area-wrapper.tsx       # SafeAreaView with consistent padding
      screen-container.tsx        # Standard screen wrapper with background
```

### Pattern 1: Auth-Gated Routing with Stack.Protected

**What:** Use Expo Router's `Stack.Protected` component with boolean `guard` props to declaratively show/hide route groups based on auth state.
**When to use:** Always. This is the SDK 53+ standard for auth-gated apps.

```typescript
// src/app/_layout.tsx
import { Stack, SplashScreen } from 'expo-router';
import { AuthProvider, useAuth } from '@/providers/auth-provider';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    // Load custom fonts here
  });

  return (
    <AuthProvider>
      <RootNavigator fontsLoaded={fontsLoaded} />
    </AuthProvider>
  );
}

function RootNavigator({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { session, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [isLoading, fontsLoaded]);

  if (isLoading || !fontsLoaded) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" />
      </Stack.Protected>
    </Stack>
  );
}
```

### Pattern 2: Supabase Auth Provider with onAuthStateChange

**What:** A React Context provider that wraps the Supabase auth listener and exposes session state to the entire app. The provider listens for `SIGNED_IN`, `SIGNED_OUT`, `TOKEN_REFRESHED`, and `PASSWORD_RECOVERY` events.
**When to use:** Always. This is the standard Supabase + React Native pattern.

```typescript
// src/providers/auth-provider.tsx
import { createContext, useContext, useEffect, useState, PropsWithChildren } from 'react';
import { AppState } from 'react-native';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  updatePassword: (password: string) => Promise<{ error: Error | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // Auto-refresh tokens when app comes to foreground
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        supabase.auth.startAutoRefresh();
      } else {
        supabase.auth.stopAutoRefresh();
      }
    });
    return () => subscription.remove();
  }, []);

  const value: AuthContextType = {
    session,
    user: session?.user ?? null,
    isLoading,
    signUp: async (email, password) => {
      const { error } = await supabase.auth.signUp({ email, password });
      return { error };
    },
    signIn: async (email, password) => {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return { error };
    },
    signOut: async () => {
      await supabase.auth.signOut();
    },
    resetPassword: async (email) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'sefiraspace://reset-password',
      });
      return { error };
    },
    updatePassword: async (password) => {
      const { error } = await supabase.auth.updateUser({ password });
      return { error };
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be inside AuthProvider');
  return context;
}
```

### Pattern 3: Supabase Client Singleton

**What:** A single Supabase client instance configured for React Native with AsyncStorage session persistence and auto-refresh disabled by default (managed by AppState listener).
**When to use:** Always. Never create multiple Supabase client instances.

```typescript
// src/lib/supabase.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database.types';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // CRITICAL for React Native
  },
});
```

### Pattern 4: Deep Link Handling for Email Verification and Password Reset

**What:** Configure a custom URL scheme, register it with Supabase, and handle incoming deep links to extract auth tokens for email verification and password reset flows.
**When to use:** Required for AUTH-02 (email verification) and AUTH-04 (password reset).

```typescript
// In app.json / app.config.ts
{
  "expo": {
    "scheme": "sefiraspace"
  }
}

// In Supabase Dashboard > Authentication > URL Configuration:
// Site URL: sefiraspace://
// Additional Redirect URLs: sefiraspace://**

// src/lib/deep-link-handler.ts
import * as Linking from 'expo-linking';
import * as QueryParams from 'expo-auth-session/build/QueryParams';
import { supabase } from './supabase';

export async function createSessionFromUrl(url: string) {
  const { params, errorCode } = QueryParams.getQueryParams(url);
  if (errorCode) throw new Error(errorCode);

  const { access_token, refresh_token } = params;
  if (!access_token) return null;

  const { data, error } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (error) throw error;
  return data.session;
}
```

### Pattern 5: Database Schema with RLS and Triggers

**What:** Create tables with RLS enabled from creation, foreign keys referencing `auth.users` with `ON DELETE CASCADE`, and a trigger to auto-create profiles on signup.
**When to use:** Phase 1 database setup. Every table in the schema follows this pattern.

```sql
-- Profiles table (auto-created via trigger)
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (id)
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- Auto-create profile on signup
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

-- Account deletion function (callable via RPC)
CREATE OR REPLACE FUNCTION public.delete_user_account()
RETURNS VOID
LANGUAGE sql
SECURITY DEFINER SET search_path = ''
AS $$
  DELETE FROM auth.users WHERE id = auth.uid();
$$;
```

### Pattern 6: Centralized Design Tokens

**What:** All visual values (colors, typography, spacing) defined in a single theme directory. Components consume tokens, never hardcode values.
**When to use:** Every component from Phase 1 onward. Established once, used everywhere.

```typescript
// src/theme/colors.ts
export const colors = {
  // Primary palette -- soft lavenders
  lavender: {
    50: '#F8F5FF',
    100: '#EDE5FF',
    200: '#D9C8FF',
    300: '#C4A8FF',
    400: '#A87EFF',
    500: '#8B5CF6',  // Primary accent
  },
  // Secondary -- gentle teals
  teal: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6',
  },
  // Accent -- warm golds
  gold: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
  },
  // Neutrals
  neutral: {
    50: '#FAFAF9',
    100: '#F5F5F4',
    200: '#E7E5E4',
    300: '#D6D3D1',
    400: '#A8A29E',
    500: '#78716C',
    600: '#57534E',
    700: '#44403C',
    800: '#292524',
    900: '#1C1917',
  },
  // Semantic
  background: '#FAFAF9',
  surface: '#FFFFFF',
  text: {
    primary: '#292524',
    secondary: '#57534E',
    muted: '#A8A29E',
    inverse: '#FAFAF9',
  },
  error: '#EF4444',
  success: '#10B981',
} as const;

// src/theme/typography.ts
import { Platform } from 'react-native';

export const typography = {
  families: {
    // Loaded via expo-font; fallback to system fonts
    heading: Platform.select({ ios: 'Georgia', android: 'serif' }),
    body: Platform.select({ ios: 'System', android: 'sans-serif' }),
  },
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;

// src/theme/spacing.ts
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
} as const;
```

### Anti-Patterns to Avoid

- **Hardcoding colors/fonts in components:** Every visual value must come from theme tokens. A single hardcoded `#8B5CF6` in a component means two sources of truth.
- **Creating multiple Supabase client instances:** Only one client in `lib/supabase.ts`. Every feature imports from there. Multiple clients = multiple auth listeners = race conditions.
- **Storing `service_role` key in client code:** Only the `anon` key goes in the React Native bundle. The `service_role` key exists only in Edge Functions or the security definer function context.
- **Creating tables without RLS:** Enable RLS in the same SQL statement that creates the table. Never "enable later."
- **Using `auth.uid()` without subquery wrapper in RLS:** Use `(select auth.uid())` to evaluate once per query, not per row. Performance degrades significantly without the wrapper on large tables.
- **Skipping `detectSessionInUrl: false`:** Without this, the Supabase client tries to parse URLs on startup in React Native, causing crashes or unexpected behavior.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Auth state management | Custom token storage, refresh logic, session persistence | Supabase `onAuthStateChange` + AsyncStorage adapter | Token refresh, multi-tab sync, PKCE flow are complex; Supabase handles all of it |
| Password reset flow | Custom email sending, token generation, expiry management | Supabase `resetPasswordForEmail()` + deep link handler | Email deliverability, token security, and expiry are solved problems |
| Account deletion cascade | Manual deletion of each table's rows in application code | `ON DELETE CASCADE` foreign keys + security definer function | Application-level cascades are fragile; DB-level cascades are atomic and reliable |
| Route protection | Custom middleware or HOC wrappers for auth checking | Expo Router `Stack.Protected` guard prop | Handles navigation history cleanup, redirect loops, and edge cases |
| Secure session storage | Custom encryption of session tokens | AsyncStorage (Supabase adapter) with HTTPS transport | Session tokens are already signed JWTs; transport security is sufficient for session storage |
| Auto-profile creation | Application code that creates a profile after signup succeeds | PostgreSQL trigger on `auth.users` INSERT | Trigger is atomic with user creation; app-level profile creation can fail silently |

## Common Pitfalls

### Pitfall 1: RLS Disabled on Tables (CRITICAL)

**What goes wrong:** Supabase tables default to RLS disabled. Without RLS, the publicly available `anon` key gives anyone full read/write access to all data.
**Why it happens:** RLS is opt-in. The SQL editor does not warn you. Dashboard table creation via UI enables RLS, but raw SQL does not.
**How to avoid:** Enable RLS in the same `CREATE TABLE` statement. Add `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` immediately. Verify in Supabase Dashboard > Table Editor that every table shows the lock icon.
**Warning signs:** Any table without the lock icon in Dashboard. Being able to query data without a valid JWT.

### Pitfall 2: Missing `detectSessionInUrl: false` in Supabase Client

**What goes wrong:** The Supabase client attempts to parse the current URL for auth tokens on initialization. In React Native, there is no browser URL, causing cryptic errors or silent auth failures.
**Why it happens:** The default Supabase client is designed for web. React Native requires explicit opt-out of URL detection.
**How to avoid:** Always set `detectSessionInUrl: false` in the Supabase client auth config.
**Warning signs:** `Error: URL is not valid` on app startup. Auth state not persisting despite correct session storage.

### Pitfall 3: Deep Link Configuration Missing for Email Flows

**What goes wrong:** Users click the verification email or password reset link, and it opens in the browser instead of the app. Or the app opens but does not extract the auth tokens from the URL.
**Why it happens:** Three things must be configured: (1) custom URL scheme in `app.json`, (2) redirect URLs in Supabase Dashboard, (3) deep link listener in the app code. Missing any one breaks the flow.
**How to avoid:** Configure all three simultaneously during Phase 1. Test the full flow: send email, click link, verify app opens and token is extracted.
**Warning signs:** Email links open Safari/Chrome instead of the app. "Auth session missing" errors after clicking email links.

### Pitfall 4: Profile Trigger Blocking Signups

**What goes wrong:** The `handle_new_user` trigger fails (e.g., column mismatch, missing permissions), which blocks the entire signup transaction. Users cannot create accounts.
**Why it happens:** The trigger runs inside the same transaction as the `auth.users` INSERT. If the trigger raises an exception, the entire signup rolls back.
**How to avoid:** Test the trigger independently with a manual INSERT. Keep the trigger simple -- only insert required columns. Use `BEGIN ... EXCEPTION WHEN OTHERS THEN ... END` if you want fault tolerance (though silent failures are also dangerous).
**Warning signs:** Signup returns an error but the error message is about the profiles table, not auth. Users exist in `auth.users` but not in `profiles`.

### Pitfall 5: Tab Navigation Flickers on Auth State Change

**What goes wrong:** When auth state changes (login/logout), the tab navigator briefly appears before redirecting to auth screens, or vice versa. Users see a flash of the wrong screen.
**Why it happens:** The `Stack.Protected` guard evaluates asynchronously. If the `isLoading` state is not handled correctly, the navigator renders with stale auth state.
**How to avoid:** Keep the splash screen visible until `isLoading` resolves to `false`. Return `null` from the root navigator while loading. Never render `<Stack>` until auth state is definitively known.
**Warning signs:** Brief flash of tab bar on logout. Brief flash of login screen on app restart with valid session.

### Pitfall 6: Expo Go Limitations

**What goes wrong:** Developers test in Expo Go and discover that `expo-secure-store`, deep linking, and custom native modules do not work correctly (or at all).
**Why it happens:** Expo Go is a pre-built client with a fixed set of native modules. It cannot include project-specific native configurations.
**How to avoid:** Use `expo-dev-client` for development builds from the start. Deep linking and SecureStore require a custom development build.
**Warning signs:** "Module not found" errors in Expo Go. Deep links not being received. SecureStore operations failing silently.

### Pitfall 7: Account Deletion Not Cascading

**What goes wrong:** User deletes their account, but orphaned rows remain in `profiles`, `journal_entries`, and other tables.
**Why it happens:** Foreign keys were created without `ON DELETE CASCADE`. The `auth.users` row is deleted but child rows persist.
**How to avoid:** Every table with a `user_id` column must have `REFERENCES auth.users(id) ON DELETE CASCADE` (or reference `profiles(id)` which itself cascades from `auth.users`). Test by deleting a test user and verifying all related rows are gone.
**Warning signs:** Orphaned rows in tables after account deletion. Foreign key constraint errors when trying to delete users.

## Code Examples

### Supabase Client Setup (Verified Pattern)

```typescript
// src/lib/supabase.ts
// Source: https://supabase.com/docs/guides/auth/quickstarts/react-native
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database.types';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
```

### Tab Layout with Pastel Styling

```typescript
// src/app/(tabs)/_layout.tsx
// Source: https://docs.expo.dev/router/advanced/tabs/
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '@/theme/colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.lavender[500],
        tabBarInactiveTintColor: colors.neutral[400],
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.neutral[200],
          borderTopWidth: 1,
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text.primary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="assess"
        options={{
          title: 'Discover',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'compass' : 'compass-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: 'Paths',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'leaf' : 'leaf-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
```

### Account Deletion from Client

```typescript
// Source: https://github.com/orgs/supabase/discussions/1066
async function deleteAccount() {
  // 1. Call the security definer function (cascades all data)
  const { error: deleteError } = await supabase.rpc('delete_user_account');
  if (deleteError) throw deleteError;

  // 2. Sign out to clear local session
  await supabase.auth.signOut();
  // Auth state listener will redirect to login screen
}
```

### Complete RLS Policy Set for Phase 1

```sql
-- Source: https://supabase.com/docs/guides/database/postgres/row-level-security

-- profiles: user owns their row
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING ((select auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING ((select auth.uid()) = id)
  WITH CHECK ((select auth.uid()) = id);

-- Note: INSERT is handled by the trigger (security definer), not by client RLS.
-- No INSERT policy needed on profiles for the client.

-- Future tables (established pattern for Phase 2+):
-- user_assessments, practice_history, journal_entries will all follow:
--   FOR ALL USING ((select auth.uid()) = user_id)
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Redirect-based auth (`useSegments` + `useRouter.replace`) | `Stack.Protected` with `guard` prop | SDK 53 (Expo Router v5) | Cleaner, declarative; handles navigation history automatically |
| `react-native-url-polyfill` import for Supabase | No longer needed in SDK 53+ | SDK 53 | One less dependency; React Native 0.79 includes URL polyfill |
| Manual `supabase.auth.refreshSession()` | `startAutoRefresh()` / `stopAutoRefresh()` with AppState | @supabase/supabase-js v2.39+ | Handles token refresh lifecycle correctly; prevents refresh during background |
| expo-av for any media | expo-video + expo-audio | SDK 52 (deprecated), SDK 54 (removed) | Must not install expo-av even for placeholder screens |
| Expo Go for development | expo-dev-client (development builds) | SDK 50+ recommendation | Required for deep linking, SecureStore, and other native features |

**Deprecated/outdated:**
- `react-native-url-polyfill`: No longer needed with SDK 53+ (React Native 0.79 has native URL support)
- `expo-av`: Deprecated SDK 52, removed SDK 54. Do not use.
- `AppLoading`: Deprecated since SDK 49. Use `expo-splash-screen` with `preventAutoHideAsync()`.

## Open Questions

1. **Custom font selection for spiritual-but-readable typography**
   - What we know: `expo-font` supports Google Fonts via `@expo-google-fonts/*` packages. Typography should be clean and readable per UX-03.
   - What's unclear: Which specific font pairing best conveys "spiritual but not ornate." Good candidates: Inter (body) + Cormorant Garamond (headings), or system fonts with careful weight selection.
   - Recommendation: Start with system fonts (San Francisco on iOS, Roboto on Android) for body text. Add a serif Google Font for headings only if the visual design calls for it. This avoids font loading complexity in Phase 1 while still achieving clean typography.

2. **Sacred geometry motif implementation (UX-02)**
   - What we know: Sacred geometry should be subtle background/design motifs, not interactive elements (that's Phase 5's Tree of Life).
   - What's unclear: Whether to use static SVG assets, `expo-linear-gradient` patterns, or a combination. Performance impact of SVG backgrounds on every screen.
   - Recommendation: Use `expo-linear-gradient` for screen backgrounds (simple, performant). Create one or two static SVG geometric patterns (e.g., Seed of Life, Flower of Life) as `react-native-svg` components that can be layered at low opacity. Test performance on Android before using on every screen.

3. **Email deliverability for verification and password reset**
   - What we know: Supabase's default email service is rate-limited (3-4 per hour in development). Production apps need custom SMTP.
   - What's unclear: Whether the default SMTP is sufficient for development/testing.
   - Recommendation: Use the default Supabase email for development. Disable email confirmation during early development to speed iteration. Configure custom SMTP (e.g., Resend, Postmark) before beta testing. This is a configuration change, not a code change.

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | Jest (ships with Expo SDK 53) + React Native Testing Library |
| Config file | None -- Wave 0 will create `jest.config.js` and `jest.setup.js` |
| Quick run command | `npx jest --testPathPattern=src/ --passWithNoTests` |
| Full suite command | `npx jest` |

### Phase Requirements to Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| AUTH-01 | signUp calls Supabase with email/password | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signUp"` | No -- Wave 0 |
| AUTH-03 | signIn calls Supabase with email/password | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signIn"` | No -- Wave 0 |
| AUTH-05 | Session restored from AsyncStorage on mount | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "session persistence"` | No -- Wave 0 |
| AUTH-06 | signOut clears session | unit | `npx jest src/providers/__tests__/auth-provider.test.ts -t "signOut"` | No -- Wave 0 |
| SEC-01 | RLS policies enforce user isolation | integration | `npx jest src/lib/__tests__/rls.test.ts` (requires Supabase local) | No -- Wave 0 |
| SEC-04 | CASCADE delete removes all user data | integration | `npx jest src/lib/__tests__/rls.test.ts -t "cascade delete"` | No -- Wave 0 |
| AUTH-02 | Email verification deep link received | manual-only | Manual: send signup, click email link, verify app navigates | N/A |
| AUTH-04 | Password reset deep link received | manual-only | Manual: request reset, click email link, verify new password works | N/A |
| UX-01 | Pastel palette applied consistently | smoke | `npx jest src/theme/__tests__/colors.test.ts` (snapshot) | No -- Wave 0 |
| NAV-03 | Tab navigation renders all tabs | smoke | `npx jest src/app/__tests__/tabs-layout.test.tsx` | No -- Wave 0 |
| SETT-04 | Account deletion calls RPC and signs out | unit | `npx jest src/features/__tests__/delete-account.test.ts` | No -- Wave 0 |

### Sampling Rate

- **Per task commit:** `npx jest --testPathPattern=src/ --passWithNoTests --bail`
- **Per wave merge:** `npx jest`
- **Phase gate:** Full suite green before `/gsd:verify-work`

### Wave 0 Gaps

- [ ] `jest.config.js` -- Jest configuration for Expo SDK 53 project
- [ ] `jest.setup.js` -- Mock setup for AsyncStorage, expo-secure-store, Supabase client
- [ ] `src/providers/__tests__/auth-provider.test.ts` -- Auth provider unit tests
- [ ] `src/lib/__tests__/supabase.test.ts` -- Supabase client configuration tests
- [ ] `src/theme/__tests__/colors.test.ts` -- Theme token snapshot tests
- [ ] Framework install: `npx expo install jest-expo @testing-library/react-native @testing-library/jest-native` -- testing dependencies

## Sources

### Primary (HIGH confidence)
- [Expo Router Authentication](https://docs.expo.dev/router/advanced/authentication/) -- Stack.Protected pattern
- [Expo Router Protected Routes](https://docs.expo.dev/router/advanced/protected/) -- Guard prop API
- [Expo Router Tabs](https://docs.expo.dev/router/advanced/tabs/) -- Tab layout configuration
- [Supabase React Native Auth Quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native) -- Email/password auth setup
- [Supabase Expo Tutorial](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native) -- Full integration guide
- [Supabase Using Supabase (Expo Guide)](https://docs.expo.dev/guides/using-supabase/) -- Official Expo guide
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) -- RLS policies
- [Supabase Managing User Data](https://supabase.com/docs/guides/auth/managing-user-data) -- Profile triggers
- [Supabase Native Mobile Deep Linking](https://supabase.com/docs/guides/auth/native-mobile-deep-linking) -- Deep link setup
- [Supabase Password Reset](https://supabase.com/docs/guides/auth/passwords) -- resetPasswordForEmail flow
- [create-expo-app Documentation](https://docs.expo.dev/more/create-expo/) -- Project creation
- [Expo SDK 53 Changelog](https://expo.dev/changelog/sdk-53) -- SDK 53 features

### Secondary (MEDIUM confidence)
- [Expo Router + Supabase Auth Flow (Aaron Saunders)](https://dev.to/aaronksaunders/expo-router-supabase-authentication-flow-and-tab-navigation-54co) -- Community integration guide
- [Stack.Protected Auth Pattern (Aaron Saunders)](https://dev.to/aaronksaunders/simplifying-auth-and-role-based-routing-with-stackprotected-in-expo-router-592m) -- Stack.Protected community guide
- [Supabase RLS Complete Guide 2026](https://vibeappscanner.com/supabase-row-level-security) -- RLS best practices compilation
- [Supabase Account Deletion Discussion](https://github.com/orgs/supabase/discussions/1066) -- Community patterns for self-serve account deletion
- [Supabase CASCADE ON DELETE Guide](https://www.closefuture.io/blogs/supabase-on-delete-cascade) -- Cascade delete patterns
- [Supabase RLS Best Practices (Makerkit)](https://makerkit.dev/blog/tutorials/supabase-rls-best-practices) -- Production RLS patterns

### Tertiary (LOW confidence)
- [Simplifying Auth Flows Blog Post](https://expo.dev/blog/simplifying-auth-flows-with-protected-routes) -- Blog post (may reference newer API than SDK 53)
- [Protected Routes Bug #37305](https://github.com/expo/expo/issues/37305) -- Known issue with protected routes in v5.0.7; needs monitoring

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- all libraries are from official Expo/Supabase documentation with verified versions
- Architecture: HIGH -- patterns from official docs (Stack.Protected, onAuthStateChange, RLS policies)
- Pitfalls: HIGH -- multiple sources confirm each pitfall (RLS CVE documented, deep link issues widely reported)
- Design system: MEDIUM -- color values and font choices are subjective; pattern itself is well-established
- Validation: MEDIUM -- test infrastructure does not exist yet; Wave 0 setup is estimated

**Research date:** 2026-03-11
**Valid until:** 2026-04-11 (stable; SDK 53 is mature, Supabase auth API is stable)
