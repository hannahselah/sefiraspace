# Stack Research

**Domain:** Mobile wellness/meditation app with video, audio, journaling, and Kabbalistic content
**Researched:** 2026-03-11
**Confidence:** HIGH (core stack verified across multiple official sources; some version specifics are MEDIUM)

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Expo SDK | 55 | App framework, build tooling, OTA updates | Latest stable (March 2026). Uses React Native 0.83, React 19.2. New Architecture only. Three releases per year from Expo ensures active maintenance. Provides EAS Build, EAS Update, and config plugins that dramatically reduce native configuration overhead. |
| React Native | 0.83 | Cross-platform mobile runtime | Ships with Expo SDK 55. New Architecture is always on (cannot be disabled since RN 0.82). Hermes v1 engine with improved JS performance. |
| Expo Router | v6 (SDK 55) | File-based navigation | Built on React Navigation v7. File-based routing eliminates manual route configuration. Supports deep linking, web URLs, modals, tabs, and stack navigation out of the box. Native iOS link previews and liquid glass tabs in v6. |
| Supabase | Latest | Backend-as-a-Service: auth, database, storage, realtime | Official Expo integration guide. Postgres database with Row Level Security for per-user data isolation. Built-in auth with Apple/Google sign-in. Storage buckets for media files. Edge Functions for server-side logic. No separate backend to build or maintain. |
| TypeScript | 5.x | Type safety | Ships with Expo SDK 55 projects. Non-negotiable for a project of this scope -- catches bugs at compile time, improves AI-assisted development. |

### State Management

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Zustand | 5.0.11 | Client state (UI state, user preferences, assessment progress) | ~20M weekly downloads. Minimal boilerplate vs Redux. Works perfectly with React Native. Small bundle size. The 2025-2026 community consensus pairs it with TanStack Query. |
| TanStack Query | 5.90.x | Server state (Supabase data fetching, caching, sync) | ~5M weekly downloads. Handles caching, background refetch, loading/error states for all Supabase queries. Official React Native support with AppState integration. Eliminates manual loading state management. |

### Video and Audio

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| expo-video | Latest (SDK 55 bundled) | Video playback for yoga sessions | Replaces deprecated expo-av (removed in SDK 54+). Object-oriented API with VideoPlayer separate from VideoView. Native backends (ExoPlayer on Android, AVPlayer on iOS). Built-in caching, pre-buffering, Picture-in-Picture, subtitle support. HLS streaming support for Mux integration. |
| expo-audio | Latest (SDK 55 bundled) | Audio playback for guided meditations | Replaces deprecated expo-av Audio API (SDK 53+). Config plugin for background audio. Simpler API than expo-av. |
| Mux Video | API v1 | Video hosting, encoding, CDN delivery | API-first video platform. Upload videos, get optimized HLS streaming URLs. Adaptive bitrate streaming. Per-minute pricing (storage $0.003/min, delivery ~$0.001/min). Signed URLs for content protection. AI-generated captions at no extra cost. React Native + expo-video integration documented. $10/mo starter plan with $100 credit -- ideal for MVP. Cold storage discount for unwatched content. |

### Animation and Visualization

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| react-native-reanimated | ~3.17.4 (SDK 53) / ~4.1.0 (SDK 54+) | UI thread animations for Tree of Life visualization | Runs animations on UI thread at 60-120fps. useAnimatedProps for SVG property animation. withTiming, withSpring, withRepeat for fluid motion. withSequence for orchestrated animation chains. Automatically configured by babel-preset-expo. |
| react-native-svg | 15.15.x | SVG rendering for Tree of Life sacred geometry | Bundled with Expo SDK 55. Supports Path, Circle, Line, Polygon, G (group) elements. Animated via Reanimated's createAnimatedComponent(). New Architecture (Fabric) supported. Essential for the Tree of Life diagram with circles, lines, and color fills. |
| react-native-gesture-handler | ~2.24.0 (SDK 53) / ~2.28.0 (SDK 54+) | Touch interactions on Tree of Life, swipe gestures | Required by Reanimated and bottom sheet. Pan, pinch, tap gesture recognition. GestureHandlerRootView wraps the app. |

### Security and Encryption

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| expo-secure-store | Latest (SDK 55 bundled) | Hardware-backed key storage | iOS Keychain / Android Keystore. Stores AES encryption keys for journal entries. 2MB per key-value pair limit. Persists across app reinstalls on iOS. |
| expo-crypto | 15.0.x | AES encryption/decryption, random bytes | Built-in AES encrypt/decrypt (aesEncryptAsync, aesDecryptAsync). Generates cryptographically secure random bytes. Native implementations on all platforms. No need for third-party crypto-js. |

### UI and Styling

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| expo-linear-gradient | 55.0.x | Gradient backgrounds for calming UI | Smooth color transitions for the pastel palette (lavenders, teals, golds). Native rendering. |
| expo-image | Latest (SDK 55 bundled) | Image display with caching | Built-in memory + disk caching. Placeholder support. Preloading/prefetching. Replaces need for third-party image caching libraries. |
| expo-font | Latest (SDK 55 bundled) | Custom typography | useFonts hook with SplashScreen integration. Supports OTF/TTF. Google Fonts packages available (@expo-google-fonts/*). |
| expo-splash-screen | Latest (SDK 55 bundled) | App loading screen | Prevents rendering until fonts/assets loaded. SplashScreen.preventAutoHideAsync() pattern. |
| @gorhom/bottom-sheet | 5.x | Bottom sheet modals | Most popular React Native bottom sheet. Smooth gesture interactions with Reanimated. Keyboard handling. Used for journal entry, settings, path details. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @supabase/supabase-js | Latest | Supabase client SDK | Always -- core backend integration |
| @react-native-async-storage/async-storage | 2.1.x | Persistent key-value storage | Store encrypted journal entries locally (encrypted by expo-crypto, key in expo-secure-store) |
| expo-haptics | Latest (SDK 55) | Haptic feedback | When user completes a path, interacts with Tree of Life |
| expo-notifications | Latest (SDK 55) | Push notifications | Practice reminders (post-MVP, but install early for config plugin) |
| react-native-safe-area-context | 5.4.x | Safe area insets | Always -- handles notch/dynamic island |
| react-native-screens | ~4.11.x | Native screen containers | Always -- required by Expo Router |
| date-fns | Latest | Date formatting | Practice history timestamps, journal entry dates |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| EAS Build | Cloud builds for iOS/Android | Avoids local Xcode/Android Studio setup. Free tier available. |
| EAS Update | Over-the-air JS updates | Push bug fixes without app store review. |
| Expo Dev Client | Custom development builds | Needed once you add native modules beyond Expo Go |
| TypeScript | Type safety | Strict mode recommended. Already configured in Expo projects. |
| ESLint + Prettier | Code quality | Use expo/eslint-config as base. |

## SDK Version Decision

**Recommendation: Start with Expo SDK 53 (React Native 0.79), plan upgrade to SDK 55.**

| Factor | SDK 53 | SDK 55 |
|--------|--------|--------|
| React Native | 0.79 | 0.83 |
| React | 19.0 | 19.2 |
| Reanimated | 3.17.x | 4.1.x (breaking changes) |
| New Architecture | Default (can opt out) | Always on (no opt out) |
| Library compat | Widest compatibility | Some libs may lag behind |
| Stability | Battle-tested | Just released (March 2026) |

**Rationale:** SDK 53 is the sweet spot for a new project starting now. It has React 19, wide library compatibility, and New Architecture is default but can be opted out if issues arise. Reanimated 3 has more community resources for SVG animation patterns. Upgrade to SDK 55 once the ecosystem stabilizes (likely by May-June 2026). If starting fresh after April 2026, go directly to SDK 55.

**Confidence:** MEDIUM -- this is a judgment call. SDK 55 is viable now but SDK 53 reduces risk for a first-time Expo project.

## Video Hosting Decision

**Recommendation: Mux Video**

| Provider | Pricing | API Quality | React Native Support | Fit |
|----------|---------|-------------|---------------------|-----|
| **Mux** | $10/mo + per-minute usage | Excellent (API-first) | Official expo-video guide | Best -- developer-first, per-minute pricing, HLS native |
| Cloudinary | $89-224/mo plans | Good (image-focused) | Indirect | Overkill -- priced for image+video transformation, not streaming |
| Vimeo OTT | $1/subscriber/mo | Limited (API at $1K+/mo) | Embed only | Wrong fit -- designed for standalone streaming platforms, not embedded in custom apps |
| Supabase Storage | Included | REST/SDK | Direct | Possible for MVP -- store MP4 files directly, no adaptive streaming |

**Rationale:** Mux is purpose-built for embedding video in custom apps. The $10/mo starter plan with $100 credit covers MVP development easily. Per-minute pricing means you only pay for actual viewing. HLS adaptive bitrate streaming works natively with expo-video. Signed URLs provide content protection without DRM complexity. For a meditation app with 3 yoga videos (20-45 min each), monthly costs will be minimal.

**MVP Shortcut:** For the placeholder content phase, you can store video files directly in Supabase Storage and serve them as direct MP4 URLs via expo-video. Migrate to Mux when real recordings are ready and you need adaptive streaming. This defers the Mux integration cost until content is finalized.

**Confidence:** HIGH for Mux as the production choice. MEDIUM for the MVP shortcut (depends on placeholder file sizes).

## Journal Encryption Architecture

**Recommendation: Client-side AES encryption with RLS double-layer**

```
Layer 1: Supabase RLS
  - Policy: auth.uid() = user_id on journal_entries table
  - Users can only query their own rows
  - Enforced at database level

Layer 2: Client-side encryption
  - Generate AES-256 key per user via expo-crypto
  - Store key in expo-secure-store (hardware-backed)
  - Encrypt journal content before INSERT
  - Decrypt after SELECT on client
  - Metadata (created_at, path_id) stays unencrypted for querying

Result: Even with RLS bypass or admin access, journal content is unreadable
```

**Why not server-side encryption:** Supabase has deprecated pgsodium/Transparent Column Encryption. Database-side encryption is readable by anyone with dashboard access. Client-side encryption with user-held keys means true privacy -- not even the app developer can read journal entries.

**Tradeoff:** If a user loses their device and encryption key, journal entries are unrecoverable. Mitigate by syncing the encryption key across devices via Supabase (encrypted with a user-derived passphrase) or by making re-key flow part of the app.

**Confidence:** HIGH for the pattern. MEDIUM for expo-crypto AES specifically (verify API surface during implementation).

## Installation

```bash
# Create project
npx create-expo-app@latest sefiraspace

# Core Supabase
npx expo install @supabase/supabase-js @react-native-async-storage/async-storage

# Video and Audio
npx expo install expo-video expo-audio

# Animation and Visualization
npx expo install react-native-reanimated react-native-gesture-handler react-native-svg

# Security
npx expo install expo-secure-store expo-crypto

# UI
npx expo install expo-linear-gradient expo-image expo-font expo-splash-screen expo-haptics
npx expo install react-native-safe-area-context react-native-screens

# Bottom Sheet
npm install @gorhom/bottom-sheet

# State Management
npm install zustand @tanstack/react-query

# Utilities
npm install date-fns

# Dev dependencies
npm install -D @tanstack/react-query-devtools
```

Note: Use `npx expo install` for Expo-managed packages to get SDK-compatible versions automatically. Use `npm install` for third-party packages.

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| expo-video | react-native-video | If you need features expo-video lacks (DRM, specific codec support). Heavier setup. |
| Mux | Supabase Storage (direct) | MVP placeholder content only. No adaptive streaming, no analytics. |
| Mux | Cloudinary | If you also need heavy image transformation (thumbnails, crops, filters). |
| Zustand | Redux Toolkit | Large team with existing Redux expertise. Unnecessary complexity for this app. |
| Zustand | Jotai | If you prefer atomic state model. Good for derived/computed state but Zustand is simpler for this scope. |
| expo-crypto (AES) | crypto-js | If expo-crypto AES API is insufficient. crypto-js is pure JS (slower) but battle-tested. |
| @gorhom/bottom-sheet | Expo Router modals | Simple modal presentations. Bottom sheet is better for draggable, snappable panels (journal entry, path details). |
| Expo Router | React Navigation (manual) | Only if you need routing patterns Expo Router doesn't support. Expo Router IS React Navigation with file-based conventions. |
| expo-secure-store | react-native-mmkv | If you need encrypted storage >2MB per key. MMKV is faster but requires more setup. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| expo-av | **Deprecated.** Removed from SDK 54+. No new versions will be published. | expo-video + expo-audio |
| AppLoading | **Deprecated** since SDK 49. | expo-splash-screen with `SplashScreen.preventAutoHideAsync()` |
| react-native-fast-image | Unmaintained, incompatible with New Architecture. | expo-image (built-in caching, actively maintained) |
| Redux / Redux Toolkit | Massive boilerplate for an app of this scope. ~40% larger bundle. | Zustand (same patterns, 10x less code) |
| Firebase | Duplicates Supabase functionality. Two BaaS platforms = confusion. | Supabase (already chosen, covers auth + db + storage) |
| crypto-browserify | Pure JS polyfill, extremely slow on mobile. | expo-crypto (native implementation) |
| react-native-crypto | Outdated, uses crypto-browserify under the hood. | expo-crypto |
| Lottie (for Tree of Life) | Pre-baked animations can't respond to dynamic state (which paths are completed). | Reanimated + react-native-svg for programmatic, state-driven animation |
| NativeWind / Tailwind | Adds complexity for a single-developer project with a specific design system. Pastel palette + sacred geometry is better served by a custom theme. | StyleSheet.create with a theme constants file |
| Realm / WatermelonDB | Offline-first databases add complexity. Supabase handles sync. Journal encryption is simpler with direct Supabase + client-side crypto. | Supabase + AsyncStorage (encrypted) |
| pgsodium / Supabase Vault | Supabase has deprecated pgsodium recommendations. High misconfiguration risk. Server-side encryption is readable by dashboard admins. | Client-side encryption with expo-crypto |

## Stack Patterns by Variant

**If placeholder content (MVP phase):**
- Store video/audio files in Supabase Storage buckets
- Serve via direct URLs through expo-video / expo-audio
- No Mux integration needed yet
- Because: Simpler, no third-party video service to configure during prototyping

**If real recordings (production phase):**
- Upload to Mux via backend (Supabase Edge Function)
- Serve HLS streaming URLs through expo-video
- Enable signed URLs for content protection
- Because: Adaptive bitrate streaming, CDN delivery, analytics

**If web deployment is prioritized:**
- Verify expo-video web support (may need fallback to HTML5 video)
- expo-audio has web support
- Reanimated + SVG works on web
- Because: Expo Router supports web but some native modules have limited web support

**If offline support is needed (post-MVP):**
- expo-video has built-in caching (persistent, LRU)
- expo-audio may need manual caching with expo-file-system
- Journal entries: encrypt and store in local SQLite (expo-sqlite)
- Because: Meditation apps benefit from offline access, but adds significant complexity

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| expo@~53.0.0 | react-native@0.79.x, react@19.0.0 | Recommended starting point |
| expo@~55.0.0 | react-native@0.83.x, react@19.2.x | Latest stable, New Arch only |
| react-native-reanimated@~3.17.4 | expo@~53.0.0 | Use for SDK 53 |
| react-native-reanimated@~4.1.0 | expo@~54.0.0+ | Breaking changes from v3; requires migration |
| react-native-gesture-handler@~2.24.0 | expo@~53.0.0 | Use for SDK 53 |
| react-native-svg@15.15.x | expo@~55.0.0 | Bundled; New Arch supported |
| @supabase/supabase-js@latest | expo@any | Pure JS, no native dependencies |
| zustand@5.0.x | react@18-19 | Works with both React 18 and 19 |
| @tanstack/react-query@5.90.x | react@18-19, react-native@any | Official React Native support |
| @gorhom/bottom-sheet@5.x | reanimated@3.x or 4.x, gesture-handler@2.x | Verify compat with your Reanimated version |

**Critical compatibility note:** Always use `npx expo install` for Expo-managed packages. This resolves the correct version for your SDK automatically. Only use `npm install` for packages not in Expo's bundledNativeModules.

## Sources

### Official Documentation (HIGH confidence)
- [Expo SDK Reference](https://docs.expo.dev/versions/latest/) -- SDK versions, bundled library versions
- [Expo SDK 55 Changelog](https://expo.dev/changelog/sdk-55) -- SDK 55 features, React Native 0.83
- [Expo SDK 53 Changelog](https://expo.dev/changelog/sdk-53) -- SDK 53 features, expo-av deprecation
- [expo-video Documentation](https://docs.expo.dev/versions/latest/sdk/video/) -- Video playback API
- [expo-audio Documentation](https://docs.expo.dev/versions/latest/sdk/audio/) -- Audio playback API
- [Expo Router Introduction](https://docs.expo.dev/router/introduction/) -- File-based routing
- [Supabase + Expo Guide](https://docs.expo.dev/guides/using-supabase/) -- Official integration
- [Supabase Auth Quickstart](https://supabase.com/docs/guides/auth/quickstarts/react-native) -- React Native auth
- [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) -- RLS patterns
- [Supabase Storage](https://supabase.com/docs/guides/storage) -- File storage
- [expo-secure-store Documentation](https://docs.expo.dev/versions/latest/sdk/securestore/) -- Secure storage
- [expo-crypto Documentation](https://docs.expo.dev/versions/latest/sdk/crypto/) -- AES encryption
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) -- Animation API
- [react-native-svg Expo Docs](https://docs.expo.dev/versions/latest/sdk/svg/) -- SVG rendering
- [Mux React Native Quickstart](https://www.mux.com/docs/frameworks/react-native-quickstart) -- Video playback
- [Mux Pricing](https://www.mux.com/pricing) -- Per-minute pricing model
- [TanStack Query React Native](https://tanstack.com/query/latest/docs/framework/react/react-native) -- Server state
- [Zustand npm](https://www.npmjs.com/package/zustand) -- Client state

### npm Version Verification (HIGH confidence)
- expo@55.0.5 (published 2026-03-06)
- zustand@5.0.11 (published ~2026-02)
- @tanstack/react-query@5.90.21 (published ~2026-02)
- react-native-svg@15.15.3 (published ~2026-02)
- expo-crypto@15.0.8 (published ~2026-02)
- expo-linear-gradient@55.0.8 (published ~2026-02)

### Community / Articles (MEDIUM confidence)
- [Expo Router v55 Blog Post](https://expo.dev/blog/expo-router-v55-more-native-navigation-more-powerful-web) -- Router features
- [State of React State Management 2026](https://www.pkgpulse.com/blog/state-of-react-state-management-2026) -- Zustand + TanStack consensus
- [Mux vs S3 Cost Comparison](https://www.mux.com/blog/mux-is-cheaper-than-s3) -- Pricing rationale
- [React Native SVG Animation Guide 2025](https://www.svgai.org/blog/guides/react-native-svg-animation) -- SVG animation patterns
- [Supabase Encryption Discussion](https://github.com/orgs/supabase/discussions/34497) -- Client-side encryption patterns

---
*Stack research for: Sefiraspace -- Kabbalistic wellness/meditation mobile app*
*Researched: 2026-03-11*
