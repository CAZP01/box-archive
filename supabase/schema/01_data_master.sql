
-- =====================================
-- DATABASE SMART KELAS
-- SQL 1: TABEL DATA MASTER
-- =====================================

-- 1. Tabel mahasiswa
CREATE TABLE IF NOT EXISTS mahasiswa (
    id_mahasiswa UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nim TEXT UNIQUE NOT NULL,
    nama_mahasiswa TEXT NOT NULL,
    prodi TEXT NOT NULL DEFAULT 'Informatika',
    angkatan INTEGER NOT NULL,
    uid_kartu TEXT UNIQUE,
    status TEXT NOT NULL DEFAULT 'Aktif'
);

-- 2. Tabel dosen
CREATE TABLE IF NOT EXISTS dosen (
    id_dosen UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nidn TEXT UNIQUE,
    nama_dosen TEXT NOT NULL,
    email TEXT
);

-- 3. Tabel mata kuliah
CREATE TABLE IF NOT EXISTS mata_kuliah (
    id_matkul UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_matkul TEXT UNIQUE NOT NULL,
    nama_matkul TEXT NOT NULL,
    sks INTEGER NOT NULL CHECK (sks > 0),
    semester INTEGER
);

-- 4. Tabel ruangan
CREATE TABLE IF NOT EXISTS ruangan (
    id_ruangan UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kode_ruangan TEXT UNIQUE NOT NULL,
    nama_ruangan TEXT NOT NULL,
    kapasitas INTEGER CHECK (kapasitas > 0),
    lokasi TEXT
);

-- 5. Tabel kategori pilihan profil
CREATE TABLE IF NOT EXISTS kategori_pilihan (
    id_kategori UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_kategori TEXT UNIQUE NOT NULL,
    maksimal_pilihan INTEGER NOT NULL
);

-- 6. Tabel profil
CREATE TABLE IF NOT EXISTS profil (
    id_profil UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nama_profil TEXT UNIQUE NOT NULL
);

-- Isi kategori pilihan
INSERT INTO kategori_pilihan
    (nama_kategori, maksimal_pilihan)
VALUES
    ('Ilmuwan', 2),
    ('Profesi', 1),
    ('Wirausahaan', 1)
ON CONFLICT (nama_kategori) DO NOTHING;

-- Isi pilihan profil
INSERT INTO profil (nama_profil)
VALUES
    ('SI'),
    ('RPL'),
    ('AI'),
    ('Jaringan')
ON CONFLICT (nama_profil) DO NOTHING;

