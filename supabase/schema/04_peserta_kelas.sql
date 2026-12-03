
-- =====================================
-- SQL 4: TABEL PESERTA KELAS
-- =====================================

CREATE TABLE peserta_kelas (
    id_peserta UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    id_mahasiswa UUID NOT NULL
        REFERENCES mahasiswa(id_mahasiswa),

    id_jadwal UUID NOT NULL
        REFERENCES jadwal_kuliah(id_jadwal),

    tanggal_daftar TIMESTAMPTZ DEFAULT NOW(),

    status TEXT NOT NULL DEFAULT 'Aktif'
        CHECK (status IN ('Aktif', 'Nonaktif')),

    -- Mencegah mahasiswa terdaftar dua kali
    -- pada jadwal yang sama
    UNIQUE (id_mahasiswa, id_jadwal)
);

-- Index untuk pencarian peserta berdasarkan mahasiswa
CREATE INDEX idx_peserta_mahasiswa
ON peserta_kelas(id_mahasiswa);

-- Index untuk pencarian peserta berdasarkan jadwal
CREATE INDEX idx_peserta_jadwal
ON peserta_kelas(id_jadwal);
