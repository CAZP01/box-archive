import { Link } from "react-router-dom";
import { Calendar, MapPin, Users } from "lucide-react";
import { Badge, btnSecondary, Card, Head } from "@/components/ui";
import { courses } from "@/lib/mock";

export default function DosenMataKuliahPage() {
  const dosenCourses = courses.slice(0, 3);

  return (
    <>
      <Head
        title="Mata Kuliah Diampu"
        lead="Daftar kelas yang Anda ampu beserta jumlah mahasiswa dan arsip sesi."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {dosenCourses.map((c) => (
          <Card key={c.id} interactive className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge t="soft">{c.code}</Badge>
                <span className="text-xs font-medium text-mute">
                  {c.availableArchives}/{c.totalSessions} arsip siap
                </span>
              </div>
              <h2 className="mt-3 text-[18px] font-bold text-ink">{c.name}</h2>

              <dl className="mt-3 space-y-1.5 text-[13px] text-mute">
                <div className="flex items-center gap-2">
                  <Users size={15} aria-hidden="true" className="shrink-0 text-pri" />
                  <dt className="sr-only">Jumlah mahasiswa</dt>
                  <dd>{c.enrolledStudents} mahasiswa terdaftar</dd>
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

            <div className="flex gap-2 border-t border-pril pt-3.5">
              <Link to="/dosen/sesi" className={`${btnSecondary} flex-1`}>
                Sesi Kuliah
              </Link>
              <Link to="/dosen/arsip" className={`${btnSecondary} flex-1`}>
                Arsip
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
