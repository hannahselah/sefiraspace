# Roadmap: Sefiraspace

## Overview

Sefiraspace delivers a Kabbalistic wellness experience through six phases that follow the natural dependency chain: authentication and data isolation first (because every personalized feature requires knowing the user and protecting their data), then the content model and assessment engine (the core product mechanic), then media playback (the highest-risk technical feature), then encrypted journaling (the privacy differentiator requiring focused attention), then the Tree of Life journey map (which depends on practice history data), and finally notifications and launch readiness. Each phase delivers a complete, verifiable capability that builds on what came before.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [ ] **Phase 1: Foundation and Auth** - App shell with authentication, auth-gated routing, database schema with RLS, design system, and core settings
- [ ] **Phase 2: Content Model and Assessment** - Sefirotic paths seeded in database, onboarding flow, branching assessment quiz, browse mode, and path listing screens
- [ ] **Phase 3: Media Playback** - Yoga video player, meditation audio player with background playback, practice screens, and media service abstraction
- [ ] **Phase 4: Encrypted Journaling** - Client-side AES-256 encryption, journal editor, encrypted cloud storage, and journal history
- [ ] **Phase 5: Journey Map and History** - Tree of Life sacred geometry visualization, practice history tracking, and profile screen
- [ ] **Phase 6: Notifications and Launch Prep** - Push notification reminders, notification preferences, cross-platform QA, and app store readiness

## Phase Details

### Phase 1: Foundation and Auth
**Goal**: Users can create accounts, log in securely, and navigate an auth-gated app shell with a consistent calming design system -- and all data is isolated per-user from day one
**Depends on**: Nothing (first phase)
**Requirements**: AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, AUTH-06, SEC-01, SEC-04, UX-01, UX-02, UX-03, UX-04, NAV-03, SETT-01, SETT-03, SETT-04
**Success Criteria** (what must be TRUE):
  1. User can create an account with email/password, receive verification email, and log in
  2. User session persists across app restarts and user can log out from any screen
  3. User can reset a forgotten password via email link
  4. App displays tab-based navigation with a pastel palette, clean typography, and sacred geometry motifs
  5. User can access account settings, view the privacy policy, and delete their account with all associated data
  6. All Supabase tables have RLS enabled and an authenticated user cannot access another user's data
**Plans**: 3 plans

Plans:
- [x] 01-01-PLAN.md -- Expo project scaffolding, Supabase client, database schema with RLS, design system tokens, shared UI components, and test infrastructure
- [ ] 01-02-PLAN.md -- Auth provider, auth-gated root layout with Stack.Protected, auth screens (login, register, forgot-password, verify-email, reset-password), deep link handling
- [ ] 01-03-PLAN.md -- Tab navigation with 4 tabs, settings screens (account, privacy policy, account deletion), end-to-end verification checkpoint

### Phase 2: Content Model and Assessment
**Goal**: Users experience the core product loop -- a welcoming onboarding, a reflective branching assessment that directs them to one of three sefirotic paths, or direct browse access to any path
**Depends on**: Phase 1
**Requirements**: CONT-01, CONT-02, CONT-03, CONT-04, CONT-05, ASMNT-01, ASMNT-02, ASMNT-03, ASMNT-04, ASMNT-05, ASMNT-06, NAV-01, NAV-02, ONBR-01, ONBR-02, ONBR-03
**Success Criteria** (what must be TRUE):
  1. First-time user sees a skippable welcome flow that introduces sefirot and leads into the assessment
  2. User can take a branching assessment (~5 questions spanning emotional, intellectual, and physical dimensions) that directs them to one of 3 sefirotic paths with reflective framing
  3. User can retake the assessment at any time to receive a fresh path recommendation
  4. User can browse and access any of the 3 paths directly without taking the assessment
  5. Each path screen displays educational context and practice sections (yoga, meditation, journaling) with placeholder-ready content architecture
  6. Returning user sees clear options to retake the assessment, browse paths, or continue a previous practice
**Plans**: 3 plans

Plans:
- [x] 02-01-PLAN.md -- Sefirotic paths data model, content seeding, and placeholder content architecture
- [x] 02-02-PLAN.md -- Onboarding welcome flow and branching assessment engine
- [ ] 02-03-PLAN.md -- Path screens, browse mode, and returning user navigation

### Phase 3: Media Playback
**Goal**: Users can stream yoga videos and play guided meditation audio within the app, including background audio that survives screen lock and 20+ minute sessions on both platforms
**Depends on**: Phase 2
**Requirements**: VID-01, VID-02, VID-03, AUD-01, AUD-02, AUD-03, AUD-04, AUD-05, UX-05, UX-06
**Success Criteria** (what must be TRUE):
  1. User can stream a yoga video within the app with play/pause, scrubber, and full-screen controls
  2. Video player handles buffering gracefully with calm, non-jarring loading states
  3. User can play guided meditation audio with play/pause, scrubber, and time display
  4. Audio continues playing when the screen is locked, with lock screen controls on both iOS and Android
  5. Audio plays uninterrupted for 20+ minutes on both platforms without stopping or crashing
  6. App feels native on iOS, Android, and web -- media playback works consistently across all three
**Plans**: TBD

Plans:
- [ ] 03-01: Media service abstraction and video player (expo-video)
- [ ] 03-02: Audio player with background playback, lock screen controls, and long-session stability (expo-audio)
- [ ] 03-03: Practice screen integration, loading states, and cross-platform verification

### Phase 4: Encrypted Journaling
**Goal**: Users can write private journal reflections that are encrypted on their device before storage -- the server never sees plaintext, and entries are absolutely private
**Depends on**: Phase 3
**Requirements**: JRNL-01, JRNL-02, JRNL-03, JRNL-04, JRNL-05, JRNL-06, SEC-02, SEC-03
**Success Criteria** (what must be TRUE):
  1. Each path displays a journaling prompt and the user can write free-form text in a journal entry field
  2. Journal entries are encrypted client-side with AES-256 before being stored in Supabase
  3. Encryption keys are stored securely per-device using Expo SecureStore (hardware-backed), never in AsyncStorage
  4. No journal plaintext is ever transmitted to or stored on the server (verifiable by inspecting the database)
  5. User can view past journal entries organized by path and date, decrypted on their device
  6. Journal entries are never visible to other users or app administrators
**Plans**: TBD

Plans:
- [ ] 04-01: Encryption service (AES-256, key derivation, SecureStore integration)
- [ ] 04-02: Journal editor, encrypted CRUD operations, and entry list view

### Phase 5: Journey Map and History
**Goal**: Users can see their spiritual journey reflected in a Tree of Life visualization that fills with color as paths are explored, alongside a reflective practice history
**Depends on**: Phase 4
**Requirements**: MAP-01, MAP-02, MAP-03, HIST-01, HIST-02, HIST-03
**Success Criteria** (what must be TRUE):
  1. User profile displays a static Tree of Life sacred geometry visualization with all 3 MVP paths in correct positions
  2. Explored paths are visually distinguished (filled with color) from unexplored paths
  3. App tracks which paths the user has visited and when
  4. Practice history displays with reflective language (e.g., "you've journeyed through Chesed & Gevurah") organized by path
**Plans**: TBD

Plans:
- [ ] 05-01: Tree of Life SVG visualization (react-native-svg + reanimated)
- [ ] 05-02: Practice history tracking, profile screen, and reflective history display

### Phase 6: Notifications and Launch Prep
**Goal**: Users receive gentle practice reminders on their schedule, and the app is ready for App Store and Play Store submission
**Depends on**: Phase 5
**Requirements**: NOTF-01, NOTF-02, NOTF-03, SETT-02
**Success Criteria** (what must be TRUE):
  1. User can opt in to daily practice reminders and set their preferred reminder time
  2. Reminder notifications use warm, inviting language consistent with the app's tone
  3. User can configure notification preferences in settings
  4. App passes a full "reviewer run" on a clean device: complete main flow, find privacy policy, delete account, no placeholder text visible
**Plans**: TBD

Plans:
- [ ] 06-01: Push notifications (expo-notifications), reminder scheduling, and notification settings
- [ ] 06-02: Cross-platform QA, app store compliance, and submission prep

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation and Auth | 3/3 | Complete | 2026-03-30 |
| 2. Content Model and Assessment | 2/3 | Executing | - |
| 3. Media Playback | 0/3 | Not started | - |
| 4. Encrypted Journaling | 0/2 | Not started | - |
| 5. Journey Map and History | 0/2 | Not started | - |
| 6. Notifications and Launch Prep | 0/2 | Not started | - |

---
*Roadmap created: 2026-03-11*
*Last updated: 2026-04-12*
