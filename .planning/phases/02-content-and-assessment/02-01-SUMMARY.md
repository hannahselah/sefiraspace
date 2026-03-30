# 02-01 Summary: Sefirotic Paths Data Model and Content Seeding

**Completed:** 2026-03-30
**Duration:** ~15 min

## What Was Built

### Database Migration (`supabase/migrations/00002_sefirotic_paths.sql`)
- **`sefirotic_paths` table:** id, slug, name, sefirah_a, sefirah_b, core_dynamic, description, educational_context, display_order
- **`path_content` table:** id, path_id (FK), content_type (enum: video/audio/journal), title, description, media_url, journal_prompt, duration_seconds, is_placeholder, display_order
- **`user_assessments` table:** id, user_id (FK), path_id (FK), answers (jsonb) — ready for 02-02
- **`content_type` enum:** video | audio | journal
- **RLS:** All three tables have RLS enabled. Paths and content are readable by authenticated users. Assessments are user-scoped (read/insert own only).

### Seed Data (3 paths x 3 content types = 9 entries)
1. **Chesed & Gevurah** — Love & Boundaries (yoga, meditation, journal prompt)
2. **Chochmah & Chesed** — Wisdom & Loving-Kindness (yoga, meditation, journal prompt)
3. **Binah & Gevurah** — Understanding & Strength (yoga, meditation, journal prompt)

All content marked `is_placeholder: true` with `media_url: null`. Swapping in real content = updating rows, no code changes (CONT-04).

### TypeScript Types (`src/types/database.types.ts`)
- Added `sefirotic_paths`, `path_content`, and `user_assessments` table types
- Added `content_type` enum type

### Content API (`src/features/content/api.ts`)
- `fetchPaths()` — all paths ordered by display_order
- `fetchPathBySlug(slug)` — single path lookup
- `fetchPathContent(pathId)` — content for a path
- `fetchPathWithContent(slug)` — path + nested content (single call)
- `fetchAllPathsWithContent()` — all paths with content (browse mode)

### Tests (`src/features/content/__tests__/api.test.ts`)
- 8 tests covering all API functions including error handling

## Requirements Addressed

- **CONT-01:** 3 sefirotic paths defined (Chesed/Gevurah, Chochmah/Chesed, Binah/Gevurah)
- **CONT-04:** Placeholder content architecture supports swap without code changes
- **CONT-05:** Content data managed via structured database, not hardcoded
- **SEC-01:** All new tables have RLS enabled

## Files Created/Modified

- `supabase/migrations/00002_sefirotic_paths.sql` (new)
- `src/types/database.types.ts` (modified)
- `src/features/content/api.ts` (new)
- `src/features/content/__tests__/api.test.ts` (new)
- `.planning/phases/02-content-and-assessment/02-RESEARCH.md` (new)

## Test Results

All 37 tests pass (7 suites). No TypeScript errors in new/modified files.
