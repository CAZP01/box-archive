
import os
import cv2
import numpy as np
from deepface import DeepFace
from dotenv import load_dotenv
from supabase import create_client

# =====================================
# 1. KONFIGURASI
# =====================================

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

MATCH_THRESHOLD = 0.40  # Threshold awal untuk pengujian saja

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Konfigurasi Supabase tidak ditemukan!")

# =====================================
# 2. AMBIL DATA EMBEDDING SUPABASE
# =====================================

print("Menghubungkan ke Supabase...")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

response = supabase.table("face_embeddings") \
    .select("id_dosen, embedding, label") \
    .eq("is_active", True) \
    .execute()

known_faces = []

for row in response.data:
    raw_embedding = row["embedding"]

    if isinstance(raw_embedding, str):
        vector = np.fromstring(
            raw_embedding.strip("[]"),
            sep=","
        )
    else:
        vector = np.array(raw_embedding, dtype=float)

    if len(vector) != 128:
        print("Embedding tidak valid:", row["label"])
        continue

    known_faces.append({
        "id_dosen": row["id_dosen"],
        "label": row["label"],
        "embedding": vector
    })

if not known_faces:
    raise ValueError("Belum ada embedding aktif di Supabase!")

print("Jumlah embedding:", len(known_faces))

# =====================================
# 3. FUNGSI COSINE SIMILARITY
# =====================================

def cosine_similarity(a, b):
    denominator = np.linalg.norm(a) * np.linalg.norm(b)

    if denominator == 0:
        return 0

    return float(np.dot(a, b) / denominator)

# =====================================
# 4. AKTIFKAN WEBCAM
# =====================================

camera = cv2.VideoCapture(0)

if not camera.isOpened():
    raise RuntimeError("Kamera tidak dapat dibuka!")

print("Kamera aktif!")
print("Tekan Q untuk keluar.")

frame_count = 0
detections = []
status = "Arahkan wajah ke kamera"

# =====================================
# 5. FACE RECOGNITION REAL-TIME
# =====================================

try:
    while True:
        success, frame = camera.read()

        if not success:
            print("Gagal membaca kamera!")
            break

        frame_count += 1

        # Proses setiap 5 frame agar lebih ringan
        if frame_count % 5 == 0:
            detections = []

            try:
                results = DeepFace.represent(
                    img_path=frame,
                    model_name="SFace",
                    detector_backend="yunet",
                    enforce_detection=False
                )

                for result in results:
                    new_embedding = np.array(
                        result["embedding"]
                    )

                    best_match = None
                    best_score = -1

                    for known in known_faces:
                        score = cosine_similarity(
                            new_embedding,
                            known["embedding"]
                        )

                        if score > best_score:
                            best_score = score
                            best_match = known

                    area = result["facial_area"]

                    if best_match and best_score >= MATCH_THRESHOLD:
                        label = best_match["label"]
                        color = (0, 255, 0)
                        status = "MATCH: " + label
                    else:
                        label = "UNKNOWN"
                        color = (0, 0, 255)
                        status = "Wajah belum cocok"

                    detections.append({
                        "area": area,
                        "label": label,
                        "score": best_score,
                        "color": color
                    })

            except Exception as e:
                status = "Deteksi wajah gagal"

        # =================================
        # 6. TAMPILKAN HASIL DI KAMERA
        # =================================

        for detection in detections:
            area = detection["area"]

            x = area["x"]
            y = area["y"]
            w = area["w"]
            h = area["h"]

            color = detection["color"]

            cv2.rectangle(
                frame,
                (x, y),
                (x + w, y + h),
                color,
                2
            )

            text = (
                f'{detection["label"]} '
                f'{detection["score"]:.2f}'
            )

            cv2.putText(
                frame,
                text,
                (x, max(y - 10, 20)),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.6,
                color,
                2
            )

        cv2.putText(
            frame,
            status,
            (20, 35),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (255, 255, 255),
            2
        )

        cv2.imshow("Smart Kelas - Face Recognition", frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

finally:
    camera.release()
    cv2.destroyAllWindows()
    print("Kamera ditutup.")
