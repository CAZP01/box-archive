
-- =====================================
-- SQL 3: TABEL JADWAL KULIAH
-- =====================================

CREATE TABLE jadwal_kuliah (
    id_jadwal UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    id_matkul UUID NOT NULL
        REFERENCES mata_kuliah(id_matkul),

    id_dosen UUID NOT NULL
        REFERENCES dosen(id_dosen),

    id_ruangan UUID NOT NULL
        REFERENCES ruangan(id_ruangan),

    hari TEXT NOT NULL
        CHECK (hari IN (
            'Senin',
            'Selasa',
            'Rabu',
            'Kamis',
            'Jumat',
            'Sabtu'
        )),

    jam_mulai TIME NOT NULL,
    jam_selesai TIME NOT NULL,

    semester_akademik TEXT NOT NULL,

    CHECK (jam_selesai > jam_mulai)
);

-- Index untuk mempercepat pencarian jadwal
CREATE INDEX idx_jadwal_hari
ON jadwal_kuliah(hari);

CREATE INDEX idx_jadwal_semester
ON jadwal_kuliah(semester_akademik);
