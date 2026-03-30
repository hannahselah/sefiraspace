# Phase 2 Research: Content Model and Assessment

**Researched:** 2026-03-30

## Sefirotic Paths (MVP)

Three paths per the AriZal's ordering, each representing a dynamic between two sefirot:

### Path 1: Chesed & Gevurah — Love & Boundaries
- **Core Dynamic:** The balance between giving and restraint, love and boundaries
- **Chesed (Loving-kindness):** Expansive, generous, open-hearted giving without limit
- **Gevurah (Strength/Discipline):** Boundaries, discernment, knowing when to hold back
- **Who needs this path:** Someone seeking balance between overgiving and self-protection, struggling with boundaries, or feeling pulled between generosity and self-care
- **Practice theme:** Finding the sacred middle ground — yoga that builds both opening and grounding, meditation on balanced giving, journaling about where boundaries serve love

### Path 2: Chochmah & Chesed — Wisdom & Loving-Kindness
- **Core Dynamic:** The flow from intuitive wisdom into compassionate action
- **Chochmah (Wisdom):** Flash of insight, raw intuition, the first spark of knowing
- **Chesed (Loving-kindness):** Translating that knowing into generous, expansive action
- **Who needs this path:** Someone drawn to wisdom traditions and open-hearted connection, seeking to trust their intuition and let it guide compassionate living
- **Practice theme:** Receiving wisdom and letting it flow outward — yoga that opens the heart and quiets the mind, meditation on receptive awareness, journaling about inner knowing

### Path 3: Binah & Gevurah — Understanding & Strength
- **Core Dynamic:** Deep understanding that gives rise to inner strength and discernment
- **Binah (Understanding):** Deep analysis, processing, the womb of comprehension
- **Gevurah (Strength/Discipline):** Channeling understanding into purposeful action and boundaries
- **Who needs this path:** Someone seeking deeper understanding of their patterns, wanting to build inner strength through contemplation, drawn to discernment and clarity
- **Practice theme:** Understanding as power — yoga that builds core strength and stability, meditation on clarity, journaling about patterns and discernment

## Database Design Decisions

### sefirotic_paths table
- Use UUID primary keys (consistent with profiles table)
- Include a `slug` field for URL-friendly path references (e.g., "chesed-gevurah")
- `sefirah_a` and `sefirah_b` as text fields (not FK to a sefirot table — only 3 paths at MVP, normalization adds complexity without value yet)
- `core_dynamic` as a short label (e.g., "Love & Boundaries")
- `description` for the longer educational context
- `display_order` integer for consistent ordering

### path_content table
- FK to sefirotic_paths
- `content_type` enum: 'video', 'audio', 'journal'
- `media_url` nullable — null for placeholders, populated when real content arrives (CONT-04)
- `journal_prompt` nullable — only populated for journal type content
- `duration_seconds` nullable — only for video/audio
- `placeholder` boolean — marks content as placeholder vs. real (for future UI indicators)

### RLS Strategy
- Both tables are read-only for authenticated users (content is not user-specific)
- No INSERT/UPDATE/DELETE policies for regular users
- Seed data is inserted via migration (SECURITY DEFINER context)

## Content Architecture (CONT-04, CONT-05)

Content is structured data in the database, not hardcoded in components. This means:
1. Swapping placeholder media for real recordings = updating a row in `path_content`, no code deploy needed
2. Adding new paths = inserting rows, no code changes
3. Content queries use standard Supabase client, same as all other data

---
*Research for Phase 2, Plan 02-01*
