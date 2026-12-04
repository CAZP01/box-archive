import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Copy, MessageSquare } from "lucide-react";
import { Badge, btnSecondary, Card, EmptyState, Head, StatusBadge } from "@/components/ui";
import { adaptive, lectures } from "@/lib/mock";

const tabs = ["Ringkasan & Tugas", "Transkrip Sesi", "Materi Adaptif"];
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function ArsipDetailPage() {
  const { lectureId } = useParams<{ lectureId: string }>();
  const l = lectures.find((x) => x.id === lectureId);

  const [t, setT] = useState(0);
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState(false);
  const [present, setPresent] = useState(l?.present ?? true);

  if (!l) {
    return (
      <EmptyState
        title="Arsip tidak ditemukan"
        description="Sesi perkuliahan yang Anda cari tidak tersedia atau telah dihapus."
        action={
          <Link to="/mahasiswa/arsip" className={btnSecondary}>
            Kembali ke Daftar Arsip
          </Link>
        }
      />
    );
  }

  const emptyBlock = (
    <EmptyState
      title="Konten belum tersedia"
      description={`Status pemrosesan arsip saat ini: ${l.pipelineStage}.`}
    />
  );

  const renderList = (title: string, xs: string[]) => (
    <div className="mb-6 last:mb-0">
      <h3 className="mb-2 text-[18px] font-semibold text-ink">{title}</h3>
      {xs.length ? (
        <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-ink">
          {xs.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-mute">Tidak ada catatan pada segmen ini.</p>
      )}
    </div>
  );

  const ad = adaptive[present ? "advanced_recommendation" : "foundational_support"];
  const parts = q ? l.transcript.split(new RegExp(`(${esc(q)})`, "gi")) : [l.transcript];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(l.transcript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Head title={l.title} lead={`${l.course} (${l.code}) · ${l.lecturer} · ${l.date}`} />
      <div className="mb-4">
        <StatusBadge s={l.status} />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-pril">
        <div role="tablist" className="flex flex-wrap gap-1">
          {tabs.map((x, i) => (
            <button
              key={x}
              type="button"
              role="tab"
              aria-selected={t === i}
              onClick={() => setT(i)}
              className={`min-h-[44px] px-4 py-2 text-[13px] font-semibold transition-colors duration-150 ${
                t === i ? "border-b-2 border-pri text-pri" : "text-mute hover:text-ink"
              }`}
            >
              {x}
            </button>
          ))}
        </div>
        {l.status === "Available" && (
          <Link to={`/mahasiswa/chatbot/${l.id}`} className={`${btnSecondary} mb-2`}>
            <MessageSquare size={16} aria-hidden="true" />
            Tanya AI tentang Sesi Ini
          </Link>
        )}
      </div>

      <Card>
        {t === 0 &&
          (l.status === "Available" ? (
            <>
              {renderList("Poin Utama Materi", l.summary)}
              {renderList("Sesi Tanya Jawab", l.qa)}
              {renderList("Tugas Perkuliahan", l.tasks)}
            </>
          ) : (
            emptyBlock
          ))}

        {t === 1 &&
          (l.transcript ? (
            <>
              <div className="mb-4 flex flex-wrap gap-2">
                <input
                  aria-label="Cari kata di transkrip"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Cari kata di dalam transkrip..."
                  className="min-h-[44px] flex-1 rounded-md border border-neu/35 px-3.5 py-2 text-[13px] transition-colors focus:border-pri"
                />
                <button type="button" onClick={handleCopy} className={btnSecondary}>
                  {copied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      Salin Transkrip
                    </>
                  )}
                </button>
              </div>
              <p className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-md bg-bg p-4 text-[14px] leading-relaxed text-ink">
                {parts.map((s, i) =>
                  q && s.toLowerCase() === q.toLowerCase() ? (
                    <mark key={i} className="rounded bg-pril px-0.5 font-semibold text-prid">
                      {s}
                    </mark>
                  ) : (
                    s
                  )
                )}
              </p>
            </>
          ) : (
            emptyBlock
          ))}

        {t === 2 && (
          <>
            <label className="mb-4 flex min-h-[44px] flex-wrap items-center gap-2.5 text-[13px] font-medium text-ink">
              <input
                type="checkbox"
                checked={present}
                onChange={(e) => setPresent(e.target.checked)}
                className="h-4 w-4 accent-pri"
              />
              <span>Status kehadiran saya pada sesi ini</span>
              <Badge t={present ? "ok" : "warn"}>
                {present ? "Hadir (Rekomendasi Lanjutan)" : "Tidak hadir (Materi Dasar)"}
              </Badge>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              {ad.map((a) => (
                <div
                  key={a.title}
                  className="rounded-md border border-pril bg-pril/60 p-4 transition-colors duration-150 hover:border-pri/40 hover:bg-pril"
                >
                  <h3 className="text-[15px] font-semibold text-prid">{a.title}</h3>
                  <p className="my-1.5 text-[13px] text-mute">{a.desc}</p>
                  <Link
                    to={a.link}
                    className="inline-flex min-h-[36px] items-center text-[13px] font-semibold text-pri underline hover:text-prid"
                  >
                    Pelajari materi
                  </Link>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>
    </>
  );
}
