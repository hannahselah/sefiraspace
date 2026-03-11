# Feature Research

**Domain:** Mobile wellness/meditation app with Kabbalistic spiritual framework (yoga, meditation, journaling)
**Researched:** 2026-03-11
**Confidence:** MEDIUM-HIGH

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = product feels incomplete or broken.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **User accounts & authentication** | Every wellness app requires identity for saving progress. Users expect sign-up with email/social and biometric login. | MEDIUM | Supabase Auth handles this well. Include Apple Sign-In (required for iOS App Store) and Google Sign-In. |
| **Guided meditation audio player** | Core to any meditation app. Users expect play/pause, scrubber, background audio (plays with screen locked), and timer display. | MEDIUM | Must work with screen locked, handle audio interruptions (calls, other apps), and support AirPlay/Bluetooth. Expo AV or expo-audio handles this. |
| **Yoga video player** | Users expect full-screen video, landscape support, play/pause/scrub, and decent streaming quality. | MEDIUM-HIGH | Video streaming is the most technically demanding table-stakes feature. Requires CDN-backed hosting (Mux, Cloudinary, or Vimeo). Player must handle buffering gracefully. |
| **Onboarding flow** | Headspace and Calm both invest heavily in onboarding. Users expect to understand what the app does and why it matters to them within the first 60 seconds. | LOW-MEDIUM | Sefiraspace needs this more than most -- the Kabbalistic framework requires gentle context-setting. Keep it skippable but compelling. 3-5 screens max. |
| **Personalization quiz/assessment** | Calm and Headspace both ask users about goals at onboarding. Users expect the app to know what they need. Sefiraspace's branching assessment IS this feature. | MEDIUM | The branching-logic assessment directing to sefirotic paths is both table stakes (personalization) and differentiator (Kabbalistic content). Keep it to ~5 questions, feeling intuitive, not clinical. |
| **Practice history / progress tracking** | Every wellness app shows what you've done. Users expect to see completed sessions, dates, and some sense of momentum. | LOW-MEDIUM | Calendar view or simple list. Reflective language per PROJECT.md ("your journey" not "your stats"). Avoid making this feel like a fitness tracker. |
| **Push notifications / reminders** | Calm found 3x retention increase from daily reminders. Users expect gentle nudges. This is the single highest-ROI retention feature in the category. | LOW | Expo Notifications. Let users set time and frequency. Do not over-notify -- one gentle daily reminder is the pattern. |
| **Settings & preferences** | Basic expectations: notification settings, account management, help/support, terms/privacy, logout. | LOW | Standard but required. Include a link to privacy policy prominently given journal encryption. |
| **Offline access (audio)** | Many users meditate in places without reliable internet (retreats, nature, planes). Offline audio playback is expected. | MEDIUM-HIGH | Downloading and caching audio files is technically non-trivial in React Native. Defer video offline for post-MVP but prioritize audio. |
| **Clean, calming UI with dark mode** | Meditation apps set the bar for calm, minimal design. Dark mode is now a standard user expectation (not a nice-to-have), especially for evening meditation sessions. | MEDIUM | The pastel palette described in PROJECT.md works well for light mode. Dark mode adaptation needs careful contrast work -- charcoal backgrounds (not pure black), off-white text, muted versions of pastel accents. |
| **Loading states and graceful error handling** | Buffering spinners, skeleton screens, offline indicators. Users in a meditative mindset are especially intolerant of jarring error states. | LOW | Use gentle loading animations consistent with the calm aesthetic. Never show raw error messages. |
| **Responsive cross-platform experience** | PROJECT.md specifies iOS, Android, and web via Expo. Users expect the app to feel native on each platform. | MEDIUM | Expo handles most of this, but video/audio behavior, safe areas, and navigation patterns differ across platforms. Test early on all three. |

### Differentiators (Competitive Advantage)

Features that set Sefiraspace apart. Not required by the market, but these ARE the product.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Sefirotic path framework** | No other wellness app organizes practices around the Kabbalistic Tree of Life. This is the core differentiator -- users don't just meditate, they explore a wisdom tradition through embodied practice. The assessment-to-path flow is unlike anything in Headspace/Calm/Insight Timer. | HIGH (content), MEDIUM (tech) | The complexity is in the content design (mapping sefirot to practices meaningfully), not the code. Tech-wise, it's a branching quiz + content routing. |
| **Tree of Life journey map** | Sacred geometry visualization that fills with color as paths are explored. This is the visual heart of the app and the primary progress metaphor. Unlike streak counters or progress bars, it's beautiful, spiritually resonant, and unique to this app. | HIGH | Custom SVG/Canvas animation work. This is the hardest UI feature to build and the most important differentiator to get right. Start with a static version, animate incrementally. |
| **Integrated multi-modal practice (yoga + meditation + journaling per path)** | Most apps do one thing: Calm does meditation, Down Dog does yoga, Day One does journaling. Sefiraspace weaves all three into a single thematic path. This mirrors how spiritual traditions actually work -- embodied (yoga), contemplative (meditation), reflective (journaling). | MEDIUM | The technical integration is straightforward (three content types per path). The value is in the curation -- the yoga, meditation, and journaling all speak to the same sefirotic theme. |
| **Private encrypted journaling** | Journal entries as sacred inner reflection, encrypted per-user, never accessible to others. This is both a feature and a trust signal. Most wellness apps with journaling treat it as an afterthought. Sefiraspace treats it as a spiritual practice deserving of absolute privacy. | MEDIUM | Supabase Row-Level Security + client-side encryption. The privacy commitment must be clearly communicated in UI copy, not just technically implemented. |
| **Branching decision-tree assessment** | Unlike Calm/Headspace's simple preference selection, the assessment feels like guided intuition -- each answer narrows meaningfully, mirroring how a teacher might direct a student. | LOW-MEDIUM | Technically simple (conditional logic), experientially distinctive. The content of the questions matters enormously -- they should feel reflective, not clinical. |
| **Eclectic, non-dogmatic spiritual framework** | Drawing from Kaplan, Steinsaltz, Hammer, Gad without aligning to one school. This is unusual -- most spiritual apps align to a single tradition or teacher (Sattva = Art of Living/Vedic, Headspace = Buddhist-influenced). The eclecticism appeals to seekers who resist orthodoxy. | N/A (content) | This is a content and brand differentiator, not a technical feature. It affects tone, educational copy, and how traditions are credited. |
| **Browse mode (skip assessment)** | Lets experienced practitioners go directly to any path. Respects user autonomy and avoids the "quiz fatigue" problem. Many personalization-heavy apps force the funnel every time. | LOW | Simple navigation alternative to the assessment flow. Important for repeat users and those who already know what they want. |
| **Reflective language throughout** | "Your journey" not "your streak." "Paths explored" not "sessions completed." The entire UX vocabulary reinforces that this is spiritual practice, not productivity optimization. | LOW | Affects every piece of copy in the app. Define a voice guide early and apply consistently. This is low-complexity but high-impact for brand differentiation. |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems for this specific product.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| **Social/community features** | Community builds retention. Insight Timer's community drives engagement. | For a Kabbalistic app emphasizing private inner work, social features risk turning sacred practice into performance. Community features need extremely careful design to avoid toxicity and spiritual bypassing. The PROJECT.md correctly defers this. | Keep journaling private. If community is explored later, consider anonymous shared intentions or group practice timers (never shared journal content). |
| **AI-generated meditation content** | AI personalization is trending. Headspace is exploring AI-generated sessions. | AI-generated spiritual content risks incoherence with Kabbalistic tradition and undermines the creator's authority as a certified teacher. The content's value comes from human curation grounded in study and practice. | Creator-authored content with metadata-driven personalization (the assessment routes to the right content; the content itself is human-made). |
| **Gamification (streaks, badges, leaderboards)** | Proven retention driver. Insight Timer's gamification yields 16% day-30 retention. | Streaks and badges create anxiety and goal-fixation -- antithetical to spiritual practice rooted in presence. "I broke my streak" guilt is documented in meditation app research. The Tree of Life map already provides progress visualization without streak pressure. | The Tree of Life filling with color IS the progress system. It celebrates exploration without punishing gaps. Optional gentle reminders instead of streaks. |
| **Extensive content library (100+ meditations)** | Calm has 800+, Insight Timer has 130,000+ free meditations. Users might expect volume. | Sefiraspace is not a content marketplace. 3 paths x 3 practice types = 9 pieces of curated content at MVP. The value is depth and intentional curation, not breadth. Chasing content volume would require sourcing from outside the creator's expertise and dilute the Kabbalistic coherence. | Grow content deliberately along the path expansion roadmap (3 paths -> 32 paths over time). Each addition is curated, not commodity. |
| **Mood tracking / emotional analytics** | Table stakes in many wellness apps. Calm asks for daily mood. | Mood tracking implies an extractive relationship with the user's emotional state. Sefiraspace's journaling is the reflective practice -- turning it into mood data points undermines the sacredness. Also adds significant complexity (data visualization, trend analysis). | The journal IS the reflection tool. Let users notice their own patterns through re-reading, not through algorithmically generated mood graphs. |
| **Sleep stories / sleep-focused content** | Calm's biggest revenue driver. Many users come to meditation apps for sleep. | Scope creep into a solved space (Calm dominates sleep). Sleep content doesn't align with the Kabbalistic path framework. Building it dilutes the brand promise. | Keep scope tight. If users want sleep content, they have Calm. Sefiraspace serves a different need. The meditation audio may naturally support sleep, but don't market or design for it. |
| **Subscription paywall with free trial** | Industry standard monetization. Headspace at $12.99/mo, Calm at $14.99/mo. | Premature for MVP. A paywall before product-market fit means you're measuring willingness-to-pay before you've confirmed value. Also, spiritual content behind a paywall creates friction with the "wisdom should be accessible" ethos common in this space. | Launch free (or with a generous free tier). Validate engagement and retention first. Monetization is a v2+ concern. If you do paywall, the assessment and some content should remain free. |
| **Wearable integration (Apple Watch, Fitbit)** | Growing expectation in wellness apps. Apple Health integration is increasingly common. | Significant development complexity for an MVP. Each wearable platform is a separate integration. The practice types (yoga video, guided audio, journaling) don't benefit much from wrist-based interaction. | Defer entirely to post-MVP. If added later, start with Apple Health mindful minutes logging only (simplest integration). |
| **Real-time video/audio calling with teachers** | Some spiritual apps offer mentoring or live sessions. | Massive infrastructure cost and complexity (WebRTC, scheduling, availability). The creator is a single person -- live availability doesn't scale. | Pre-recorded content from the creator. If live interaction is desired later, consider scheduled live-stream events (one-to-many) rather than one-to-one. |

## Feature Dependencies

```
[User Authentication]
    |
    +--requires--> [Onboarding Flow]
    |                  |
    |                  +--leads-to--> [Assessment Quiz]
    |                                     |
    |                                     +--routes-to--> [Sefirotic Path Content]
    |                                                          |
    |                                                          +--contains--> [Yoga Video Player]
    |                                                          +--contains--> [Meditation Audio Player]
    |                                                          +--contains--> [Journaling Interface]
    |
    +--requires--> [Practice History]
    |                  |
    |                  +--visualized-by--> [Tree of Life Journey Map]
    |
    +--requires--> [Journal Storage (Encrypted)]
    |
    +--requires--> [Push Notifications / Reminders]

[Browse Mode] --alternative-to--> [Assessment Quiz]
              --routes-to--> [Sefirotic Path Content]

[Audio/Video Hosting Infrastructure]
    +--required-by--> [Yoga Video Player]
    +--required-by--> [Meditation Audio Player]
    +--required-by--> [Offline Audio Access]

[Content Management Approach]
    +--required-by--> [Sefirotic Path Content]
    +--enables--> [Placeholder-to-Real Content Swap]
```

### Dependency Notes

- **Authentication must come first:** Every personalized feature (journal, history, progress) depends on knowing who the user is.
- **Audio/video infrastructure is a blocking decision:** The choice of Mux vs Cloudinary vs Vimeo affects the video player implementation, offline caching strategy, and content management workflow. This must be decided before building media playback.
- **Assessment and Browse Mode are parallel entry points:** Both route to the same path content. Build the content display layer first, then both entry points can connect to it.
- **Tree of Life visualization depends on practice history:** The map fills based on which paths have been explored, so the history tracking system must exist first. The visualization can start simple (static with color states) and be enhanced later.
- **Encrypted journaling depends on auth + storage architecture:** The encryption scheme (client-side vs server-side, key management) must be designed alongside the auth system, not bolted on after.
- **Push notifications are independent but retention-critical:** Can be added any time after auth exists. Given the 3x retention impact Calm documented, prioritize this for early post-core implementation.

## MVP Definition

### Launch With (v1)

Minimum viable product -- what's needed to validate that users will engage with Kabbalistic wellness content.

- [ ] **User authentication** (email + Apple Sign-In + Google Sign-In) -- required for personalization and journal storage
- [ ] **Onboarding flow** (3-5 skippable screens) -- sets context for what sefirot are and why this app exists
- [ ] **Branching assessment** (~5 questions, directs to 1 of 3 paths) -- the core product mechanic
- [ ] **3 sefirotic path screens** with yoga video, meditation audio, journaling prompt -- the actual content experience
- [ ] **Yoga video player** (streaming, basic controls) -- plays path-specific video content
- [ ] **Meditation audio player** (background playback, basic controls) -- plays path-specific guided audio
- [ ] **Journaling interface** with encrypted cloud storage -- write, save, re-read entries per path
- [ ] **Practice history** (simple list of completed sessions) -- lets users see what they've done
- [ ] **Browse mode** (direct path access without assessment) -- respects user autonomy, enables repeat visits
- [ ] **Settings** (account, notifications, privacy info) -- basic app infrastructure
- [ ] **Placeholder content support** -- architecture that lets real recordings replace placeholders seamlessly

### Add After Validation (v1.x)

Features to add once core engagement is confirmed (users complete assessment, do practices, write journal entries).

- [ ] **Tree of Life journey map** (static version first, animated later) -- add when there are enough paths explored to make the visualization meaningful. Trigger: users returning and completing multiple paths.
- [ ] **Push notification reminders** -- add immediately after launch if retention data supports it (it will). This is the highest-ROI feature for retention.
- [ ] **Offline audio downloads** -- add when user feedback indicates demand (users practicing without internet). Trigger: support requests about offline access.
- [ ] **Dark mode** -- add when the light-mode design is stable. Requires careful palette adaptation.
- [ ] **Additional sefirotic paths** (expanding from 3 toward 32) -- add as creator produces content. Each path = 1 yoga video + 1 meditation audio + 1 journaling prompt.
- [ ] **Rotating journal prompts** (multiple prompts per path) -- add when users revisit paths and need fresh reflection angles.

### Future Consideration (v2+)

Features to defer until product-market fit is established.

- [ ] **Jewish calendar / Omer integration** -- connecting practice to liturgical time. Requires significant content planning and calendar logic.
- [ ] **Individual sefirot as standalone spaces** -- expanding from paths (pairs) to individual attributes. Major content and architecture expansion.
- [ ] **Recommendations based on practice history** -- gentle suggestions like "you've explored Chesed & Gevurah; consider Chochmah & Chesed." Requires more paths to be meaningful.
- [ ] **Acts of service suggestions** -- extending practice from inner work to outer action. Content-heavy.
- [ ] **Community features** -- if designed, should be anonymous shared intentions or group practice, never shared journals.
- [ ] **Monetization (subscription)** -- only after retention and engagement validate the product.
- [ ] **Wearable integration** -- Apple Health mindful minutes as simplest starting point.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| User authentication | HIGH | MEDIUM | P1 |
| Onboarding flow | HIGH | LOW | P1 |
| Branching assessment | HIGH | MEDIUM | P1 |
| Sefirotic path content screens | HIGH | MEDIUM | P1 |
| Meditation audio player | HIGH | MEDIUM | P1 |
| Yoga video player | HIGH | HIGH | P1 |
| Journaling interface (encrypted) | HIGH | MEDIUM | P1 |
| Practice history (simple) | MEDIUM | LOW | P1 |
| Browse mode | MEDIUM | LOW | P1 |
| Placeholder content architecture | HIGH | LOW | P1 |
| Settings & preferences | MEDIUM | LOW | P1 |
| Push notification reminders | HIGH | LOW | P2 |
| Tree of Life journey map | HIGH | HIGH | P2 |
| Dark mode | MEDIUM | MEDIUM | P2 |
| Offline audio downloads | MEDIUM | HIGH | P2 |
| Additional paths (4-10) | HIGH | LOW (tech), HIGH (content) | P2 |
| Rotating journal prompts | MEDIUM | LOW | P2 |
| Calendar/Omer integration | MEDIUM | HIGH | P3 |
| Individual sefirot spaces | MEDIUM | HIGH | P3 |
| History-based recommendations | LOW | MEDIUM | P3 |
| Community features | LOW | HIGH | P3 |
| Subscription monetization | HIGH (business) | MEDIUM | P3 |

**Priority key:**
- P1: Must have for launch -- validates the core concept
- P2: Should have, add when engagement confirms demand
- P3: Nice to have, future consideration after product-market fit

## Competitor Feature Analysis

| Feature | Headspace | Calm | Insight Timer | Sattva (Vedic) | Sefiraspace (planned) |
|---------|-----------|------|---------------|-----------------|----------------------|
| Guided meditation | 500+ sessions, structured courses | 800+ sessions, mood-based | 130,000+ free from thousands of teachers | 100+ Vedic meditations with mantras | 3 path-specific guided meditations (MVP) |
| Yoga/movement | Mindful movement videos | Limited stretching content | Some yoga content via teachers | Daily yoga included | 3 path-specific yoga videos (MVP) |
| Journaling | Not a core feature | Gratitude journaling, mood logging | Not a core feature | Not a core feature | Core feature -- encrypted, path-themed, spiritually framed |
| Assessment/personalization | Mood check-in, goal selection at onboarding | Mood logging for daily recommendations | None (browse-based) | Goal/preference setting | Branching decision-tree assessment directing to sefirotic paths |
| Progress visualization | Streaks, badges, progress bars | Streaks, calendar, milestones | Streaks, badges, leaderboards, meditation minutes | Streaks, trophies, challenges | Tree of Life sacred geometry map (v1.x) |
| Spiritual framework | Buddhist-influenced (secular presentation) | Secular/none | Multi-tradition (teacher-dependent) | Vedic/Hindu (Art of Living) | Kabbalistic (eclectic, non-dogmatic) |
| Content model | Subscription ($12.99/mo) | Subscription ($14.99/mo) | Freemium (massive free library) | Subscription ($12.99/mo) | Free at MVP, monetization TBD |
| Community | Limited | Limited | Strong (live events, groups, global timer) | Groups, challenges, live events | None at MVP (intentionally) |
| Privacy emphasis | Standard | Standard | Standard | Standard | Core differentiator -- encrypted journals, privacy as spiritual value |
| Multi-modal integration | Meditation + movement + sleep (separate) | Meditation + sleep stories (separate) | Meditation + yoga (separate teachers) | Meditation + yoga + mantras | Yoga + meditation + journaling unified per path |

### Key Competitive Insights

1. **No direct competitor exists.** There is no Kabbalistic wellness app combining yoga, meditation, and journaling. The closest analog is Sattva (Vedic tradition), but it lacks journaling integration and the path-based framework.

2. **The content volume gap is not a weakness -- it's a positioning choice.** Sefiraspace competes on depth and curation, not breadth. 9 pieces of deeply curated content (3 paths x 3 types) aligned to a spiritual framework is more coherent than 800 disconnected sessions.

3. **Journaling as a spiritual practice is an underserved niche.** Major meditation apps treat journaling as an add-on (mood logging). Sefiraspace treats it as a core practice modality equal to meditation and yoga, with the privacy architecture to match.

4. **The assessment-to-path flow is genuinely novel.** No major meditation app uses a branching decision tree that routes to thematically unified multi-modal content. Headspace and Calm personalize *within* a large library; Sefiraspace personalizes *which curated path* you receive.

5. **The biggest risk is not competition -- it's retention with limited content.** With only 3 paths at MVP, users who complete all paths have nothing new to explore. The content expansion roadmap (toward 32 paths) is the long-term retention strategy.

## Sources

- [Best Meditation Apps Features Comparison 2025 - The Mindfulness App](https://www.themindfulnessapp.com/articles/best-meditation-apps-features-comparison-2025)
- [Top Meditation Apps Compared 2026 - GadgetsHall](https://www.gadgetshall.com/top-meditation-apps-compared/)
- [Meditation App Development 2026 - TactionSoft](https://www.tactionsoft.com/blog/meditation-app-development/)
- [21 Best Mental Health App Features for 2026 - Appinventiv](https://appinventiv.com/blog/mental-health-app-features/)
- [Calm Increased Retention 3X with Product Intelligence - Amplitude](https://amplitude.com/blog/calm-increased-retention-amplitude)
- [User Retention Gamification Examples - StriveCloud](https://www.strivecloud.io/blog/user-retention-examples)
- [Sattva Meditations & Mantras - App Store](https://apps.apple.com/us/app/sattva-meditations-mantras/id930904592)
- [Sattva Meditation App - Sattva.life](https://www.sattva.life/)
- [Calm's New User Experience - Appcues](https://goodux.appcues.com/blog/calm-app-new-user-experience)
- [Headspace vs Calm Comparison - HaloMentalHealth](https://halomentalhealth.com/b/calm-vs-headspace)
- [Insight Timer Review - ChoosingTherapy](https://www.choosingtherapy.com/insight-timer-review/)
- [Spiritual Wellness Apps Market to Rise at 14.66% CAGR - TowardsHealthcare](https://www.towardshealthcare.com/insights/spiritual-wellness-apps-market-sizing)
- [Meditation Apps Engagement - PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6785720/)
- [Psalmlog Christian Journaling App Features](https://psalmlog.com/blog/what-makes-a-great-christian-journaling-app-features-every-believer-should-know/)
- [Inclusive Dark Mode Design - Smashing Magazine](https://www.smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)
- [Best Yoga Apps 2025 - HeyWellness](https://heywellness.com/yoga-apps)
- [Apps for Spiritual Wellbeing - University of La Verne](https://laverne.edu/chaplain/apps-for-spiritual-wellbeing/)
- [Daniel Raphael Silverstein Jewish Meditation](https://danielraphaelsilverstein.com/jewish-meditation/)

---
*Feature research for: Mobile wellness/meditation app with Kabbalistic spiritual framework*
*Researched: 2026-03-11*
