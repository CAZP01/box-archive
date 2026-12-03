
-- =====================================
-- SQL 2: PEMILIHAN PROFIL MAHASISWA
-- =====================================

-- 1. Tabel pemilihan profil
CREATE TABLE pemilihan_profil (
    id_pemilihan UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_mahasiswa UUID NOT NULL
        REFERENCES mahasiswa(id_mahasiswa),
    id_kategori UUID NOT NULL
        REFERENCES kategori_pilihan(id_kategori),
    periode_akademik TEXT NOT NULL,
    tanggal_pemilihan TIMESTAMPTZ DEFAULT NOW(),

    UNIQUE (id_mahasiswa, periode_akademik)
);

-- 2. Tabel detail pilihan profil
CREATE TABLE detail_pilihan_profil (
    id_detail UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    id_pemilihan UUID NOT NULL
        REFERENCES pemilihan_profil(id_pemilihan)
        ON DELETE CASCADE,
    id_profil UUID NOT NULL
        REFERENCES profil(id_profil),

    UNIQUE (id_pemilihan, id_profil)
);

-- 3. Fungsi untuk membatasi jumlah pilihan profil
CREATE OR REPLACE FUNCTION cek_batas_pilihan_profil()
RETURNS TRIGGER AS $$
DECLARE
    batas_pilihan INTEGER;
    jumlah_pilihan INTEGER;
BEGIN
    -- Kunci data pemilihan agar pengecekan aman
    SELECT kp.maksimal_pilihan
    INTO batas_pilihan
    FROM pemilihan_profil pp
    JOIN kategori_pilihan kp
        ON kp.id_kategori = pp.id_kategori
    WHERE pp.id_pemilihan = NEW.id_pemilihan
    FOR UPDATE OF pp;

    IF batas_pilihan IS NULL THEN
        RAISE EXCEPTION 'Data pemilihan tidak ditemukan';
    END IF;

    SELECT COUNT(*)
    INTO jumlah_pilihan
    FROM detail_pilihan_profil
    WHERE id_pemilihan = NEW.id_pemilihan
      AND (TG_OP = 'INSERT' OR id_detail <> NEW.id_detail);

    IF jumlah_pilihan >= batas_pilihan THEN
        RAISE EXCEPTION
            'Jumlah pilihan profil sudah mencapai batas maksimal (%)',
            batas_pilihan;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 4. Trigger pembatas pilihan profil
CREATE TRIGGER trigger_batas_pilihan_profil
BEFORE INSERT OR UPDATE
ON detail_pilihan_profil
FOR EACH ROW
EXECUTE FUNCTION cek_batas_pilihan_profil();
