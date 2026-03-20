# Architecture Research

**Domain:** Mobile wellness/meditation app with streaming media, journaling, assessments, and user profiles
**Researched:** 2026-03-11
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
+-------------------------------------------------------------------+
|                     PRESENTATION LAYER                             |
|  +----------+  +----------+  +----------+  +----------+           |
|  | Onboard  |  | Assess-  |  | Practice |  | Journey  |           |
|  | Flow     |  | ment     |  | Space    |  | Map      |           |
|  +----+-----+  +----+-----+  +----+-----+  +----+-----+           |
|       |              |              |              |                |
+-------+--------------+--------------+--------------+---------------+
|                     NAVIGATION (Expo Router)                       |
|  app/                                                              |
|    (auth)/         (onboarding)/    (tabs)/                        |
|      login           welcome          home                         |
|      register        intro            assess                       |
|                                       practice/[pathId]            |
|                                       journal                      |
|                                       profile                      |
+--------------------------------------------------------------------+
|                     STATE & DATA LAYER                             |
|  +-------------+  +---------------+  +------------------+          |
|  | Zustand     |  | TanStack      |  | Auth Context     |          |
|  | (UI state)  |  | Query         |  | (session mgmt)   |          |
|  |             |  | (server data) |  |                  |          |
|  +------+------+  +-------+-------+  +--------+---------+         |
|         |                 |                    |                    |
+--------------------------------------------------------------------+
|                     SERVICE LAYER                                  |
|  +-------------+  +---------------+  +------------------+          |
|  | Supabase    |  | Media         |  | Encryption       |          |
|  | Client      |  | Service       |  | Service          |          |
|  | (singleton) |  | (Mux URLs)    |  | (journal crypto) |          |
|  +------+------+  +-------+-------+  +--------+---------+         |
|         |                 |                    |                    |
+--------------------------------------------------------------------+
|                     EXTERNAL SERVICES                              |
|  +-------------+  +---------------+  +------------------+          |
|  | Supabase    |  | Mux           |  | Supabase         |          |
|  | (Auth, DB,  |  | (Video/Audio  |  | Storage          |          |
|  |  RLS)       |  |  streaming)   |  | (static assets)  |          |
|  +-------------+  +---------------+  +------------------+          |
+--------------------------------------------------------------------+
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Expo Router | File-based navigation, deep linking, route guards | `app/` directory with layout files, route groups `(auth)`, `(tabs)` |
| Auth Context | Session lifecycle, token refresh, login/logout state | React Context wrapping `supabase.auth.onAuthStateChange()` |
| Zustand Stores | UI state: current assessment step, player state, active path | Separate stores per concern (assessment, player, preferences) |
| TanStack Query | Server data caching: paths, content metadata, journal entries, user profile | Custom hooks wrapping Supabase queries with `throwOnError()` |
| Supabase Client | Singleton API client for all backend communication | `lib/supabase.ts` with encrypted session storage |
| Media Service | Resolve and deliver video/audio playback URLs | Wrapper around Mux playback URLs or signed Supabase Storage URLs |
| Encryption Service | Client-side encrypt/decrypt journal entry content | AES-256 encryption via `crypto-js` before Supabase write/after read |
| Assessment Engine | Branching logic quiz, state transitions, path resolution | Finite state machine or declarative decision tree config |
| Practice Player | Video and audio playback with controls | `expo-video` for yoga videos, `expo-audio` for meditation audio |
| Tree of Life Map | Interactive sacred geometry visualization of progress | `react-native-svg` + `react-native-reanimated` for animated SVG |

## Recommended Project Structure

```
src/
  app/                          # Expo Router file-based routes
    _layout.tsx                 # Root layout: providers, splash screen, fonts
    +not-found.tsx              # 404 handler
    (auth)/                     # Unauthenticated route group
      _layout.tsx               # Auth layout (no tabs)
      login.tsx                 # Login screen
      register.tsx              # Registration screen
      forgot-password.tsx       # Password reset
    (onboarding)/               # First-time user flow
      _layout.tsx               # Onboarding layout (stepper)
      welcome.tsx               # Welcome / intro
      sefirot-intro.tsx         # Optional sefirot explanation
    (tabs)/                     # Main authenticated app
      _layout.tsx               # Tab navigator layout
      index.tsx                 # Home screen
      assess.tsx                # Assessment entry point
      journal.tsx               # Journal list
      journey.tsx               # Tree of Life map
      profile.tsx               # User profile & settings
    practice/                   # Practice screens (not in tabs)
      _layout.tsx               # Practice layout (fullscreen player)
      [path-id].tsx             # Dynamic route per sefirotic path
  features/                     # Feature modules (self-contained)
    assessment/
      components/               # Assessment-specific UI
        question-card.tsx
        answer-option.tsx
        result-reveal.tsx
      assessment-engine.ts      # Decision tree logic & state machine
      assessment-config.ts      # Questions, answers, branching rules
      use-assessment-store.ts   # Zustand store for assessment state
    practice/
      components/
        video-player.tsx        # Yoga video player (expo-video)
        audio-player.tsx        # Meditation audio player (expo-audio)
        journal-prompt.tsx      # Journaling prompt display
        practice-tabs.tsx       # Yoga / Meditation / Journal tab switcher
      use-practice-store.ts     # Zustand store for player state
    journal/
      components/
        journal-entry-card.tsx
        journal-editor.tsx
      api.ts                    # TanStack Query hooks for journal CRUD
      use-journal-store.ts      # Local UI state
    journey-map/
      components/
        tree-of-life.tsx        # Main SVG visualization
        path-node.tsx           # Individual sefira node
        path-connection.tsx     # Connection between sefirot
      journey-animations.ts     # Reanimated animation configs
    profile/
      components/
        practice-history.tsx
        settings-panel.tsx
      api.ts                    # TanStack Query hooks for profile
  components/                   # Shared UI components
    ui/                         # Design system primitives
      button.tsx
      card.tsx
      text.tsx
      loading-spinner.tsx
    layout/                     # Shared layout components
      safe-area-wrapper.tsx
      header.tsx
  lib/                          # Core infrastructure
    supabase.ts                 # Singleton Supabase client
    encryption.ts               # AES-256 encrypt/decrypt for journal
    media.ts                    # Media URL resolution (Mux/Storage)
    constants.ts                # App-wide constants
  providers/                    # Context providers
    auth-provider.tsx           # Supabase Auth state management
    query-provider.tsx          # TanStack Query client provider
  hooks/                        # Shared custom hooks
    use-auth.ts                 # Auth state access hook
    use-current-user.ts         # User profile hook
    use-online-status.ts        # Network connectivity
  types/                        # Shared TypeScript types
    database.types.ts           # Supabase generated types
    assessment.types.ts         # Assessment domain types
    practice.types.ts           # Practice/path domain types
    journal.types.ts            # Journal domain types
  theme/                        # Design tokens
    colors.ts                   # Pastel palette (lavenders, teals, golds)
    typography.ts               # Font definitions
    spacing.ts                  # Spacing scale
```

### Structure Rationale

- **`app/`:** Expo Router file-based routing. Route groups `(auth)`, `(onboarding)`, `(tabs)` separate navigation contexts without polluting URLs. Practice screens live outside tabs because they are fullscreen immersive experiences.
- **`features/`:** Feature-based architecture over layer-based. Each feature owns its components, state, and API hooks. This keeps related code co-located and prevents cross-feature coupling. The assessment engine, practice player, journal system, and journey map are all independent features.
- **`lib/`:** Infrastructure singletons and utilities. The Supabase client, encryption service, and media URL resolver live here because they are used across multiple features.
- **`providers/`:** React Context providers that wrap the app. Auth and TanStack Query require providers at the root. Zustand does NOT need a provider (a key advantage).
- **`types/`:** Centralized TypeScript types. Supabase types are auto-generated from the database schema. Domain types are manually defined and shared across features.
- **`theme/`:** Design tokens for the calming, pastel aesthetic. Centralized so the entire app draws from one palette.

## Architectural Patterns

### Pattern 1: Auth-Gated Route Groups

**What:** Expo Router route groups with layout-level auth checks. The root layout listens to auth state and redirects to `(auth)` or `(tabs)` accordingly.
**When to use:** Always. This is the standard pattern for authenticated Expo Router apps.
**Trade-offs:** Simple and declarative. The root `_layout.tsx` becomes the single source of truth for route protection. Slightly more complex if you need per-route permission levels (not needed for Sefiraspace MVP).

**Example:**
```typescript
// app/_layout.tsx
import { Slot, useRouter, useSegments } from 'expo-router';
import { useAuth } from '@/providers/auth-provider';
import { useEffect } from 'react';

export default function RootLayout() {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (session && inAuthGroup) {
      router.replace('/(tabs)');
    }
  }, [session, isLoading, segments]);

  if (isLoading) return <SplashScreen />;
  return <Slot />;
}
```

### Pattern 2: Separated Server State vs. Client State

**What:** Use TanStack Query exclusively for data that comes from Supabase (paths, journal entries, user profile, practice history). Use Zustand exclusively for ephemeral UI state (current assessment step, player playback position, selected tab).
**When to use:** Always. This is the dominant pattern in React Native 2025-2026.
**Trade-offs:** Requires discipline to not cache server responses in Zustand. Slightly more setup than a single store. Massive benefits: automatic cache invalidation, optimistic updates, background refetching, and proper loading/error states for server data.

**Example:**
```typescript
// features/journal/api.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { encryptEntry, decryptEntry } from '@/lib/encryption';

export function useJournalEntries(userId: string) {
  return useQuery({
    queryKey: ['journal-entries', userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .throwOnError();
      // Decrypt entries client-side
      return data.map(entry => ({
        ...entry,
        content: decryptEntry(entry.encrypted_content, userId),
      }));
    },
    staleTime: 5000, // Prevents double-query issue in React Native
  });
}

// features/assessment/use-assessment-store.ts
import { create } from 'zustand';

interface AssessmentState {
  currentStep: number;
  answers: Record<string, string>;
  advance: (questionId: string, answer: string) => void;
  reset: () => void;
}

export const useAssessmentStore = create<AssessmentState>((set) => ({
  currentStep: 0,
  answers: {},
  advance: (questionId, answer) =>
    set((state) => ({
      currentStep: state.currentStep + 1,
      answers: { ...state.answers, [questionId]: answer },
    })),
  reset: () => set({ currentStep: 0, answers: {} }),
}));
```

### Pattern 3: Declarative Assessment Engine (Finite State Machine)

**What:** Define the assessment as a configuration object (a state machine), not imperative if/else logic. Each question is a state. Each answer triggers a transition to the next state. The final state resolves to a sefirotic path.
**When to use:** For the branching assessment quiz. This pattern makes branching logic testable, visible, and maintainable.
**Trade-offs:** Slightly more upfront design work. Dramatically easier to extend (adding paths 4-32 later means adding config, not rewriting logic).

**Example:**
```typescript
// features/assessment/assessment-config.ts
type AssessmentNode = {
  question: string;
  options: {
    label: string;
    next: string; // Key of next node, or "result:path-id"
  }[];
};

export const assessmentTree: Record<string, AssessmentNode> = {
  start: {
    question: "What feels most present for you right now?",
    options: [
      { label: "I'm seeking balance between giving and holding back",
        next: "balance-explore" },
      { label: "I'm drawn to wisdom and open-hearted connection",
        next: "wisdom-explore" },
      { label: "I want deeper understanding and inner strength",
        next: "strength-explore" },
    ],
  },
  "balance-explore": {
    question: "When you think about boundaries...",
    options: [
      { label: "I struggle to set them",
        next: "result:chesed-gevurah" },
      { label: "I set them but feel guilty",
        next: "result:chesed-gevurah" },
    ],
  },
  // ... more nodes
};

// Engine function
export function resolveNextStep(
  currentNode: string,
  answerIndex: number
): { type: 'question'; nodeId: string } | { type: 'result'; pathId: string } {
  const node = assessmentTree[currentNode];
  const nextKey = node.options[answerIndex].next;

  if (nextKey.startsWith('result:')) {
    return { type: 'result', pathId: nextKey.replace('result:', '') };
  }
  return { type: 'question', nodeId: nextKey };
}
```

### Pattern 4: Client-Side Journal Encryption

**What:** Encrypt journal entry content on the client before sending to Supabase. Decrypt on the client after fetching. The server never sees plaintext. Use AES-256 with a key derived from the user's ID and stored in Expo SecureStore.
**When to use:** For all journal entry content. This is non-negotiable per the project's privacy philosophy.
**Trade-offs:** Server-side search of journal content becomes impossible (encrypted data is not searchable). Full-text search would require client-side indexing or a separate encrypted search index. For MVP with simple chronological listing, this is fine.

**Example:**
```typescript
// lib/encryption.ts
import CryptoJS from 'crypto-js';
import * as SecureStore from 'expo-secure-store';

const KEY_PREFIX = 'sefira_journal_key_';

async function getOrCreateKey(userId: string): Promise<string> {
  const stored = await SecureStore.getItemAsync(KEY_PREFIX + userId);
  if (stored) return stored;

  const newKey = CryptoJS.lib.WordArray.random(32).toString();
  await SecureStore.setItemAsync(KEY_PREFIX + userId, newKey);
  return newKey;
}

export async function encryptEntry(plaintext: string, userId: string): Promise<string> {
  const key = await getOrCreateKey(userId);
  return CryptoJS.AES.encrypt(plaintext, key).toString();
}

export async function decryptEntry(ciphertext: string, userId: string): Promise<string> {
  const key = await getOrCreateKey(userId);
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}
```

## Data Flow

### Request Flow

```
[User Action]
    |
[Screen Component] --> [TanStack Query Hook] --> [Supabase Client] --> [Supabase DB]
    |                       |                        |                     |
[UI Update]  <--  [Cache Update]  <--  [Response]  <--  [RLS-filtered rows]
```

### State Management

```
SERVER STATE (TanStack Query):
  Supabase DB --> TanStack Query Cache --> Components (via hooks)
       ^                                       |
       |                                       v
       +--- Mutations (create/update) <--- User Actions

CLIENT STATE (Zustand):
  Components --> Actions --> Zustand Store --> Components (via selectors)
  (No server round-trip. Ephemeral. Resets on app close.)

AUTH STATE (React Context):
  Supabase Auth --> onAuthStateChange --> AuthProvider --> Components
  (Session persisted to SecureStore. Survives app restarts.)
```

### Key Data Flows

1. **Assessment Flow:**
   User opens assessment --> AssessmentEngine reads config --> Zustand tracks current step and answers --> User answers questions (state machine transitions) --> Final state resolves to path ID --> TanStack Query mutation saves result to `user_assessments` table --> Navigate to practice screen for that path

2. **Practice Flow:**
   User navigates to practice/[path-id] --> TanStack Query fetches path metadata from Supabase (title, description, content references) --> Media Service resolves video URL (Mux playback URL) and audio URL --> `expo-video` renders yoga video, `expo-audio` plays meditation --> Zustand tracks playback state (playing, paused, progress) --> On completion, TanStack Query mutation records practice in `practice_history` table

3. **Journal Flow:**
   User writes journal entry --> EncryptionService encrypts content client-side --> TanStack Query mutation inserts encrypted content into `journal_entries` table (RLS ensures user can only write their own) --> On read, TanStack Query fetches encrypted entries --> EncryptionService decrypts client-side --> Display in UI

4. **Journey Map Flow:**
   Tree of Life component mounts --> TanStack Query fetches `practice_history` for current user --> Maps completed paths to SVG node states --> `react-native-reanimated` animates fill/glow on explored path nodes --> User taps a node to navigate to that path's practice or browse description

5. **Auth Flow:**
   App loads --> AuthProvider checks `supabase.auth.getSession()` from SecureStore --> If session exists: redirect to `(tabs)` --> If no session: redirect to `(auth)/login` --> `onAuthStateChange` listener keeps state synced for token refresh, sign-out events

## Database Schema (Supabase)

```
+------------------+     +---------------------+     +------------------+
| profiles         |     | sefirotic_paths     |     | path_content     |
|------------------|     |---------------------|     |------------------|
| id (FK auth.uid) |     | id                  |     | id               |
| display_name     |     | name                |     | path_id (FK)     |
| onboarding_done  |     | sefirah_a           |     | type (video/     |
| created_at       |     | sefirah_b           |     |   audio/journal) |
| updated_at       |     | core_dynamic        |     | title            |
+--------+---------+     | description         |     | mux_playback_id  |
         |               | display_order       |     | journal_prompt   |
         |               +----------+----------+     | duration_seconds |
         |                          |                 +--------+---------+
         |                          |                          |
+--------v---------+     +----------v----------+              |
| user_assessments |     | practice_history    |<-------------+
|------------------|     |---------------------|
| id               |     | id                  |
| user_id (FK)     |     | user_id (FK)        |
| path_id (FK)     |     | path_id (FK)        |
| answers (jsonb)  |     | content_id (FK)     |
| created_at       |     | practice_type       |
+------------------+     | completed           |
                         | duration_seconds    |
+------------------+     | created_at          |
| journal_entries  |     +---------------------+
|------------------|
| id               |
| user_id (FK)     |
| path_id (FK)     |
| encrypted_content|
| created_at       |
| updated_at       |
+------------------+
```

### Row Level Security Policies

Every table uses RLS. Key policies:

| Table | Policy | Rule |
|-------|--------|------|
| `profiles` | Users read/update own profile | `auth.uid() = id` |
| `sefirotic_paths` | All authenticated users can read | `auth.role() = 'authenticated'` |
| `path_content` | All authenticated users can read | `auth.role() = 'authenticated'` |
| `journal_entries` | Users CRUD only their own entries | `auth.uid() = user_id` |
| `user_assessments` | Users read/insert their own | `auth.uid() = user_id` |
| `practice_history` | Users read/insert their own | `auth.uid() = user_id` |

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-1k users | Current architecture is fine. Supabase free/pro tier handles this. Mux basic tier. All content in a single Mux account. Static assessment config in code. |
| 1k-10k users | Add Supabase connection pooling (Supavisor). Enable Mux cold storage for older content. Consider CDN for static app assets. Add basic analytics (Mux Data comes free). |
| 10k-100k users | Evaluate Supabase enterprise or self-hosted Supabase. Pre-generate signed URLs with edge function caching. Add background sync for journal entries. Consider server-side pagination for practice history. |

### Scaling Priorities

1. **First bottleneck: Media delivery costs.** Video streaming is the most expensive component. Mitigation: Use Mux basic quality (meditation content is visually simple), cap at 720p, use `mux-audio` for audio-only meditation tracks (cheaper than video). Consider Supabase Storage with signed URLs as a free-tier alternative for the MVP (fewer features, but zero cost for small usage).
2. **Second bottleneck: Database connections.** As concurrent users grow, Supabase connection pooling becomes necessary. Supavisor (included in Supabase) handles this. Use TanStack Query `staleTime` aggressively to reduce query frequency.

## Anti-Patterns

### Anti-Pattern 1: Storing Server Data in Zustand

**What people do:** Fetch paths or journal entries from Supabase and put them in a Zustand store.
**Why it's wrong:** You lose TanStack Query's cache invalidation, background refetching, loading/error states, and optimistic updates. You end up reimplementing stale data detection manually.
**Do this instead:** Use TanStack Query for ALL server data. Zustand is only for ephemeral UI state (current assessment step, player controls, modal visibility).

### Anti-Pattern 2: Encrypting at the Database Level Only

**What people do:** Use pgcrypto or pgsodium to encrypt journal entries server-side, thinking this provides privacy.
**Why it's wrong:** The encryption key must live on the server (in Vault or environment). Supabase admins, database dumps, or compromised server-side keys could expose plaintext. The project's privacy philosophy demands the server NEVER sees plaintext.
**Do this instead:** Encrypt on the client before sending to Supabase. Store the encryption key in Expo SecureStore on the device. The server only ever receives and stores ciphertext.

### Anti-Pattern 3: Using expo-av for New Projects

**What people do:** Follow older tutorials that use `expo-av` for video and audio playback.
**Why it's wrong:** `expo-av` is deprecated as of SDK 52 and will be removed in SDK 54. Building on it means a forced migration later.
**Do this instead:** Use `expo-video` (stable) for video playback and `expo-audio` (beta, but actively developed) for audio playback. These are the official replacements and the only path forward.

### Anti-Pattern 4: Hardcoding Assessment Logic in Components

**What people do:** Put if/else branching logic directly in the assessment screen component, mixing UI and business logic.
**Why it's wrong:** When you expand from 3 paths to 32 (a stated roadmap goal), this becomes unmaintainable spaghetti. Testing branching logic requires rendering UI components.
**Do this instead:** Define the assessment as a data-driven configuration (state machine / decision tree). The UI component reads the current state and renders the appropriate question. The engine handles transitions. Pure functions that are trivially unit-testable.

### Anti-Pattern 5: Putting All Screens in the Tab Navigator

**What people do:** Include practice/player screens inside the tab navigation layout.
**Why it's wrong:** Practice screens are immersive, fullscreen experiences. Tab bars and headers break the meditative flow. Navigation state becomes complex with nested players.
**Do this instead:** Practice screens live outside `(tabs)` in their own route group or at the root level. They use a minimal layout (back button only, or swipe-to-dismiss). The tab navigator handles browsing; practice screens handle immersion.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| **Supabase Auth** | `@supabase/supabase-js` client with SecureStore adapter for session persistence | Use `onAuthStateChange` listener in AuthProvider. Set `detectSessionInUrl: false` for React Native. |
| **Supabase Database** | Direct client queries via TanStack Query hooks with RLS enforcement | Always use `throwOnError()` for proper TanStack Query error handling. Generate TypeScript types from schema. |
| **Supabase Storage** | Signed URLs for any static assets (placeholder images, icons) | Be aware of iOS audio playback issues with Supabase Storage -- test on real devices early. |
| **Mux Video** | Upload videos via Mux dashboard/API, use `playback_id` in `path_content` table, construct HLS URL client-side | Use basic quality tier for meditation content. Store `playback_id` in database, not full URLs. URLs are constructed at runtime: `https://stream.mux.com/{playback_id}.m3u8` |
| **Mux Audio** | Same as video but use `mux-audio` playback or audio-only assets | Mux handles both video and audio. No need for a separate audio hosting provider. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Auth <--> All Features | React Context (AuthProvider) | Every feature accesses auth state via `useAuth()` hook. No direct Supabase auth calls from features. |
| Assessment --> Practice | Expo Router navigation with path ID parameter | Assessment resolves a path, then navigates to `practice/[path-id]`. No direct coupling between features. |
| Practice --> Journey Map | TanStack Query cache invalidation | Completing a practice invalidates `practice_history` query. Journey map re-renders with new data. No direct communication. |
| Journal <--> Encryption | Direct function calls via `lib/encryption.ts` | Encryption is a utility, not a feature. Journal feature imports and calls encrypt/decrypt functions directly. |
| All Features --> Supabase | Via singleton client in `lib/supabase.ts` | Never instantiate multiple Supabase clients. All features use the same singleton. |

## Build Order (Dependencies Between Components)

The following build order respects technical dependencies. Each phase builds on what came before.

### Phase 1: Foundation (Must be first)
- Supabase project setup (database schema, RLS policies)
- Supabase client singleton (`lib/supabase.ts`)
- Auth provider and auth screens (login, register)
- Root layout with auth-gated routing
- TanStack Query provider setup
- Basic theme tokens and shared UI components

**Rationale:** Everything else depends on auth and the data layer. You cannot build features without a working backend and authenticated user context.

### Phase 2: Content & Assessment
- Sefirotic paths table seeded with 3 paths
- Path content table with placeholder references
- Assessment engine (state machine config + resolver)
- Assessment screens (question card, answer options, result reveal)
- Browse mode (direct path listing without assessment)

**Rationale:** The assessment is the app's core value proposition -- it directs users to their path. Content metadata must exist before practice screens can reference it.

### Phase 3: Practice Experience
- Media service (`lib/media.ts` for Mux URL construction)
- Video player component (`expo-video`)
- Audio player component (`expo-audio`)
- Practice screen layout with yoga/meditation/journal tabs
- Journal prompt display (read-only prompt per path)
- Practice history recording (mutations on completion)

**Rationale:** Depends on content metadata from Phase 2. This is the core experience loop: assess --> practice.

### Phase 4: Journaling
- Encryption service (`lib/encryption.ts`)
- Journal editor component
- Journal entry CRUD (TanStack Query mutations with encryption)
- Journal list view (decrypted entries per user)

**Rationale:** Journaling requires the encryption service and auth context. It is part of the practice flow but can be built and tested independently.

### Phase 5: Journey Map & Polish
- Tree of Life SVG visualization (`react-native-svg`)
- Animated path fills based on practice history (`react-native-reanimated`)
- Interactive node tapping (navigate to path)
- Onboarding flow screens
- Profile screen with practice history
- Cross-platform testing (iOS, Android, web)

**Rationale:** The journey map depends on practice history data from Phase 3. Onboarding and profile are polish features that round out the experience.

## Media Hosting Decision

**Recommendation: Start with Supabase Storage for MVP, migrate to Mux when real content is ready.**

For the MVP with placeholder content, Supabase Storage with signed URLs is sufficient and free. Upload placeholder MP4/MP3 files directly. When real yoga recordings (20-45 min videos) arrive, migrate to Mux for adaptive bitrate streaming, better performance on variable networks, and playback analytics.

This avoids paying for Mux during development while preserving the architecture for migration. The `lib/media.ts` service abstracts the URL source, so swapping from Supabase Storage signed URLs to Mux playback URLs requires changing one file, not every component.

| Phase | Media Source | Cost |
|-------|-------------|------|
| Development/MVP | Supabase Storage (signed URLs) | Free tier |
| Production (real content) | Mux (basic quality, 720p cap) | ~$20/mo minimum |
| Scale (10k+ users) | Mux (plus quality, analytics) | Usage-based |

## Tree of Life Visualization Approach

**Recommendation: `react-native-svg` + `react-native-reanimated`**

The Tree of Life is a well-defined geometric diagram (10 nodes, 22 connections). This is not a complex canvas rendering problem -- it is a structured SVG with animated fills. `react-native-svg` handles the geometry. `react-native-reanimated` handles smooth color transitions as paths are explored.

Avoid React Native Skia for this. Skia is powerful but overkill for a static geometry with animated fills. SVG + Reanimated is simpler, more accessible for maintenance, and works on web (Skia's web support is less mature).

The SVG should be defined declaratively in a component, not imported as a static SVG file. This allows individual nodes and connections to be interactive (tappable, animatable) based on the user's practice history data.

## Sources

- [Expo app folder structure best practices](https://expo.dev/blog/expo-app-folder-structure-best-practices) -- Official Expo blog on project organization
- [Expo Router core concepts](https://docs.expo.dev/router/basics/core-concepts/) -- File-based routing documentation
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) -- RLS documentation
- [Supabase + Expo React Native quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native) -- Official integration guide
- [expo-video documentation](https://docs.expo.dev/versions/latest/sdk/video/) -- Stable video playback replacement
- [expo-audio documentation](https://docs.expo.dev/versions/latest/sdk/audio/) -- Audio playback replacement
- [Mux Video pricing](https://www.mux.com/pricing) -- Per-minute pricing model
- [Mux estimating costs](https://www.mux.com/docs/pricing/estimating-video-costs) -- Cost estimation for small apps
- [TanStack Query + Supabase patterns](https://makerkit.dev/blog/saas/supabase-react-query) -- Integration patterns
- [Expo Router + Supabase + TanStack example](https://github.com/aaronksaunders/expo-router-supabase-tanstack) -- Reference implementation
- [Zustand React Native implementation guide](https://reactnativeexample.com/zustand-react-native-implementation-guide-2025/) -- State management patterns
- [Supabase data encryption](https://medium.com/@yogeshmulecraft/sensitive-data-encryption-with-supabase-77737d0871e8) -- Encryption approaches
- [react-native-svg](https://github.com/software-mansion/react-native-svg) -- SVG rendering for React Native
- [React Native SVG animation guide](https://www.svgai.org/blog/guides/react-native-svg-animation) -- Animated SVG patterns
- [react-decision-tree-flow](https://github.com/rjerue/react-decision-tree-flow) -- Declarative decision tree for React/React Native

---
*Architecture research for: Sefiraspace -- mobile wellness/meditation app*
*Researched: 2026-03-11*
