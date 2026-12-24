
-- ==========================================
-- SMART KELAS: FACE RECOGNITION
-- ==========================================

-- 1. Pastikan pgvector aktif
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Tabel penyimpanan face embedding dosen
CREATE TABLE IF NOT EXISTS public.face_embeddings (
    id_face UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    id_dosen UUID NOT NULL
        REFERENCES public.dosen(id_dosen)
        ON DELETE CASCADE,

    embedding VECTOR(128) NOT NULL,

    model_name TEXT NOT NULL DEFAULT 'SFace',

    label TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Index untuk pencarian berdasarkan dosen
CREATE INDEX IF NOT EXISTS idx_face_embeddings_dosen
ON public.face_embeddings (id_dosen);

-- 4. Index untuk pencocokan cosine distance
CREATE INDEX IF NOT EXISTS idx_face_embeddings_vector
ON public.face_embeddings
USING hnsw (embedding vector_cosine_ops);

-- 5. Aktifkan Row Level Security
ALTER TABLE public.face_embeddings
ENABLE ROW LEVEL SECURITY;
