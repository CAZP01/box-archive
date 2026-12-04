import { Link } from "react-router-dom";
import { Calendar, MapPin, User } from "lucide-react";
import { Badge, btnSecondary, Card, Head } from "@/components/ui";
import { courses } from "@/lib/mock";

export default function MataKuliahMahasiswaPage() {
  return (
    <>
      <Head
        title="Mata Kuliah Diikuti"
        lead="Daftar mata kuliah semester berjalan beserta ringkasan sesi dan arsip."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((c) => (
          <Card key={c.id} interactive className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge t="soft">{c.code}</Badge>
                <span className="text-xs font-semibold text-ok">
                  Kehadiran {c.attendanceRate}%
                </span>
              </div>
              <h2 className="mt-3 text-[18px] font-bold text-ink">{c.name}</h2>

              <dl className="mt-3 space-y-1.5 text-[13px] text-mute">
                <div className="flex items-center gap-2">
                  <User size={15} aria-hidden="true" className="shrink-0 text-pri" />
                  <dt className="sr-only">Dosen</dt>
                  <dd>{c.lecturer}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={15} aria-hidden="true" className="shrink-0 text-pri" />
                  <dt className="sr-only">Jadwal</dt>
                  <dd>{c.schedule}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={15} aria-hidden="true" className="shrink-0 text-pri" />
                  <dt className="sr-only">Ruang</dt>
                  <dd>{c.room}</dd>
                </div>
              </dl>
            </div>

            <div className="flex items-center justify-between border-t border-pril pt-3.5">
              <p className="text-xs font-medium text-mute">
                {c.availableArchives} dari {c.totalSessions} arsip tersedia
              </p>
              <Link
                to={`/mahasiswa/arsip?course=${encodeURIComponent(c.code)}`}
                className={btnSecondary}
              >
                Lihat Arsip
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
