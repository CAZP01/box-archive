
-- =====================================
-- SQL 5: TABEL ABSENSI
-- =====================================

CREATE TABLE absensi (
    id_absensi UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    id_peserta UUID NOT NULL
        REFERENCES peserta_kelas(id_peserta),

    waktu_absen TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    status TEXT NOT NULL DEFAULT 'Hadir'
        CHECK (status IN (
            'Hadir',
            'Terlambat',
            'Izin',
            'Sakit',
            'Alpa'
        )),

    metode_absen TEXT NOT NULL DEFAULT 'RFID'
        CHECK (metode_absen IN (
            'RFID',
            'NFC',
            'Manual'
        )),

    keterangan TEXT
);

-- Index untuk pencarian absensi berdasarkan peserta
CREATE INDEX idx_absensi_peserta
ON absensi(id_peserta);

-- Index untuk pencarian berdasarkan waktu
CREATE INDEX idx_absensi_waktu
ON absensi(waktu_absen);
