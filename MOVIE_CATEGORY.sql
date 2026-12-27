-- ═══════════════════════════════════════════════════════════════════
-- 🏷️ КИНОНЫ АНГИЛАЛ: movies хүснэгтэд category багана нэмэх
-- SECURITY_FIX.sql-ийн ДАРАА Supabase SQL Editor дээр ажиллуулна.
-- Дахин ажиллуулахад аюулгүй, одоо байгаа кино устахгүй.
-- ═══════════════════════════════════════════════════════════════════

BEGIN;

ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'Бусад';

-- Ангиллыг бүх хүн уншиж болно (video_url хаалттай хэвээр)
GRANT SELECT (category) ON public.movies TO anon, authenticated;

COMMIT;

-- API шинэ баганыг шууд таних
NOTIFY pgrst, 'reload schema';

-- Шалгах: кино бүр category-тэй гарах ёстой
SELECT title, category FROM public.movies;
