# Requirements: Sefiraspace

**Defined:** 2026-03-11
**Core Value:** Users can discover which sefirotic path they need in this moment and immediately engage with embodied practices (yoga, meditation, journaling) on that path.

## v1 Requirements

### Authentication

- [ ] **AUTH-01**: User can sign up with email and password
- [ ] **AUTH-02**: User receives email verification after signup
- [ ] **AUTH-03**: User can log in with email and password
- [ ] **AUTH-04**: User can reset password via email link
- [ ] **AUTH-05**: User session persists across app restarts
- [ ] **AUTH-06**: User can log out

### Onboarding

- [ ] **ONBR-01**: First-time user sees a welcome flow (3-5 skippable screens)
- [ ] **ONBR-02**: Welcome flow introduces the concept of sefirot and sefirotic paths
- [ ] **ONBR-03**: Welcome flow leads naturally into the self-assessment

### Assessment

- [ ] **ASMNT-01**: User can take a branching self-assessment (~5 questions)
- [ ] **ASMNT-02**: Assessment questions span emotional, intellectual, and physical dimensions
- [ ] **ASMNT-03**: Each answer narrows the result (decision tree, not scoring)
- [ ] **ASMNT-04**: Assessment result directs user to one of 3 sefirotic paths
- [ ] **ASMNT-05**: User receives result with reflective framing (not clinical output)
- [ ] **ASMNT-06**: User can retake the assessment at any time

### Content & Practices

- [ ] **CONT-01**: App contains 3 sefirotic paths: Chesed/Gevurah, Chochmah/Chesed, Binah/Gevurah
- [ ] **CONT-02**: Each path has a dedicated practice screen with yoga video, meditation audio, and journaling prompt
- [ ] **CONT-03**: Path screens display brief, optional educational context about the path/sefirot
- [ ] **CONT-04**: Content architecture supports placeholder media that can be swapped for real recordings without code changes
- [ ] **CONT-05**: Content data (paths, prompts, media URLs) is managed via structured data, not hardcoded

### Video Player

- [ ] **VID-01**: User can stream yoga video within the app (no external redirect)
- [ ] **VID-02**: Video player has play/pause, scrubber, and full-screen controls
- [ ] **VID-03**: Video player handles buffering gracefully with calm loading states

### Audio Player

- [ ] **AUD-01**: User can play guided meditation audio within the app
- [ ] **AUD-02**: Audio continues playing when screen is locked (background playback)
- [ ] **AUD-03**: Audio player has play/pause, scrubber, and time display
- [ ] **AUD-04**: Audio player shows on lock screen with controls (iOS and Android)
- [ ] **AUD-05**: Audio survives 20+ minute sessions without interruption on both platforms

### Journaling

- [ ] **JRNL-01**: Each path displays a single journaling prompt
- [ ] **JRNL-02**: User can write free-form text in a journal entry field
- [ ] **JRNL-03**: Journal entries are encrypted client-side before storage (AES-256)
- [ ] **JRNL-04**: Journal entries are stored in Supabase, private per-user (RLS enforced)
- [ ] **JRNL-05**: User can view past journal entries organized by path and date
- [ ] **JRNL-06**: Journal entries are never visible to other users or app administrators

### Navigation & Browse

- [ ] **NAV-01**: User can access any path directly without taking the assessment (browse mode)
- [ ] **NAV-02**: Returning user sees option to: retake assessment, browse paths, or continue previous practice
- [ ] **NAV-03**: Tab-based navigation with clear access to assessment, browse, profile, and settings

### Journey Map

- [ ] **MAP-01**: User profile displays a static Tree of Life sacred geometry visualization
- [ ] **MAP-02**: Explored paths are visually distinguished (filled with color) from unexplored paths
- [ ] **MAP-03**: Tree of Life displays all 3 MVP paths in their correct positions

### Progress & History

- [ ] **HIST-01**: App tracks which paths the user has visited and when
- [ ] **HIST-02**: Practice history displays with reflective language (e.g., "you've journeyed through Chesed & Gevurah")
- [ ] **HIST-03**: User can see a list of past practices organized by path

### Notifications

- [ ] **NOTF-01**: User can opt in to daily practice reminders
- [ ] **NOTF-02**: User can set preferred reminder time
- [ ] **NOTF-03**: Reminder notifications use warm, inviting language

### Settings

- [ ] **SETT-01**: User can manage account (email, password)
- [ ] **SETT-02**: User can configure notification preferences
- [ ] **SETT-03**: Settings displays privacy policy and encryption info prominently
- [ ] **SETT-04**: User can delete their account and all associated data

### Design & UX

- [ ] **UX-01**: App uses pastel palette (soft lavenders, gentle teals, warm golds)
- [ ] **UX-02**: Subtle sacred geometry used as background/design motif
- [ ] **UX-03**: Typography is clean, readable, spiritual but not ornate
- [ ] **UX-04**: Tone of copy is warm, reflective, inviting — honors Jewish tradition while remaining accessible
- [ ] **UX-05**: Loading states and errors are calm and non-jarring
- [ ] **UX-06**: App feels native on iOS, Android, and web

### Security & Privacy

- [ ] **SEC-01**: All Supabase tables have Row-Level Security enabled from day one
- [ ] **SEC-02**: Journal encryption keys stored securely per-device (Expo SecureStore)
- [ ] **SEC-03**: No journal plaintext ever transmitted to or stored on the server
- [ ] **SEC-04**: Database schema enforces user isolation (no cross-user data leakage)

## v2 Requirements

### Content Expansion

- **CONT-V2-01**: Additional sefirotic paths (expanding from 3 toward 32)
- **CONT-V2-02**: Rotating journal prompts per path (multiple prompts, cycling)
- **CONT-V2-03**: Acts of service suggestions per path

### Calendar Integration

- **CAL-01**: Omer period (49 days) surfaces sefirot-specific content aligned with traditional counting
- **CAL-02**: Other Jewish calendar-based features

### Enhanced Features

- **ENH-01**: Animated Tree of Life journey map (paths glow/animate when explored)
- **ENH-02**: Recommendations based on practice history
- **ENH-03**: Offline audio downloads
- **ENH-04**: Dark mode
- **ENH-05**: Apple Sign-In and Google Sign-In

### Monetization

- **MON-01**: Subscription model (TBD — only after product-market fit)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Social/community features | Risks turning sacred private practice into performance; needs very careful design if ever added |
| AI-generated meditation content | Undermines creator's authority; value comes from human curation grounded in study |
| Gamification (streaks, badges, leaderboards) | Creates anxiety antithetical to spiritual practice; Tree of Life replaces streaks |
| Sleep stories/content | Scope creep into solved space (Calm dominates); doesn't align with path framework |
| Mood tracking/analytics | Extractive relationship with emotions; journal IS the reflection tool |
| Wearable integration | Significant complexity; practice types don't benefit from wrist interaction |
| Real-time video calling | Massive infrastructure; creator is one person, doesn't scale |
| Extensive content marketplace | Value is depth and curation, not volume; 3 paths × 3 types at MVP |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUTH-01 | — | Pending |
| AUTH-02 | — | Pending |
| AUTH-03 | — | Pending |
| AUTH-04 | — | Pending |
| AUTH-05 | — | Pending |
| AUTH-06 | — | Pending |
| ONBR-01 | — | Pending |
| ONBR-02 | — | Pending |
| ONBR-03 | — | Pending |
| ASMNT-01 | — | Pending |
| ASMNT-02 | — | Pending |
| ASMNT-03 | — | Pending |
| ASMNT-04 | — | Pending |
| ASMNT-05 | — | Pending |
| ASMNT-06 | — | Pending |
| CONT-01 | — | Pending |
| CONT-02 | — | Pending |
| CONT-03 | — | Pending |
| CONT-04 | — | Pending |
| CONT-05 | — | Pending |
| VID-01 | — | Pending |
| VID-02 | — | Pending |
| VID-03 | — | Pending |
| AUD-01 | — | Pending |
| AUD-02 | — | Pending |
| AUD-03 | — | Pending |
| AUD-04 | — | Pending |
| AUD-05 | — | Pending |
| JRNL-01 | — | Pending |
| JRNL-02 | — | Pending |
| JRNL-03 | — | Pending |
| JRNL-04 | — | Pending |
| JRNL-05 | — | Pending |
| JRNL-06 | — | Pending |
| NAV-01 | — | Pending |
| NAV-02 | — | Pending |
| NAV-03 | — | Pending |
| MAP-01 | — | Pending |
| MAP-02 | — | Pending |
| MAP-03 | — | Pending |
| HIST-01 | — | Pending |
| HIST-02 | — | Pending |
| HIST-03 | — | Pending |
| NOTF-01 | — | Pending |
| NOTF-02 | — | Pending |
| NOTF-03 | — | Pending |
| SETT-01 | — | Pending |
| SETT-02 | — | Pending |
| SETT-03 | — | Pending |
| SETT-04 | — | Pending |
| UX-01 | — | Pending |
| UX-02 | — | Pending |
| UX-03 | — | Pending |
| UX-04 | — | Pending |
| UX-05 | — | Pending |
| UX-06 | — | Pending |
| SEC-01 | — | Pending |
| SEC-02 | — | Pending |
| SEC-03 | — | Pending |
| SEC-04 | — | Pending |

**Coverage:**
- v1 requirements: 54 total
- Mapped to phases: 0
- Unmapped: 54 ⚠️ (populated during roadmap creation)

---
*Requirements defined: 2026-03-11*
*Last updated: 2026-03-11 after initial definition*
