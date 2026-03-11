# Sefiraspace

## What This Is

Sefiraspace is a mobile-first wellness app rooted in Kabbalistic wisdom that guides users toward self-awareness and growth through the sefirot — the ten divine attributes from Jewish mystical tradition. Rather than a study tool, it's an experiential self-care companion: users take a short assessment, receive a sefirotic path (the dynamic relationship between two sefirot), and engage with yoga, meditation, and journaling practices tailored to that path. The app draws eclectically from multiple Kabbalistic traditions (Aryeh Kaplan, Adin Steinsaltz, Jill Hammer, Irene Gad) without dogmatic alignment.

## Core Value

Users can discover which sefirotic path they need in this moment and immediately engage with embodied practices (yoga, meditation, journaling) on that path — the app meets them where they are and directs them toward what they need.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Self-assessment quiz (branching logic, ~5 questions) directing users to one of 3 sefirotic paths
- [ ] Practice spaces per path: yoga video, meditation audio, journaling prompt
- [ ] User accounts with secure authentication
- [ ] Journal entries stored encrypted in cloud (Supabase), private per-user, synced across devices
- [ ] Tree of Life journey map — sacred geometry visualization that fills with color as paths are explored
- [ ] Practice history with reflective language
- [ ] Browse mode — direct access to any path without taking the assessment
- [ ] Onboarding flow with optional introduction to sefirot/paths concept
- [ ] Content management approach supporting placeholder content now, real recordings later
- [ ] Cross-platform deployment: iOS, Android, and web via Expo

### Out of Scope

- Jewish calendar / Omer integration — post-MVP (v2)
- Community features — future consideration, needs careful design
- Individual sefirot as standalone spaces — long-term vision
- Rotating journal prompts — v2 (MVP has one prompt per path)
- Acts of service suggestions — v2
- Recommendations based on practice history — v2 (gentle suggestions)
- Paths beyond the initial 3 — v2+ (scaling toward all 32)

## Context

**Sefirotic Paths (MVP — 3 paths, per the AriZal's ordering):**

| Path | Sefirot | Core Dynamic |
|------|---------|--------------|
| Path 1 | Chesed & Gevurah | Love & Boundaries / Giving & Restraint |
| Path 2 | Chochmah & Chesed | Wisdom & Loving-Kindness |
| Path 3 | Binah & Gevurah | Understanding & Strength / Discernment |

**Content per path:** 1 yoga video (20-45 min), 1 guided meditation audio, 1 journaling prompt. All content is creator-authored. MVP launches with placeholder content; real recordings swapped in later.

**Assessment logic:** Branching/decision-tree style — each answer narrows the result rather than accumulating scores. Feels intuitive and guided, not like a quiz with right/wrong answers.

**Design direction:** Clean, modern, calming. Pastel palette (soft lavenders, gentle teals, warm golds). Subtle sacred geometry motifs. Feels like a meditation/self-care app, not a religious study tool. Typography is clean and readable. The Tree of Life map is the central visual — sacred geometry diagram that fills with color/light as users explore paths.

**Target audience:** People interested in Jewish spirituality, Kabbalah, yoga, meditation, or holistic wellness — from total newcomers to seasoned practitioners. Educational content is smoothly integrated and optional, never feels like homework.

**Privacy philosophy:** Journal entries are the user's innermost reflections. Absolute privacy is non-negotiable. Stored encrypted per-user in Supabase, never accessible to others.

**Creator background:** Certified yoga teacher with deep personal grounding in Kabbalistic study. All yoga, meditation, and reflective content is original.

## Constraints

- **Tech stack**: React Native + Expo + Supabase — chosen for cross-platform deployment and AI-assisted maintainability
- **Platform**: iOS, Android, and web simultaneously via Expo
- **Content**: Placeholder content for MVP; real recordings added when ready
- **Video/Audio hosting**: Decision needed early — evaluating Vimeo, Cloudinary, or Mux for seamless in-app streaming
- **Privacy**: Journal entries must be encrypted per-user, never shared, never visible to others

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React Native + Expo + Supabase | Cross-platform from day one, AI-assisted development friendly, creator can maintain | — Pending |
| Branching logic for assessment | Feels more intuitive and guided than weighted scoring; mirrors the experiential nature of the app | — Pending |
| Sacred geometry Tree of Life visualization | Aligns with design philosophy; clean geometric approach that fills with color as paths are explored | — Pending |
| Cloud + encrypted journal storage | Balances privacy (encrypted per-user) with practicality (backup, cross-device sync) | — Pending |
| Placeholder content for MVP | Lets us build and test the full experience without waiting for recordings | — Pending |
| Video/audio hosting provider | TBD — evaluate Vimeo, Cloudinary, Mux early as it affects architecture | — Pending |

---
*Last updated: 2026-03-11 after initialization*
