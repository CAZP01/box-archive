
import os
from dotenv import load_dotenv
from supabase import create_client

# Membaca konfigurasi dari file .env
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    print("ERROR: Konfigurasi Supabase belum lengkap!")
    exit()

try:
    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

    print("Berhasil terhubung ke Supabase!")

    # Tes membaca data dosen
    response = supabase.table("dosen") \
        .select("id_dosen, nama_dosen") \
        .limit(5) \
        .execute()

    print("\nData dosen:")
    for dosen in response.data:
        print(dosen)

except Exception as e:
    print("Koneksi gagal:")
    print(e)
