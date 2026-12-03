
CREATE TABLE IF NOT EXISTS pertemuan_kuliah (
    id_pertemuan UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    id_jadwal UUID NOT NULL
        REFERENCES jadwal_kuliah(id_jadwal)
        ON DELETE RESTRICT,

    pertemuan_ke INTEGER NOT NULL
        CHECK (pertemuan_ke > 0),

    tanggal_pertemuan DATE NOT NULL,

    topik TEXT,

    status TEXT NOT NULL DEFAULT 'Terjadwal'
        CHECK (
            status IN (
                'Terjadwal',
                'Berlangsung',
                'Selesai',
                'Dibatalkan'
            )
        ),

    created_at TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE (id_jadwal, pertemuan_ke)
);

CREATE INDEX idx_pertemuan_jadwal
ON pertemuan_kuliah(id_jadwal);

ALTER TABLE pertemuan_kuliah
ENABLE ROW LEVEL SECURITY;
