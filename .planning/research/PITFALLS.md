# Pitfalls Research

**Domain:** Mobile wellness/meditation app (Kabbalistic self-care companion)
**Researched:** 2026-03-11
**Confidence:** HIGH (multiple verified sources per pitfall)

## Critical Pitfalls

### Pitfall 1: Using expo-av Instead of expo-audio / expo-video

**What goes wrong:**
expo-av was deprecated in SDK 52, is not receiving patches, and will be removed entirely in SDK 54. Building on expo-av means the audio and video foundation of the entire app is on a dead library. Teams that built on expo-av are already struggling with upgrade paths -- one SDK upgrade away from total breakage.

**Why it happens:**
Many tutorials, example repos (including meditation app templates), and Stack Overflow answers still reference expo-av. It was the standard for years. Developers find working examples and build on them without checking deprecation status.

**How to avoid:**
Use `expo-video` for yoga video playback and `expo-audio` for guided meditation audio from day one. The new APIs use a SharedObject pattern where the player is separate from the view -- actually a better architecture for a meditation app where you want background audio to continue while the user navigates. For robust background audio with lock-screen controls, evaluate `react-native-track-player` as an alternative or complement to `expo-audio`.

**Warning signs:**
- Any import from `expo-av` in the codebase
- Tutorials referencing `Audio.Sound` or `Video` from `expo-av`
- Build warnings about deprecated packages during `expo prebuild`

**Phase to address:**
Phase 1 (Foundation/Infrastructure). This is a day-one architectural decision. Getting it wrong means a full audio/video rewrite later.

---

### Pitfall 2: Background Audio Silently Stops on Android

**What goes wrong:**
On Android, audio playback stops after approximately 3 minutes when the app goes to background unless a foreground service is running. For a meditation app, this means guided meditations cut out mid-session when users lock their screen or switch apps -- a catastrophic UX failure for the core product.

**Why it happens:**
Android's battery optimization kills background processes aggressively. Unlike iOS (which has a simpler background audio mode), Android requires an explicit foreground service with a visible notification. This is an OS-level constraint, not a library bug. Developers test in the foreground and never discover the issue until real users report it.

**How to avoid:**
1. Configure the Expo audio config plugin to declare `FOREGROUND_SERVICE` and `FOREGROUND_SERVICE_MEDIA_PLAYBACK` permissions in AndroidManifest.xml
2. Enable `staysActiveInBackground: true` in audio mode configuration
3. Call `setActiveForLockScreen` to enable lock-screen controls
4. Set ALL required audio mode flags: `playsInSilentModeIOS: true`, `interruptionModeIOS`, `interruptionModeAndroid`, `shouldDuckAndroid`, `playThroughEarpieceAndroid`
5. Consider `react-native-track-player` which handles foreground services, lock-screen controls, and even CarPlay natively
6. Test on a real Android device (not emulator) with the screen locked for the full duration of the longest meditation (45+ minutes)

**Warning signs:**
- Audio works in development but users report it stopping
- No foreground service notification visible when audio plays in background
- Testing only on iOS or only in the foreground

**Phase to address:**
Phase 2 (Audio/Video Implementation). This must be verified before any content integration. Create a "background audio smoke test" that plays a 60-minute silent track with the screen locked.

---

### Pitfall 3: Supabase RLS Disabled or Misconfigured -- Journal Entries Exposed

**What goes wrong:**
Supabase creates tables with Row Level Security (RLS) disabled by default. The anon API key (which is intentionally embedded in client code) becomes a master key to the entire database. For Sefiraspace, this means journal entries -- described as "the user's innermost reflections" with "absolute privacy non-negotiable" -- are readable by anyone with the public API key. CVE-2025-48757 demonstrated this exact vulnerability affecting 170+ production apps.

**Why it happens:**
RLS is opt-in, not default. During rapid prototyping, developers skip RLS to move fast and forget to enable it before launch. Additionally, views bypass RLS by default (a PostgreSQL feature), security definer functions run with elevated privileges, and INSERT operations silently require SELECT policies too. 83% of exposed Supabase databases involve RLS misconfigurations.

**How to avoid:**
1. Enable RLS on EVERY table immediately upon creation -- no exceptions, even during prototyping
2. Create explicit policies using `(select auth.uid())` (not `auth.uid()` directly, which causes per-row re-evaluation and performance degradation)
3. For journal entries: `CREATE POLICY "Users can only access own entries" ON journal_entries FOR ALL USING ((select auth.uid()) = user_id)`
4. Never expose the `service_role` key in client code -- it bypasses ALL RLS
5. Set `security_invoker = true` on any views (Postgres 15+)
6. Audit all security definer functions for missing `auth.uid()` checks
7. Do not rely on `user_metadata` in RLS policies -- authenticated users can modify their own metadata
8. Test RLS by attempting to read another user's journal entries using only the anon key

**Warning signs:**
- Any table without RLS enabled in the Supabase dashboard
- Using `service_role` key anywhere in client-side code
- Views created without `security_invoker = true`
- No automated RLS tests in the test suite

**Phase to address:**
Phase 1 (Foundation/Infrastructure). RLS policies must be established alongside the database schema. This is not a "harden later" task -- it is foundational to the privacy promise.

---

### Pitfall 4: Client-Side Encryption Key Management Disaster

**What goes wrong:**
The project requires journal entries encrypted per-user where "even Supabase never sees plaintext." Implementing this incorrectly leads to one of two outcomes: (a) encryption that is theater -- keys stored alongside data, accessible via the dashboard, providing no real protection; or (b) encryption that works but users permanently lose all journal entries when they forget their password or switch devices.

**Why it happens:**
End-to-end encryption is fundamentally at odds with convenience. Supabase Vault encrypts at rest but the keys are accessible to anyone with dashboard access. Database-side encryption functions can be queried by anyone with access to the decrypted views. True client-side encryption means the server never sees plaintext, but it also means no server-side search, no server-side recovery, and complex cross-device key synchronization.

**How to avoid:**
1. Use PBKDF2 (100,000+ iterations) or Argon2 to derive an encryption key from the user's password + a unique per-user salt
2. Encrypt journal entries with AES-256-GCM client-side before sending to Supabase
3. Store only the encrypted blob, IV, and salt in Supabase -- never plaintext
4. Store the derived key in platform-native secure storage: iOS Keychain via `expo-secure-store`, Android Keystore via `expo-secure-store`
5. Design the "locker" pattern: a master key encrypts per-entry keys, simplifying key rotation
6. Accept and clearly communicate to users: lost password = lost journal data (this is a feature, not a bug, for true privacy)
7. Consider OPAQUE protocol for authentication so the password never even reaches the server
8. Encrypted columns cannot be used in WHERE clauses, sorting, or indexing -- design the data model accordingly (metadata like timestamps can be unencrypted; entry content is encrypted)

**Warning signs:**
- Encryption keys stored in AsyncStorage (unencrypted)
- Ability to read journal plaintext from the Supabase dashboard
- No key derivation -- using the password directly as the encryption key
- No plan for cross-device key synchronization
- Search or filter functionality on encrypted journal content (means it is not actually encrypted)

**Phase to address:**
Phase 2-3 (Journal Feature Implementation). Requires careful architectural design before any journal code is written. Build a proof-of-concept encryption flow before building the full journal UI.

---

### Pitfall 5: Tree of Life SVG Animation Tanks Frame Rate

**What goes wrong:**
The Tree of Life sacred geometry visualization is the app's central visual -- a complex geometric diagram with multiple overlapping paths, circles, and connecting lines that fills with color as users explore paths. Naive SVG rendering of this many shapes causes frame rate drops below 30 FPS, especially on mid-range Android devices. Animations become choppy, the UI feels sluggish, and the sacred/contemplative atmosphere is destroyed.

**Why it happens:**
React Native SVG re-renders all shapes through Core Graphics (iOS) or equivalent Android rendering. The bottleneck is not the JS bridge -- it is the native rendering engine redrawing hundreds of shapes every frame. Standard React Native animation approaches (Animated API on the JS thread) compound the problem by crossing the bridge on every frame.

**How to avoid:**
1. Use Reanimated 3 (not the basic Animated API) -- it runs animation logic on the UI thread via worklets, avoiding JS bridge overhead
2. Minimize SVG path count: pre-render static portions of the Tree of Life as a raster image, only animate the dynamic "filling with color" portions as SVG overlays
3. Consider Lottie for the fill animation: design the Tree of Life animation in After Effects, export as Lottie JSON, and render natively -- far more performant than SVG path manipulation
4. If using SVG directly, use `react-native-svg` with Reanimated's `createAnimatedComponent` to animate only the specific paths that change
5. Profile on a mid-range Android device (not just iPhone 15) -- Android performance is typically 2-3x worse for complex vector rendering
6. Explore `react-native-skia` for GPU-accelerated 2D rendering if SVG performance is insufficient

**Warning signs:**
- Frame rate below 50 FPS during Tree of Life animations (use React Native Performance Monitor)
- Visible jank when paths fill with color
- "The animation looks great on my iPhone but terrible on Android"
- SVG file has more than 50-100 individual path elements

**Phase to address:**
Phase 3 (Tree of Life Visualization). Build a performance prototype early -- render the full Tree of Life with dummy animation on a low-end Android device before investing in the full interactive implementation.

---

### Pitfall 6: App Store Rejection for Wellness/Health Claims or Missing IAP Compliance

**What goes wrong:**
Apple rejects the app for one or more of: (a) health/wellness claims without proper disclaimers -- a meditation app was rejected for COVID-related content without health authority approval; Apple scrutinizes wellness apps for unsupported medical claims; (b) missing or hard-to-find privacy policy -- reviewers reject if they cannot find it quickly in Settings; (c) no "Restore Purchases" button if subscriptions exist; (d) no "Delete Account" functionality; (e) placeholder content visible in the submission build. Google Play is more forgiving but has its own privacy policy requirements.

**Why it happens:**
Developers focus on building features and treat app store compliance as a last-minute checkbox. Apple's review has become stricter in 2025 (15% rejection rate, up from historical averages), with AI-assisted reviews catching more issues. Wellness apps are in a gray area between "lifestyle" and "health" categories, drawing extra scrutiny.

**How to avoid:**
1. Never claim the app treats, diagnoses, or cures any medical condition -- frame everything as "wellness," "self-care," "reflection," not "therapy" or "treatment"
2. Add disclaimers: "This app is not a substitute for professional medical advice"
3. Include a privacy policy link accessible from within the app (in Settings), not just in the App Store listing
4. Implement "Delete Account" functionality (required by Apple since 2022)
5. If adding subscriptions later: implement "Restore Purchases" and use Apple's StoreKit / Google Play Billing -- no third-party payment for digital goods
6. Remove ALL placeholder content before submission -- even a single "Lorem ipsum" or "Coming soon" can trigger rejection
7. Do a "reviewer run" on a clean device: install, complete the main flow, find privacy policy, delete account
8. First Android upload must be done manually (Google Play Store API limitation)

**Warning signs:**
- App description uses words like "heal," "cure," "treat," "therapy"
- No privacy policy link inside the app
- Placeholder text or developer notes visible in the UI
- No account deletion flow implemented

**Phase to address:**
Final phase (Pre-Launch/Submission). But compliance considerations (disclaimers, privacy policy, account deletion) should be designed into the architecture from Phase 1. Do not bolt them on at the end.

---

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Storing encryption key in AsyncStorage | Fast to implement | Zero actual encryption -- anyone with device access reads plaintext | Never |
| Skipping RLS during prototyping | Faster database iteration | Security breach if forgotten before launch; 83% of Supabase vulnerabilities | Never -- enable RLS from day one, even in dev |
| Using expo-av for quick audio prototype | More tutorials available, familiar API | Full rewrite required before SDK 54; no patches for bugs | Never -- expo-audio is equally simple for new projects |
| Hardcoding video URLs instead of using a hosting provider | No third-party dependency setup | No adaptive bitrate, no CDN, no analytics, massive bandwidth costs | MVP only -- with explicit migration plan and timeline |
| Testing only on iOS | Faster dev cycle (one device) | Android-specific bugs (background audio, SVG performance, permissions) discovered by users | Never -- test on both platforms every sprint |
| Skipping Expo development builds, using Expo Go only | Faster iteration | Native modules (track-player, secure-store, etc.) don't work in Expo Go; behavior differs from production | Early prototyping only -- switch to dev builds before audio/video work |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Supabase Auth | Exposing `service_role` key in React Native bundle | Use only the `anon` key client-side; `service_role` only in Edge Functions or server-side |
| Supabase Storage (for media) | Not setting up storage bucket policies | Create explicit storage policies per bucket; public for media, private for user data |
| Video hosting (Mux/Cloudinary/Vimeo) | Embedding video URLs directly without signed URLs or token auth | Use signed/expiring URLs for video content to prevent URL scraping and unauthorized access |
| expo-secure-store | Assuming unlimited storage capacity | iOS Keychain has a ~4KB limit per item; store only encryption keys, not full encrypted data |
| EAS Build | Not testing production builds before submission | EAS production builds behave differently from dev builds (no debug menu, different JS engine optimizations); always test the actual production artifact |
| Apple App Store Connect | Submitting without accepting latest legal agreements | Check for pending agreements at the top of App Store Connect before every submission |
| Google Play Console | Skipping the manual first upload | First Android app upload must be done manually through the Console; EAS Submit cannot do the initial upload |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| SVG Tree of Life with 100+ paths animated via JS thread | Choppy animation, dropped frames, UI thread blocking | Use Reanimated 3 worklets or Lottie; pre-render static portions as images | Immediately on mid-range Android devices |
| `auth.uid()` in RLS policies (without subquery wrapper) | Slow journal entry queries, timeouts on large tables | Use `(select auth.uid())` to evaluate once per query, not per row | At ~1,000+ journal entries per user |
| Unoptimized video loading (no adaptive bitrate) | Long buffering on slow connections, high data usage | Use HLS/DASH via Mux or Cloudinary; configure `bufferOptions` in expo-video | On cellular connections / users with data caps |
| Fetching all journal entries at once | Slow screen load, memory pressure, app crashes | Paginate with Supabase `.range()` or cursor-based pagination | At 100+ journal entries |
| Large uncompressed audio files served directly | 45-minute meditation = ~40MB uncompressed; slow load, high bandwidth | Encode audio as AAC/Opus at 128kbps; use a CDN with adaptive streaming | From first real content (not placeholders) |
| Re-rendering entire assessment tree on each answer | Noticeable lag between questions, animation stutter | Memoize completed branches; use `React.memo` and `useMemo` for assessment components | When branching logic exceeds 5 questions |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Storing journal plaintext in Supabase without client-side encryption | Anyone with dashboard access (or a data breach) reads users' private reflections | Encrypt with AES-256-GCM client-side before storing; server sees only ciphertext |
| Using `user_metadata` claims in RLS policies | Authenticated users can modify their own metadata, escalating privileges | Use only `auth.uid()` and server-managed claims in RLS policies |
| Service role key in the React Native bundle | Complete database bypass -- attacker has god-mode access to all data | Only use anon key client-side; service_role exclusively in Edge Functions |
| No MFA enforcement on sensitive operations | Account takeover leads to journal access | Implement MFA and manually enforce it in RLS policies (Supabase MFA is not deeply integrated -- requires manual RLS enforcement) |
| Unsigned video/audio URLs | Content can be scraped and redistributed; bandwidth theft | Use signed URLs with expiration from your video hosting provider |
| Storing encryption salt alongside encrypted data in the same table without RLS | Attacker who bypasses RLS gets both ciphertext and salt | Separate concerns: salt in users table (with RLS), encrypted content in entries table (with RLS); defense in depth |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Audio interruption not handled gracefully | User's meditation is disrupted by a phone call; audio doesn't resume or resumes at wrong position | Implement interrupt handlers that pause, save position, and resume with a gentle fade-in after interruption ends |
| Bluetooth disconnect kills audio silently | User removes headphones mid-meditation; audio stops with no indication | Detect disconnect event, pause playback, show a gentle notification: "Meditation paused -- headphones disconnected" |
| Assessment feels like a quiz with right/wrong answers | Users feel judged or anxious, opposite of the app's calming intent | Use warm, reflective language; avoid scoring language; frame as "discovering" not "testing"; show no numeric results |
| Forcing permissions at launch (camera, notifications) | iOS rejection risk; user trust erosion; permission fatigue | Request permissions only when the feature is needed, with a clear explanation of why |
| Onboarding explains too much Kabbalah upfront | Non-practitioners feel overwhelmed; practitioners feel patronized | Make educational content optional and progressive; "Learn more" links, not mandatory screens |
| Tree of Life map is visually impressive but functionally confusing | Users don't understand how to navigate or what "filling with color" means | Add subtle affordances: pulsing on available paths, brief tooltip on first visit, clear visual distinction between explored and unexplored |
| Journal entry saved without confirmation | User is unsure if their reflection was saved; anxiety about data loss | Show a clear, gentle save confirmation; consider auto-save with a visible indicator |

## "Looks Done But Isn't" Checklist

- [ ] **Audio playback:** Works in foreground but stops after 3 min in background on Android -- test with screen locked for 45+ minutes
- [ ] **Journal encryption:** Data appears encrypted in the app but is plaintext in Supabase dashboard -- verify by querying the raw table
- [ ] **RLS policies:** Tables have RLS "enabled" but no actual policies defined (default-deny means nothing works, or a permissive policy was added that allows everything) -- test by querying as a different authenticated user
- [ ] **Cross-platform UI:** Looks perfect on iOS but navigation, fonts, or spacing breaks on Android or web -- test on all three platforms before marking any screen "done"
- [ ] **Video playback:** Streams fine on WiFi but buffers endlessly on 3G/4G -- test on throttled connection (Chrome DevTools network throttling for web; real cellular for mobile)
- [ ] **App store metadata:** App runs great but submission is rejected for missing privacy policy link, no Delete Account button, or placeholder content -- do a "reviewer run" on a clean install
- [ ] **Assessment branching:** All paths lead to a result in testing but edge cases (back button, app backgrounded mid-assessment, rapid tapping) cause crashes or wrong results -- test every branch path including interruptions
- [ ] **Secure storage:** `expo-secure-store` works in dev but the item exceeds iOS Keychain's ~4KB limit in production -- verify stored item sizes
- [ ] **Production build:** Everything works in Expo Go / dev build but crashes or behaves differently in the production EAS build -- always test the actual production artifact before submission

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Built on expo-av | HIGH | Full audio/video rewrite. Migration involves replacing `Audio.Sound` with `useAudioPlayer`, `Video` with `VideoView`/`useVideoPlayer`. Every component touching media must change. |
| RLS not enabled, data exposed | CRITICAL | Enable RLS immediately. Audit access logs for unauthorized reads. Notify affected users if journal data was exposed. Rotate all API keys. Consider the data compromised. |
| Encryption key in AsyncStorage | HIGH | Cannot retroactively encrypt already-exposed data. Must implement proper key derivation, re-encrypt all entries with new keys, migrate users through a "set encryption password" flow. |
| SVG performance too low | MEDIUM | Replace SVG with Lottie animation or pre-rendered image + animated overlays. Requires redesigning the Tree of Life asset but not the app architecture. |
| App store rejection | LOW | Fix the specific issue cited in the rejection, resubmit. Typical turnaround is 2-5 days. Use Resolution Center to communicate with reviewers. |
| Background audio broken on Android | MEDIUM | Add foreground service configuration and permissions. Requires a new build (cannot be fixed with OTA update since it involves native config changes). |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| expo-av usage | Phase 1: Foundation | Zero imports from `expo-av` in codebase; only `expo-audio`, `expo-video`, or `react-native-track-player` |
| Android background audio failure | Phase 2: Audio/Video | 45-minute background playback test on real Android device with screen locked |
| Supabase RLS misconfiguration | Phase 1: Foundation | Automated test: authenticated user A cannot read user B's journal entries; no tables without RLS in Supabase dashboard |
| Encryption key management | Phase 2-3: Journal Implementation | Journal content is ciphertext in Supabase dashboard; plaintext only visible in-app to the owning user |
| SVG animation performance | Phase 3: Tree of Life | 60 FPS animation on mid-range Android device (e.g., Pixel 6a or equivalent) |
| App store rejection | Pre-Launch Phase | Successful "reviewer run" checklist pass on clean install; all compliance items present |
| Video hosting architecture | Phase 1-2: Foundation/Media | Signed URLs with expiration; adaptive bitrate streaming verified on throttled connection |
| Cross-platform UI inconsistency | Every Phase | Every screen tested on iOS, Android, and web before marking complete |
| Assessment branching edge cases | Phase 2: Assessment | Every branch path tested including back navigation, interruption, and rapid input |
| Production build divergence | Every Phase | Monthly production build test starting from Phase 2; pre-submission production build test |

## Sources

- [Expo Audio Documentation](https://docs.expo.dev/versions/latest/sdk/audio/)
- [Expo Video Documentation](https://docs.expo.dev/versions/latest/sdk/video/)
- [expo-av Deprecation PR](https://github.com/expo/expo/pull/36020)
- [expo-av Removal Timeline (SDK 54)](https://github.com/expo/expo/issues/37259)
- [Android Background Audio Issue #26216](https://github.com/expo/expo/issues/26216)
- [iOS Background Playback Issue #24484](https://github.com/expo/expo/issues/24484)
- [react-native-track-player](https://github.com/doublesymmetry/react-native-track-player)
- [Supabase RLS Documentation](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase Security Flaw: 170+ Apps Exposed (CVE-2025-48757)](https://byteiota.com/supabase-security-flaw-170-apps-exposed-by-missing-rls/)
- [Row-Level Recklessness: Testing Supabase Security](https://www.precursorsecurity.com/security-blog/row-level-recklessness-testing-supabase-security)
- [Supabase Vault Documentation](https://supabase.com/docs/guides/database/vault)
- [Supabase Shared Responsibility Model](https://supabase.com/docs/guides/deployment/shared-responsibility-model)
- [Zero-Knowledge Health App Encryption Guide](https://www.wellally.tech/blog/build-zero-knowledge-health-app-react-encryption)
- [Building E2E Encrypted Apps with Expo (Nik Graf)](https://gitnation.com/contents/building-end-to-end-encrypted-apps-web-and-react-native)
- [React Native Security Documentation](https://reactnative.dev/docs/security)
- [React Native SVG Animation Performance](https://www.svgai.org/blog/guides/react-native-svg-animation)
- [Salesforce: High Performance Animation in React Native](https://engineering.salesforce.com/experiments-with-high-performance-animation-in-react-native-80a0cb7052b0/)
- [App Store Review Guidelines Checklist (2025)](https://nextnative.dev/blog/app-store-review-guidelines)
- [Apple App Store Rejection Reasons (2025)](https://twinr.dev/blogs/apple-app-store-rejection-reasons-2025/)
- [Expo EAS Build Documentation](https://docs.expo.dev/build/introduction/)
- [Expo EAS Submit Documentation](https://docs.expo.dev/submit/introduction/)
- [Mux React Native Video Integration](https://www.mux.com/docs/guides/monitor-react-native-video)
- [Cloudinary React Native SDK](https://cloudinary.com/documentation/react_native_integration)
- [Supabase RLS Complete Guide 2026](https://vibeappscanner.com/supabase-row-level-security)

---
*Pitfalls research for: Sefiraspace -- Kabbalistic wellness mobile app*
*Researched: 2026-03-11*
