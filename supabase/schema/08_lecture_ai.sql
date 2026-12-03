
-- ============================================
-- 1. TABEL ARSIP MATERI KULIAH
-- ============================================

CREATE TABLE IF NOT EXISTS lecture_archives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    lecture_id UUID NOT NULL UNIQUE
        REFERENCES pertemuan_kuliah(id_pertemuan)
        ON DELETE RESTRICT,

    course_name TEXT,
    transkrip TEXT NOT NULL,
    segmen_transkrip JSONB DEFAULT '[]'::jsonb,
    ringkasan JSONB NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- ============================================
-- 2. TABEL VECTOR EMBEDDING (PGVECTOR)
-- ============================================

CREATE TABLE IF NOT EXISTS lecture_chunks (
    id TEXT PRIMARY KEY,

    lecture_id UUID NOT NULL
        REFERENCES pertemuan_kuliah(id_pertemuan)
        ON DELETE RESTRICT,

    course_name TEXT,

    chunk_type TEXT NOT NULL
        CHECK (chunk_type IN ('transcript', 'summary')),

    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL,

    embedding VECTOR(768) NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pencarian berdasarkan pertemuan
CREATE INDEX IF NOT EXISTS idx_lecture_chunks_lecture_id
ON lecture_chunks (lecture_id);

-- Index pencarian kemiripan vector
CREATE INDEX IF NOT EXISTS idx_lecture_chunks_embedding
ON lecture_chunks
USING hnsw (embedding vector_cosine_ops);


-- ============================================
-- 3. TABEL RIWAYAT CHATBOT
-- ============================================

CREATE TABLE IF NOT EXISTS chat_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    lecture_id UUID NOT NULL
        REFERENCES pertemuan_kuliah(id_pertemuan)
        ON DELETE RESTRICT,

    student_id UUID NOT NULL
        REFERENCES mahasiswa(id_mahasiswa)
        ON DELETE RESTRICT,

    role TEXT NOT NULL
        CHECK (role IN ('student', 'assistant')),

    content TEXT NOT NULL,

    is_out_of_context BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index untuk riwayat chat berdasarkan sesi mahasiswa
CREATE INDEX IF NOT EXISTS idx_chat_history_session
ON chat_history (lecture_id, student_id, created_at);


-- ============================================
-- 4. AKTIFKAN ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE lecture_archives ENABLE ROW LEVEL SECURITY;
ALTER TABLE lecture_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_history ENABLE ROW LEVEL SECURITY;
