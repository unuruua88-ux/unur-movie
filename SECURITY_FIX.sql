-- ═══════════════════════════════════════════════════════════════════
-- 🔒 АЮУЛГҮЙ БАЙДЛЫН ЗАСВАР: users RLS + түгжээтэй киноны линк
-- COMPLETE_SETUP.sql-ийн ДАРАА Supabase SQL Editor дээр ажиллуулна.
-- Дахин ажиллуулахад аюулгүй.
--
-- ⚠️ COMPLETE_SETUP.sql-г дахин ажиллуулбал RLS буцаад унтарна.
--    Тэр үед энэ файлыг бас дахин ажиллуулаарай.
-- ═══════════════════════════════════════════════════════════════════

BEGIN;

-- 1. Одоо нэвтэрсэн хүн админ мөн үү?
-- SECURITY DEFINER: функц RLS-ийг тойрч уншдаг тул
-- policy доторх infinite recursion үүсэхгүй.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.users
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- 2. get_user_role: зөвхөн ӨӨРИЙН эрхийг буцаана
CREATE OR REPLACE FUNCTION public.get_user_role(user_id UUID)
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE(
    (SELECT u.role FROM public.users u
     WHERE u.id = $1 AND u.id = auth.uid()),
    'user'
  );
$$;

REVOKE ALL ON FUNCTION public.get_user_role(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_user_role(UUID) TO authenticated;

-- 3. Бүртгэлийн trigger функцийн search_path-г тогтоох
ALTER FUNCTION public.handle_new_user() SET search_path = '';

-- 4. RLS асаах
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- 5. Хүснэгтийн эрхийг хамгийн бага болгох
-- Шинэ мөрийг зөвхөн trigger нэмнэ. Зөвхөн role баганыг засаж болно.
REVOKE ALL ON public.users FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.users TO authenticated;
GRANT UPDATE (role) ON public.users TO authenticated;

-- 6. Policies
DROP POLICY IF EXISTS "users_select_own_or_admin" ON public.users;
CREATE POLICY "users_select_own_or_admin" ON public.users
  FOR SELECT TO authenticated
  USING (id = (SELECT auth.uid()) OR (SELECT public.is_admin()));

DROP POLICY IF EXISTS "users_update_admin" ON public.users;
CREATE POLICY "users_update_admin" ON public.users
  FOR UPDATE TO authenticated
  USING ((SELECT public.is_admin()))
  WITH CHECK ((SELECT public.is_admin()));

-- 7. Киноны линк (video_url) хамгаалах
-- video_url-ийг хүснэгтээс шууд унших боломжгүй, бусад баганыг болно.
-- ⚠️ movies-д шинэ багана нэмбэл доорх SELECT жагсаалтад бас нэмнэ.
ALTER TABLE public.movies
  ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'Бусад';
REVOKE ALL ON public.movies FROM PUBLIC, anon, authenticated;
GRANT SELECT (id, title, description, thumbnail_url, is_locked, created_at, category)
  ON public.movies TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.movies TO authenticated;

-- Линкийг зөвхөн эрхтэй хүнд буцаана, эрхгүй бол NULL
CREATE OR REPLACE FUNCTION public.get_movie_video_url(movie_id UUID)
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT m.video_url
  FROM public.movies m
  WHERE m.id = $1
    AND auth.uid() IS NOT NULL
    AND (
      m.is_locked IS FALSE
      OR EXISTS (
        SELECT 1 FROM public.users u
        WHERE u.id = auth.uid() AND u.role IN ('admin', 'member')
      )
    );
$$;

REVOKE ALL ON FUNCTION public.get_movie_video_url(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_movie_video_url(UUID) TO authenticated;

COMMIT;

-- Шалгах: rls_enabled = true гарах ёстой
SELECT relname AS table_name, relrowsecurity AS rls_enabled
FROM pg_class
WHERE oid = 'public.users'::regclass;
