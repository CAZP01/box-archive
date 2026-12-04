import { Link } from "react-router-dom";
import { AlertTriangle, Archive, BookOpen, CalendarClock, CheckCircle2, Radio } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btn, btnSecondary, Card, Head, Stat, StatusBadge } from "@/components/ui";
import { courses, lectures } from "@/lib/mock";

export default function DosenDashboard() {
  const { user } = useAuth();
  const dosenCourses = courses.slice(0, 3);
  const processingOrFailed = lectures.filter((l) => l.status !== "Available");
  const recentQuestions = lectures.flatMap((l) =>
    l.qa.map((qa) => ({ id: l.id, course: l.course, title: l.title, qa }))
  );

  return (
    <>
      <Head
        title={`Dashboard Dosen, ${user?.name.split(",")[0] ?? "Pengampu"}`}
        lead="Pantau sesi perkuliahan, status pipeline AI arsip, dan pertanyaan mahasiswa."
        action={
          <Link to="/dosen/sesi" className={btn}>
            Kelola Sesi Perkuliahan
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Mata kuliah diampu"
          value={dosenCourses.length}
          hint="Semester berjalan"
          icon={<BookOpen size={20} />}
        />
        <Stat
          label="Total sesi tercatat"
          value={lectures.length}
          hint="Bulan Desember 2026"
          icon={<CalendarClock size={20} />}
        />
        <Stat
          label="Arsip terpublikasi"
          value={lectures.filter((l) => l.status === "Available").length}
          hint="Siap diakses mahasiswa"
          icon={<CheckCircle2 size={20} />}
        />
        <Stat
          label="Perlu perhatian"
          value={processingOrFailed.length}
          hint="Sedang diproses atau gagal"
          icon={<AlertTriangle size={20} />}
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[18px] font-bold text-ink">Pipeline Pemrosesan Arsip AI</h2>
              <p className="text-xs text-mute">
                Tahapan: Perekaman Kelas, Transkrip Whisper, Ringkasan Gemini, dan Indeks RAG.
              </p>
            </div>
            <Link
              to="/dosen/arsip"
              className="text-[13px] font-semibold text-pri transition-colors hover:text-prid hover:underline"
            >
              Kelola Arsip
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-[13px]">
              <thead className="bg-pril text-prid">
                <tr>
                  {["Sesi", "Mata Kuliah", "Tahap Saat Ini", "Status"].map((h) => (
                    <th key={h} className="px-3.5 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-pril">
                {lectures.map((l) => (
                  <tr key={l.id} className="transition-colors duration-150 hover:bg-pril/35">
                    <td className="px-3.5 py-3">
                      <p className="font-semibold text-ink">{l.title}</p>
                      <p className="text-xs text-mute">
                        {l.date} · {l.room}
                      </p>
                    </td>
                    <td className="px-3.5 py-3 text-mute">
                      {l.course} ({l.code})
                    </td>
                    <td className="px-3.5 py-3">
                      <Badge t="soft">{l.pipelineStage}</Badge>
                    </td>
                    <td className="px-3.5 py-3">
                      <StatusBadge s={l.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="space-y-5 xl:col-span-4">
          <Card className="border-pri/25 bg-pril/60">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-prid">
                <Radio size={18} aria-hidden="true" />
                <h2 className="text-[16px] font-bold">Sesi Kelas Berlangsung</h2>
              </div>
              <Badge t="info">Merekam</Badge>
            </div>
            <p className="mt-3 text-[15px] font-bold text-ink">Pemrograman Web (IF3101)</p>
            <p className="mt-0.5 text-[13px] text-mute">Ruang 301 · 08:00 - 10:30 WIB</p>
            <p className="mt-2 text-xs text-mute">
              Akses penanggung jawab kelas aktif untuk AC, lampu, proyektor, dan rekaman.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to="/dosen/perangkat" className={btn}>
                Kontrol IoT Kelas
              </Link>
              <Link to="/dosen/sesi" className={btnSecondary}>
                Panel Sesi
              </Link>
            </div>
          </Card>

          <Card>
            <div className="mb-3 flex items-center gap-2">
              <Archive size={18} className="text-pri" aria-hidden="true" />
              <h2 className="text-[16px] font-bold text-ink">Pertanyaan Mahasiswa di Kelas</h2>
            </div>
            <ul className="space-y-3">
              {recentQuestions.slice(0, 3).map((item, idx) => (
                <li key={idx} className="rounded-md bg-bg p-3">
                  <p className="text-xs font-semibold text-pri">
                    {item.course} · {item.title}
                  </p>
                  <p className="mt-1 text-[13px] text-ink">{item.qa}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
