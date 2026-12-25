-- Commentaires anonymes pour l'app mobile (pas de compte)
-- À exécuter dans Supabase SQL Editor.

ALTER TABLE public.commentaries ALTER COLUMN author_id DROP NOT NULL;
ALTER TABLE public.commentaries ADD COLUMN IF NOT EXISTS author_name text;
ALTER TABLE public.commentaries ADD COLUMN IF NOT EXISTS device_id   text;
ALTER TABLE public.commentaries ADD COLUMN IF NOT EXISTS source      text DEFAULT 'web';

CREATE INDEX IF NOT EXISTS idx_commentaries_device ON public.commentaries(device_id, created_at DESC);

-- Index pour la synchro delta
CREATE INDEX IF NOT EXISTS idx_articles_updated_at      ON public.articles(updated_at, id);
CREATE INDEX IF NOT EXISTS idx_codes_updated_at         ON public.codes(updated_at, id);
CREATE INDEX IF NOT EXISTS idx_jurisprudence_updated_at ON public.jurisprudence(updated_at, id);
CREATE INDEX IF NOT EXISTS idx_sections_updated_at      ON public.sections(updated_at, id);

-- Signalements : colonne device_id pour limiter les abus
ALTER TABLE public.article_reports ADD COLUMN IF NOT EXISTS device_id text;
