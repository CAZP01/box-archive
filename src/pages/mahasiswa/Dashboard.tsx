import { Link } from "react-router-dom";
import { Archive, BookOpen, CheckCircle2, ClipboardList, MessageSquare } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btn, Card, Head, Stat, StatusBadge } from "@/components/ui";
import { courses, lectures } from "@/lib/mock";

const attendanceWeeks = [
  { label: "P1", pct: 100 },
  { label: "P2", pct: 100 },
  { label: "P3", pct: 75 },
  { label: "P4", pct: 100 },
  { label: "P5", pct: 50 },
  { label: "P6", pct: 100 },
];

export default function MahasiswaDashboard() {
  const { user } = useAuth();
  const availableCount = lectures.filter((l) => l.status === "Available").length;
  const activeTasks = lectures.flatMap((l) =>
    l.tasks.map((task) => ({ lectureId: l.id, course: l.course, title: l.title, task }))
  );

  return (
    <>
      <Head
        title={`Selamat datang, ${user?.name.split(" ")[0] ?? "Mahasiswa"}`}
        lead={user?.unit ?? "Semester 5 · Teknik Informatika"}
        action={
          <Link to="/mahasiswa/arsip" className={btn}>
            Buka Semua Arsip
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Mata kuliah aktif"
          value={courses.length}
          hint="Semester berjalan"
          icon={<BookOpen size={20} />}
        />
        <Stat
          label="Arsip siap dipelajari"
          value={availableCount}
          hint={`Dari ${lectures.length} sesi tercatat`}
          icon={<Archive size={20} />}
        />
        <Stat
          label="Rata-rata kehadiran"
          value="91%"
          hint="6 pekan terakhir"
          icon={<CheckCircle2 size={20} />}
        />
        <Stat
          label="Tugas terdeteksi"
          value={activeTasks.length}
          hint="Dirangkum dari sesi"
          icon={<ClipboardList size={20} />}
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-ink">Sesi Perkuliahan Terbaru</h2>
            <Link
              to="/mahasiswa/arsip"
              className="text-[13px] font-semibold text-pri transition-colors hover:text-prid hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          <ul className="divide-y divide-pril">
            {lectures.slice(0, 4).map((l) => (
              <li key={l.id}>
                <Link
                  to={`/mahasiswa/arsip/${l.id}`}
                  className="group flex flex-wrap items-center justify-between gap-3 rounded-md px-2 py-3 transition-colors duration-150 hover:bg-pril/50"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink transition-colors group-hover:text-prid">
                      {l.title}
                    </p>
                    <p className="mt-0.5 text-xs text-mute">
                      {l.course} ({l.code}) · {l.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge t={l.present ? "soft" : "warn"}>
                      {l.present ? "Hadir" : "Tidak hadir"}
                    </Badge>
                    <StatusBadge s={l.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-5 xl:col-span-5">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-ink">Kehadiran 6 Pekan Terakhir</h2>
              <span className="text-xs font-medium text-mute">Persentase hadir</span>
            </div>
            <div className="flex h-28 items-end gap-2.5 pt-2">
              {attendanceWeeks.map((w) => (
                <div key={w.label} className="group flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex h-20 w-full items-end rounded-sm bg-pril/50 p-0.5">
                    <div
                      className="w-full rounded-sm bg-pri transition-all duration-200 group-hover:bg-prid"
                      style={{ height: `${w.pct}%` }}
                      title={`${w.label}: ${w.pct}%`}
                    />
                  </div>
                  <span className="text-xs font-medium text-mute">{w.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-pri/20 bg-pril">
            <div className="flex items-start gap-3">
              <div
                className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-pri text-white"
                aria-hidden="true"
              >
                <MessageSquare size={18} />
              </div>
              <div>
                <h2 className="text-[18px] font-bold text-prid">Tanya AI Chatbot Materi</h2>
                <p className="mt-1 text-[13px] text-mute">
                  Ajukan pertanyaan tentang konsep atau tugas dari transkrip perkuliahan yang sudah
                  tersedia.
                </p>
                <Link to="/mahasiswa/chatbot/L-101" className={`${btn} mt-4`}>
                  Buka AI Chatbot
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card className="mt-5">
        <h2 className="mb-3 text-[18px] font-bold text-ink">Tugas Terangkum dari Perkuliahan</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {activeTasks.map((item) => (
            <Link
              key={item.lectureId}
              to={`/mahasiswa/arsip/${item.lectureId}`}
              className="rounded-md border border-pril bg-bg p-4 transition-all duration-150 hover:border-pri/40 hover:bg-white"
            >
              <p className="text-xs font-semibold text-pri">{item.course}</p>
              <p className="mt-1 text-[14px] font-semibold text-ink">{item.title}</p>
              <p className="mt-2 text-[13px] text-mute">{item.task}</p>
            </Link>
          ))}
        </div>
      </Card>
    </>
  );
}
