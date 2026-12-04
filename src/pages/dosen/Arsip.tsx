import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { Badge, btnSecondary, Card, Head, StatusBadge } from "@/components/ui";
import { lectures as initialLectures, type LectureItem } from "@/lib/mock";

export default function DosenArsipPage() {
  const [items, setItems] = useState<LectureItem[]>(initialLectures);
  const [selected, setSelected] = useState<LectureItem | null>(initialLectures[0]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const retryProcess = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Processing", pipelineStage: "Transkrip Whisper" }
          : item
      )
    );
    setFeedback(`Pemrosesan ulang arsip ${id} dikirim ke antrean pipeline AI.`);
  };

  return (
    <>
      <Head
        title="Arsip Perkuliahan Dosen"
        lead="Tinjau hasil ringkasan AI, status pipeline, dan proses ulang arsip yang gagal."
      />

      {feedback && (
        <div
          role="status"
          className="mb-4 rounded-md border border-pri/25 bg-pril px-4 py-3 text-[13px] font-medium text-prid"
        >
          {feedback}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="overflow-x-auto p-0 lg:col-span-7">
          <table className="w-full min-w-[520px] text-left text-[13px]">
            <thead className="bg-pril text-prid">
              <tr>
                {["Sesi", "Tanggal", "Status", "Aksi"].map((h) => (
                  <th key={h} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-pril">
              {items.map((l) => (
                <tr
                  key={l.id}
                  className={`transition-colors duration-150 hover:bg-pril/35 ${
                    selected?.id === l.id ? "bg-pril/25" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <p className="font-semibold text-ink">{l.title}</p>
                    <p className="text-xs text-mute">{l.course}</p>
                  </td>
                  <td className="px-4 py-3 text-mute">{l.date}</td>
                  <td className="px-4 py-3">
                    <StatusBadge s={l.status} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(l)}
                        className="min-h-[36px] text-xs font-semibold text-pri hover:underline"
                      >
                        Pratinjau
                      </button>
                      {l.status === "Failed" && (
                        <button
                          type="button"
                          onClick={() => retryProcess(l.id)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-sm bg-pril px-2.5 text-xs font-semibold text-prid hover:bg-pri/20"
                        >
                          <RefreshCw size={13} aria-hidden="true" />
                          Proses Ulang
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="lg:col-span-5">
          {selected ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <Badge t="soft">{selected.code}</Badge>
                <StatusBadge s={selected.status} />
              </div>
              <h2 className="mt-3 text-[18px] font-bold text-ink">{selected.title}</h2>
              <p className="mt-1 text-xs text-mute">
                {selected.course} · {selected.date}
              </p>

              <div className="mt-4 border-t border-pril pt-4">
                <h3 className="text-[14px] font-semibold text-ink">Poin Ringkasan AI</h3>
                {selected.summary.length > 0 ? (
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[13px] text-mute">
                    {selected.summary.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[13px] text-mute">
                    Ringkasan belum tersedia (tahap: {selected.pipelineStage}).
                  </p>
                )}
              </div>

              {selected.status === "Failed" && (
                <button
                  type="button"
                  onClick={() => retryProcess(selected.id)}
                  className={`${btnSecondary} mt-5 w-full`}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  Kirim Ulang ke Pipeline AI
                </button>
              )}
            </>
          ) : (
            <p className="text-[13px] text-mute">Pilih salah satu sesi untuk melihat pratinjau.</p>
          )}
        </Card>
      </div>
    </>
  );
}
