import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { RotateCcw, Send } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btn, btnSecondary, Card, Head } from "@/components/ui";
import { askChatbot, clearChatHistory } from "@/lib/api";
import { lectures } from "@/lib/mock";

type Msg = {
  from: "me" | "ai";
  text: string;
  src?: string;
  out?: boolean;
  elapsed?: number;
};

export default function ChatbotPage() {
  const { lectureId = "L-101" } = useParams<{ lectureId: string }>();
  const { user } = useAuth();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);

  const activeLecture = lectures.find((l) => l.id === lectureId);

  const send = async () => {
    if (!q.trim() || busy) return;
    const question = q.trim();
    setQ("");
    setBusy(true);
    setMsgs((m) => [...m, { from: "me", text: question }]);
    const r = await askChatbot(lectureId, user?.sub ?? "student", question);
    setMsgs((m) => [
      ...m,
      {
        from: "ai",
        text: r.answer,
        src: r.source_context,
        out: r.is_out_of_context,
        elapsed: r.response_time_seconds,
      },
    ]);
    setBusy(false);
  };

  const handleReset = async () => {
    await clearChatHistory(lectureId, user?.sub ?? "student");
    setMsgs([]);
  };

  return (
    <>
      <Head
        title="AI Chatbot Materi"
        lead={
          activeLecture
            ? `Konteks aktif: ${activeLecture.title} (${activeLecture.course})`
            : "Jawaban berbasis transkrip sesi yang Anda pilih."
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {lectures
          .filter((l) => l.status === "Available")
          .map((l) => (
            <Link
              key={l.id}
              to={`/mahasiswa/chatbot/${l.id}`}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-150 ${
                l.id === lectureId ? "bg-pri text-white" : "bg-pril text-prid hover:bg-pri/20"
              }`}
            >
              {l.title}
            </Link>
          ))}
      </div>

      <Card className="flex h-[62vh] flex-col">
        <div className="flex-1 space-y-3 overflow-y-auto pr-1" aria-live="polite">
          {!msgs.length && (
            <div className="rounded-md bg-bg p-4 text-[13px] text-mute">
              Belum ada percakapan untuk sesi ini. Ajukan pertanyaan seputar konsep, istilah, atau
              tugas yang dibahas dosen.
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={m.from === "me" ? "text-right" : "text-left"}>
              <div
                className={`inline-block max-w-[85%] rounded-lg px-4 py-2.5 text-left text-[14px] leading-relaxed ${
                  m.from === "me" ? "bg-pri text-white" : "border border-pril bg-pril/50 text-ink"
                }`}
              >
                <p>{m.text}</p>
                {m.out && (
                  <div className="mt-2">
                    <Badge t="warn">Di luar konteks materi sesi</Badge>
                  </div>
                )}
                {(m.src || m.elapsed !== undefined) && (
                  <p className="mt-1.5 text-xs text-mute">
                    {m.src ? `Sumber: ${m.src}` : ""}
                    {m.src && m.elapsed !== undefined ? " · " : ""}
                    {m.elapsed !== undefined ? `${m.elapsed} dtk` : ""}
                  </p>
                )}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex items-center gap-2 text-xs text-mute">
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-pri border-t-transparent" />
              <span>AI sedang mencari konteks transkrip...</span>
            </div>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-2 border-t border-pril pt-4">
          <input
            aria-label="Tulis pertanyaan"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Tulis pertanyaan tentang materi sesi ini..."
            className="min-h-[44px] flex-1 rounded-md border border-neu/35 bg-white px-3.5 py-2 text-[13px] transition-colors focus:border-pri"
          />
          <button type="button" onClick={send} disabled={busy || !q.trim()} className={btn}>
            <Send size={16} aria-hidden="true" />
            Kirim
          </button>
          <button type="button" onClick={handleReset} className={btnSecondary}>
            <RotateCcw size={16} aria-hidden="true" />
            Reset Riwayat
          </button>
        </div>
      </Card>
    </>
  );
}
