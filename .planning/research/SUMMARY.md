# Project Research Summary

**Project:** Sefiraspace
**Domain:** Mobile wellness/meditation app with Kabbalistic spiritual framework
**Researched:** 2026-03-11
**Confidence:** HIGH

## Executive Summary

Sefiraspace is a cross-platform mobile wellness app that combines yoga video, guided meditation audio, and encrypted journaling within a Kabbalistic Tree of Life framework. The research confirms there is no direct competitor in this space -- no existing app unifies these three practice modalities around sefirotic paths. The recommended approach is to build with Expo SDK 53 (React Native 0.79), Supabase as a complete backend (auth, database, storage), and a clean separation of server state (TanStack Query) from UI state (Zustand). The core product loop is: assessment directs user to a sefirotic path, user practices yoga/meditation/journaling within that path, progress fills the Tree of Life visualization.

The stack is mature and well-documented. Expo's ecosystem handles nearly every native capability needed (video, audio, encryption, secure storage, haptics) without leaving the managed workflow. Supabase provides auth with Apple/Google sign-in, a Postgres database with Row Level Security for per-user data isolation, file storage for MVP media, and Edge Functions for any server-side logic. Mux Video is the right production choice for adaptive streaming but can be deferred -- Supabase Storage with direct MP4 URLs is sufficient for MVP placeholder content. The architecture follows a feature-based project structure with Expo Router file-based navigation, auth-gated route groups, and a declarative state-machine assessment engine.

The most dangerous pitfalls are security-related: Supabase RLS disabled by default (83% of exposed Supabase databases involve RLS misconfigurations), journal encryption key management (must be client-side with hardware-backed storage, never AsyncStorage), and Android background audio silently dying after 3 minutes without a foreground service. These are not "harden later" concerns -- they must be addressed in the foundation phase. The Tree of Life SVG animation is the hardest UI challenge and should be prototyped on a mid-range Android device early to validate performance before investing in the full implementation.

## Key Findings

### Recommended Stack

The stack centers on Expo SDK 53 with React Native 0.79 and Supabase as the sole backend. Starting with SDK 53 over the just-released SDK 55 reduces risk (wider library compatibility, more community resources for Reanimated 3, ability to opt out of New Architecture if issues arise). Upgrade to SDK 55 once the ecosystem stabilizes around May-June 2026.

**Core technologies:**
- **Expo SDK 53 (React Native 0.79):** App framework, build tooling, OTA updates -- battle-tested, widest library compatibility
- **Supabase:** Auth, Postgres database, file storage, Edge Functions -- eliminates the need for a custom backend entirely
- **Expo Router v6:** File-based navigation with route groups for auth gating -- built on React Navigation v7
- **expo-video + expo-audio:** Replaces deprecated expo-av -- native playback with background audio and HLS streaming support
- **Zustand + TanStack Query:** Client state and server state separation -- the 2025-2026 community consensus pairing
- **react-native-reanimated + react-native-svg:** UI-thread animations for Tree of Life sacred geometry visualization
- **expo-crypto + expo-secure-store:** Client-side AES-256 encryption with hardware-backed key storage for journal privacy
- **Mux Video (production):** API-first video hosting with adaptive streaming -- deferred to production phase, use Supabase Storage for MVP

**Critical version note:** Use `npx expo install` for all Expo-managed packages to get SDK-compatible versions automatically. Avoid expo-av (deprecated, removed in SDK 54+), react-native-fast-image (unmaintained), and NativeWind/Tailwind (unnecessary complexity for a single-developer project with a specific design system).

### Expected Features

**Must have (table stakes):**
- User authentication (email + Apple Sign-In + Google Sign-In)
- Guided meditation audio player with background playback and lock-screen controls
- Yoga video player with streaming and basic controls
- Onboarding flow (3-5 skippable screens introducing the Kabbalistic framework)
- Branching assessment quiz (~5 questions directing to 1 of 3 sefirotic paths)
- 3 sefirotic path screens with yoga video, meditation audio, and journaling prompt
- Practice history (simple chronological list, reflective language)
- Browse mode (skip assessment, direct path access)
- Settings and account management
- Placeholder content architecture (swap real recordings in without code changes)

**Should have (differentiators -- what makes this product unique):**
- Tree of Life journey map (sacred geometry SVG that fills with color as paths are explored) -- defer to v1.x, start static
- Private encrypted journaling (client-side AES-256, server never sees plaintext) -- build at MVP but the encryption architecture is the differentiator
- Integrated multi-modal practice (yoga + meditation + journaling unified per sefirotic path) -- this IS the product
- Reflective language throughout ("your journey" not "your streak")
- Push notification reminders (3x retention impact per Calm's data) -- add immediately post-launch

**Defer (v2+):**
- Dark mode (requires careful palette adaptation)
- Offline audio downloads (technically non-trivial)
- Additional sefirotic paths (3 to 32 -- content-dependent)
- Jewish calendar/Omer integration
- Community features (risk undermining private inner work)
- Subscription monetization (validate engagement first)
- Wearable integration

### Architecture Approach

The architecture follows a four-layer pattern: Presentation (screens) -> Navigation (Expo Router with auth-gated route groups) -> State & Data (Zustand for UI state, TanStack Query for server state, React Context for auth) -> Services (Supabase client singleton, media URL resolver, encryption service). Feature-based project structure keeps each domain (assessment, practice, journal, journey-map) self-contained with its own components, state, and API hooks.

**Major components:**
1. **Auth-gated route groups** -- `(auth)`, `(onboarding)`, `(tabs)` route groups with root layout redirecting based on session state
2. **Declarative assessment engine** -- state machine configuration where each question is a state and each answer triggers a transition; pure functions that are trivially testable and extensible from 3 to 32 paths
3. **Media service abstraction** -- `lib/media.ts` resolves playback URLs from either Supabase Storage (MVP) or Mux (production), enabling seamless migration by changing one file
4. **Client-side encryption service** -- AES-256 encrypt before Supabase INSERT, decrypt after SELECT; key stored in expo-secure-store (hardware-backed); metadata (timestamps, path_id) stays unencrypted for querying
5. **Tree of Life visualization** -- `react-native-svg` for geometry, `react-native-reanimated` for UI-thread animations; declarative SVG component (not imported static file) so individual nodes are interactive and state-driven
6. **Practice player screens** -- fullscreen immersive experience OUTSIDE the tab navigator; expo-video for yoga, expo-audio for meditation, with Zustand tracking playback state

**Database schema:** 6 tables (profiles, sefirotic_paths, path_content, user_assessments, practice_history, journal_entries) all with RLS policies enforcing `auth.uid() = user_id`.

### Critical Pitfalls

1. **Supabase RLS disabled by default** -- Enable RLS on EVERY table at creation time, no exceptions. Use `(select auth.uid())` (subquery form) in policies to avoid per-row re-evaluation. Test by attempting cross-user data access. 83% of Supabase security incidents involve RLS misconfiguration.

2. **Android background audio dies after 3 minutes** -- Configure foreground service permissions in AndroidManifest.xml, enable `staysActiveInBackground`, and test on a real Android device with screen locked for 45+ minutes. Consider `react-native-track-player` for robust lock-screen controls.

3. **Client-side encryption key management** -- Store keys in expo-secure-store (hardware-backed), never AsyncStorage. Use PBKDF2 or Argon2 for key derivation. Accept that lost device + lost key = lost journal data (communicate this clearly to users). Design the data model so encrypted columns are never used in WHERE clauses.

4. **Tree of Life SVG animation performance** -- Use Reanimated 3 worklets (not JS-thread Animated API) to animate only changing nodes. Pre-render static portions as raster images. Profile on a mid-range Android device early. Have a Lottie fallback plan if SVG performance is insufficient.

5. **App Store rejection for wellness claims** -- Never claim to treat/diagnose/cure. Frame as "wellness," "self-care," "reflection." Include privacy policy link in Settings, Delete Account flow, and remove all placeholder content before submission.

6. **Using deprecated expo-av** -- Zero tolerance: use expo-video and expo-audio exclusively. Any import from expo-av is a blocking code review issue.

## Implications for Roadmap

Based on combined research, the suggested phase structure follows the dependency chain identified in ARCHITECTURE.md and avoids the critical pitfalls identified in PITFALLS.md.

### Phase 1: Foundation & Auth
**Rationale:** Every feature depends on authentication and the data layer. RLS must be established alongside the schema (Pitfall 3). The Supabase client singleton, auth provider, and TanStack Query provider form the backbone everything else plugs into.
**Delivers:** Working app shell with login/register, auth-gated routing, database schema with RLS, theme tokens, shared UI primitives
**Addresses:** User authentication (P1), settings/account management (P1), responsive cross-platform experience (table stakes)
**Avoids:** RLS misconfiguration (Pitfall 3), service_role key exposure (Security Mistake)
**Stack:** Supabase (auth + database + RLS), Expo Router (route groups), TypeScript, expo-secure-store (session persistence)

### Phase 2: Content Model & Assessment
**Rationale:** The assessment is the core product mechanic -- it must work before practice screens exist. Content metadata (paths, content references) must be seeded before media playback can reference it. The assessment engine should be a declarative state machine from day one to support scaling from 3 to 32 paths.
**Delivers:** 3 sefirotic paths seeded in database, branching assessment quiz, browse mode, path listing screen
**Addresses:** Branching assessment (P1), browse mode (P1), personalization quiz (table stakes), sefirotic path framework (differentiator)
**Avoids:** Hardcoding assessment logic in components (Anti-pattern 4), assessment branching edge cases (Pitfall)
**Stack:** Zustand (assessment state), TanStack Query (path data fetching), declarative state machine pattern

### Phase 3: Practice Experience (Media Playback)
**Rationale:** Depends on content metadata from Phase 2. This is the core experience loop: assess -> practice. Background audio is the highest-risk technical feature and must be validated early on real Android devices. Media service abstraction enables starting with Supabase Storage and migrating to Mux later.
**Delivers:** Yoga video player, meditation audio player, practice screen with tabs, practice history recording, media service abstraction
**Addresses:** Yoga video player (P1), meditation audio player (P1), practice history (P1), placeholder content support (P1)
**Avoids:** expo-av usage (Pitfall 1), Android background audio failure (Pitfall 2), unoptimized video loading (Performance Trap)
**Stack:** expo-video, expo-audio (or react-native-track-player), Mux/Supabase Storage, Zustand (playback state)

### Phase 4: Encrypted Journaling
**Rationale:** Journaling is a core differentiator but depends on auth + encryption service working correctly. Building it as a separate phase allows focused attention on the encryption architecture -- a proof-of-concept encryption flow should be validated before building the full journal UI.
**Delivers:** Journal editor, encrypted cloud storage, journal entry list (decrypted per-user), save confirmations
**Addresses:** Journaling interface with encryption (P1), private encrypted journaling (differentiator)
**Avoids:** Encryption key in AsyncStorage (never acceptable), server-side encryption theater (Anti-pattern 2), key management disaster (Pitfall 4)
**Stack:** expo-crypto (AES-256), expo-secure-store (key storage), TanStack Query (journal CRUD), Supabase (RLS-protected storage)

### Phase 5: Onboarding & Journey Map
**Rationale:** The Tree of Life visualization depends on practice history data from Phase 3. Onboarding screens are low-complexity but high-impact for first impressions. This phase is where the app transforms from functional to emotionally resonant.
**Delivers:** Onboarding flow (3-5 screens), Tree of Life SVG visualization with animated fills, interactive node navigation, profile screen with practice history
**Addresses:** Onboarding flow (P1), Tree of Life journey map (P2 differentiator), reflective language polish
**Avoids:** SVG animation performance issues (Pitfall 5), Tree of Life functional confusion (UX Pitfall)
**Stack:** react-native-reanimated, react-native-svg, react-native-gesture-handler, expo-haptics

### Phase 6: Polish & Launch Prep
**Rationale:** App Store compliance is a gate that catches many first-time submissions. Cross-platform testing, push notifications, and compliance items (privacy policy, delete account, disclaimers) must be addressed before submission.
**Delivers:** Push notification reminders, loading states, error handling, cross-platform QA, App Store/Play Store submission readiness
**Addresses:** Push notifications (P2), loading states (table stakes), clean/calming UI (table stakes), app store compliance
**Avoids:** App Store rejection (Pitfall 6), production build divergence, cross-platform UI inconsistency
**Stack:** expo-notifications, EAS Build (production artifacts), EAS Submit

### Phase Ordering Rationale

- **Auth before everything** because every personalized feature requires knowing the user. RLS policies must exist at the schema level from day one.
- **Assessment before practice** because the assessment resolves which path content to show. Content metadata must be seeded before media playback screens reference it.
- **Media playback before journaling** because video/audio is the highest technical risk (background audio, streaming, cross-platform behavior). Validate this before building the lower-risk journaling feature.
- **Journaling as its own phase** because encryption architecture deserves focused attention. Rushing encryption leads to the two worst outcomes: theater encryption or unrecoverable user data.
- **Tree of Life after practice history exists** because the visualization requires data to fill. Starting it earlier means building with mock data and risking integration issues.
- **Polish and compliance last** because these activities require a complete app to audit. But compliance considerations (delete account flow, privacy policy link, disclaimer language) should be designed into the architecture from Phase 1.

### Research Flags

Phases likely needing deeper research during planning:
- **Phase 3 (Media Playback):** Background audio on Android is notoriously tricky. Evaluate `react-native-track-player` vs bare `expo-audio` with foreground service configuration. The expo-audio API surface for background modes should be verified against current SDK 53 documentation.
- **Phase 4 (Encrypted Journaling):** The expo-crypto AES API surface needs verification during implementation. STACK.md flags MEDIUM confidence on the specific API. If insufficient, `crypto-js` is a pure-JS fallback. Key derivation (PBKDF2 vs Argon2) and cross-device key sync strategy need design decisions.
- **Phase 5 (Tree of Life):** SVG animation performance on Android is uncertain. Build a performance prototype early in this phase. Have Lottie as a fallback approach ready.

Phases with standard patterns (skip deeper research):
- **Phase 1 (Foundation):** Supabase + Expo Router + auth-gated routing is thoroughly documented with official guides and reference implementations.
- **Phase 2 (Assessment):** Declarative state machine / decision tree is a well-established pattern. Low technical risk.
- **Phase 6 (Polish):** App Store compliance is well-documented; follow the standard checklist.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Core stack verified across Expo official docs, npm registry, and multiple community sources. SDK version decision (53 vs 55) is a judgment call at MEDIUM confidence. |
| Features | MEDIUM-HIGH | Feature landscape well-mapped against competitors (Headspace, Calm, Insight Timer, Sattva). Prioritization is sound. Uncertainty around whether 3 paths is enough content for retention validation. |
| Architecture | HIGH | Architecture follows established Expo + Supabase patterns with official reference implementations. Feature-based structure, state separation, and auth-gated routing are community standards. |
| Pitfalls | HIGH | Pitfalls verified against multiple sources including CVE reports, GitHub issues, and official deprecation notices. Background audio and RLS issues are well-documented real-world failures. |

**Overall confidence:** HIGH

### Gaps to Address

- **expo-crypto AES API surface:** STACK.md recommends expo-crypto for AES encryption but flags MEDIUM confidence on the specific API. Verify `aesEncryptAsync`/`aesDecryptAsync` exist and are sufficient during Phase 4 implementation. Fallback: `crypto-js` (pure JS, slower but battle-tested).
- **react-native-track-player vs expo-audio for background playback:** PITFALLS.md suggests evaluating react-native-track-player for robust lock-screen controls and foreground services. ARCHITECTURE.md lists expo-audio. Decision needed at Phase 3 start -- test both on real Android devices.
- **Cross-device encryption key sync:** STACK.md acknowledges the tradeoff: lost device = lost journal data. PITFALLS.md recommends designing a key sync strategy. No concrete pattern was identified in research. Options: (a) accept data loss as a privacy feature, (b) sync encrypted key via Supabase protected by user passphrase, (c) defer to v2. Decision needed at Phase 4 design.
- **Retention with 3 paths at MVP:** FEATURES.md identifies the biggest risk as retention with limited content. Users who complete all 3 paths have nothing new. Mitigation is unclear -- the content expansion roadmap depends on the creator producing recordings. Consider whether the assessment can recommend revisiting paths with different journal prompts.
- **ARCHITECTURE.md vs STACK.md encryption library conflict:** ARCHITECTURE.md code examples use `crypto-js` (a third-party pure-JS library). STACK.md recommends `expo-crypto` (native implementation) and explicitly lists `crypto-js` as something to avoid. Resolution: prefer `expo-crypto` per STACK.md; use `crypto-js` only as fallback if expo-crypto AES is insufficient.

## Sources

### Primary (HIGH confidence)
- Expo SDK documentation (versions, bundled libraries, deprecation notices)
- Expo SDK 53 and 55 changelogs
- expo-video and expo-audio official documentation
- Supabase official guides (auth, RLS, storage, Expo integration)
- Mux documentation (pricing, React Native quickstart)
- npm registry (version verification for all packages)

### Secondary (MEDIUM confidence)
- State of React State Management 2026 (Zustand + TanStack Query consensus)
- Supabase security research (CVE-2025-48757, 170+ exposed apps)
- Meditation app competitor analysis (Headspace, Calm, Insight Timer, Sattva)
- React Native SVG animation performance guides
- App Store review guidelines and rejection analysis (2025)
- Spiritual wellness app market research (14.66% CAGR)

### Tertiary (LOW confidence -- needs validation)
- expo-crypto AES-256 specific API surface (`aesEncryptAsync`/`aesDecryptAsync`)
- react-native-track-player compatibility with Expo SDK 53 managed workflow
- Tree of Life SVG performance on mid-range Android (requires prototype validation)

---
*Research completed: 2026-03-11*
*Ready for roadmap: yes*
