-- Supporting indexes for Academy foreign keys.
-- Keeps referenced-row checks and course/lesson maintenance efficient.
-- Safe to re-run: every index is created only when absent.

CREATE INDEX IF NOT EXISTS academy_certificates_course_id_idx
 ON app_private.academy_certificates (course_id);

CREATE INDEX IF NOT EXISTS academy_bookmarks_course_id_idx
 ON public.academy_bookmarks (course_id);

CREATE INDEX IF NOT EXISTS academy_bookmarks_lesson_id_idx
 ON public.academy_bookmarks (lesson_id);

CREATE INDEX IF NOT EXISTS academy_notes_course_id_idx
 ON public.academy_notes (course_id);

CREATE INDEX IF NOT EXISTS academy_notes_lesson_id_idx
 ON public.academy_notes (lesson_id);
