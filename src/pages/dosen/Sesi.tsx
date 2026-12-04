import { useState } from "react";
import { Play, Square } from "lucide-react";
import { Badge, btn, btnSecondary, Card, Head } from "@/components/ui";
import { lectures } from "@/lib/mock";

export default function DosenSesiPage() {
  const [recordingId, setRecordingId] = useState<string | null>("L-101");
  const [notice, setNotice] = useState<string | null>(null);

  const toggleRecording = (id: string, title: string) => {
    if (recordingId === id) {
      setRecordingId(null);
      setNotice(`Perekaman sesi "${title}" dihentikan. Audio masuk antrean transkripsi.`);
    } else {
      setRecordingId(id);
      setNotice(`Perekaman sesi "${title}" dimulai (simulasi kontrol sesi dosen).`);
    }
  };

  return (
    <>
      <Head
        title="Sesi Perkuliahan"
        lead="Pantau jadwal sesi dan status perekaman kelas Anda."
      />

      {notice && (
        <div
          role="status"
          className="mb-4 rounded-md border border-pri/25 bg-pril px-4 py-3 text-[13px] font-medium text-prid"
        >
          {notice}
        </div>
      )}

      <div className="space-y-3">
        {lectures.map((l) => {
          const isRec = recordingId === l.id;
          return (
            <Card
              key={l.id}
              interactive
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge t="soft">{l.code}</Badge>
                  <span className="text-xs font-medium text-mute">
                    {l.date} · {l.time} · {l.room}
                  </span>
                  {isRec && <Badge t="info">Sedang Merekam</Badge>}
                </div>
                <h2 className="mt-2 text-[18px] font-bold text-ink">{l.title}</h2>
                <p className="text-[13px] text-mute">{l.course}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleRecording(l.id, l.title)}
                  className={isRec ? btnSecondary : btn}
                >
                  {isRec ? (
                    <>
                      <Square size={15} aria-hidden="true" />
                      Hentikan Rekam
                    </>
                  ) : (
                    <>
                      <Play size={15} aria-hidden="true" />
                      Mulai Sesi Rekam
                    </>
                  )}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
