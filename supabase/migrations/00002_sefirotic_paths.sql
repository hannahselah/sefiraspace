-- Phase 2: Sefirotic paths and content tables
-- Creates the content model for 3 MVP sefirotic paths with placeholder content
-- CONT-01: 3 sefirotic paths (Chesed/Gevurah, Chochmah/Chesed, Binah/Gevurah)
-- CONT-04: Placeholder media swappable without code changes
-- CONT-05: Content managed via structured data, not hardcoded
-- SEC-01: All tables have RLS enabled

-- =============================================================================
-- Content type enum
-- =============================================================================
CREATE TYPE public.content_type AS ENUM ('video', 'audio', 'journal');

-- =============================================================================
-- Sefirotic paths table
-- =============================================================================
CREATE TABLE public.sefirotic_paths (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  sefirah_a TEXT NOT NULL,
  sefirah_b TEXT NOT NULL,
  core_dynamic TEXT NOT NULL,
  description TEXT NOT NULL,
  educational_context TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.sefirotic_paths ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read paths"
  ON public.sefirotic_paths FOR SELECT
  USING ((select auth.uid()) IS NOT NULL);

-- =============================================================================
-- Path content table
-- =============================================================================
CREATE TABLE public.path_content (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  path_id UUID NOT NULL REFERENCES public.sefirotic_paths(id) ON DELETE CASCADE,
  content_type public.content_type NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  media_url TEXT,
  journal_prompt TEXT,
  duration_seconds INTEGER,
  is_placeholder BOOLEAN DEFAULT TRUE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.path_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read content"
  ON public.path_content FOR SELECT
  USING ((select auth.uid()) IS NOT NULL);

-- =============================================================================
-- User assessments table (needed for assessment results in 02-02)
-- =============================================================================
CREATE TABLE public.user_assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  path_id UUID NOT NULL REFERENCES public.sefirotic_paths(id) ON DELETE CASCADE,
  answers JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own assessments"
  ON public.user_assessments FOR SELECT
  USING ((select auth.uid()) = user_id);

CREATE POLICY "Users can insert own assessments"
  ON public.user_assessments FOR INSERT
  WITH CHECK ((select auth.uid()) = user_id);

-- =============================================================================
-- Seed data: 3 sefirotic paths
-- =============================================================================
INSERT INTO public.sefirotic_paths (slug, name, sefirah_a, sefirah_b, core_dynamic, description, educational_context, display_order)
VALUES
  (
    'chesed-gevurah',
    'Chesed & Gevurah',
    'Chesed',
    'Gevurah',
    'Love & Boundaries',
    'The sacred balance between giving and restraint. This path explores the dance between open-hearted love and the strength to set boundaries — finding the place where generosity and self-care meet.',
    'Chesed (חסד) is loving-kindness — the boundless desire to give, to expand, to pour love into the world without limit. Gevurah (גבורה) is strength and discipline — the wisdom to hold back, to set boundaries, to channel energy with purpose. Together, they form the heartbeat of balanced living. The Kabbalistic tradition teaches that neither can exist in fullness without the other: love without boundaries becomes indulgent, and boundaries without love become rigid.',
    1
  ),
  (
    'chochmah-chesed',
    'Chochmah & Chesed',
    'Chochmah',
    'Chesed',
    'Wisdom & Loving-Kindness',
    'The flow from intuitive wisdom into compassionate action. This path invites you to trust the quiet knowing within you and let it guide you toward open-hearted connection with the world.',
    'Chochmah (חכמה) is wisdom — not learned knowledge, but the flash of intuitive insight, the first spark of understanding that arrives before words. Chesed (חסד) is loving-kindness — the generous impulse to share, to give, to connect. On this path, wisdom flows naturally into compassion. Aryeh Kaplan describes Chochmah as the "lightning flash" of divine inspiration; when received with an open heart, it becomes the seed of all loving action.',
    2
  ),
  (
    'binah-gevurah',
    'Binah & Gevurah',
    'Binah',
    'Gevurah',
    'Understanding & Strength',
    'Deep understanding that gives rise to inner strength and clarity. This path is for those drawn to contemplation — seeking to understand their patterns and channel that understanding into purposeful, discerning action.',
    'Binah (בינה) is understanding — the deep, contemplative processing that takes raw insight and gives it form and meaning. Gevurah (גבורה) is strength and discernment — the capacity to act with precision and purpose. Together, they represent the power of clarity: when you truly understand something, you find the strength to act on it. The Steinsaltz tradition emphasizes Binah as the "womb of comprehension" — the place where understanding gestates before emerging as purposeful action.',
    3
  );

-- =============================================================================
-- Seed data: Content for each path (3 types x 3 paths = 9 entries)
-- =============================================================================

-- Chesed & Gevurah content
INSERT INTO public.path_content (path_id, content_type, title, description, journal_prompt, duration_seconds, is_placeholder, display_order)
VALUES
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chesed-gevurah'),
    'video',
    'Balancing Give & Receive',
    'A gentle yoga practice exploring the dynamic between opening and grounding. Heart openers meet strong standing poses, inviting you to find your balance between giving and holding.',
    NULL,
    1800,
    TRUE,
    1
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chesed-gevurah'),
    'audio',
    'The Heart''s Boundaries',
    'A guided meditation on the sacred space where love meets strength. You''ll be invited to sense where your heart opens freely and where it wisely draws a line.',
    NULL,
    900,
    TRUE,
    2
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chesed-gevurah'),
    'journal',
    'Reflect on Love & Boundaries',
    'A journaling prompt to explore where boundaries serve your deepest love.',
    'Where in your life right now is love asking you to set a boundary — or a boundary asking you to let more love in? Write about what comes up without judgment.',
    NULL,
    TRUE,
    3
  );

-- Chochmah & Chesed content
INSERT INTO public.path_content (path_id, content_type, title, description, journal_prompt, duration_seconds, is_placeholder, display_order)
VALUES
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chochmah-chesed'),
    'video',
    'Opening to Wisdom',
    'A flowing yoga practice designed to quiet the mind and open the heart. Gentle inversions and heart openers create space for intuitive knowing to arise.',
    NULL,
    1800,
    TRUE,
    1
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chochmah-chesed'),
    'audio',
    'The Quiet Knowing',
    'A guided meditation on receptive awareness. You''ll be invited to listen beneath your thoughts — to the quiet wisdom that speaks before words form.',
    NULL,
    900,
    TRUE,
    2
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'chochmah-chesed'),
    'journal',
    'Reflect on Wisdom & Heart',
    'A journaling prompt to explore the connection between your inner knowing and your capacity to give.',
    'Think of a moment when you just knew something — a flash of clarity, an intuition that proved true. What did you do with that knowing? How might trusting your inner wisdom more deeply change how you show up for others?',
    NULL,
    TRUE,
    3
  );

-- Binah & Gevurah content
INSERT INTO public.path_content (path_id, content_type, title, description, journal_prompt, duration_seconds, is_placeholder, display_order)
VALUES
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'binah-gevurah'),
    'video',
    'Strength Through Stillness',
    'A grounding yoga practice building core strength and stability. Slow, deliberate movements invite you to find power in presence and precision in each pose.',
    NULL,
    1800,
    TRUE,
    1
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'binah-gevurah'),
    'audio',
    'Clarity & Discernment',
    'A guided meditation on seeing clearly. You''ll be invited to examine a pattern in your life with compassionate curiosity — understanding it deeply, then finding the strength to respond with intention.',
    NULL,
    900,
    TRUE,
    2
  ),
  (
    (SELECT id FROM public.sefirotic_paths WHERE slug = 'binah-gevurah'),
    'journal',
    'Reflect on Understanding & Strength',
    'A journaling prompt to explore how understanding transforms into purposeful action.',
    'What pattern in your life are you beginning to understand more deeply? As that understanding grows, what strength is it asking you to find? Write about what clarity is emerging.',
    NULL,
    TRUE,
    3
  );
