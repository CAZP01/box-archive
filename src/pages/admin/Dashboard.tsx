import { Link } from "react-router-dom";
import { Building2, CalendarCheck2, MonitorCheck, Radio, UserCheck } from "lucide-react";
import { Badge, btn, btnSecondary, Card, Head, Stat } from "@/components/ui";
import { deviceLogs, rooms, scheduleAssignments } from "@/lib/mock";

export default function AdminDashboard() {
  const activeRooms = rooms.filter((r) => r.active).length;
  const recordingRooms = rooms.filter((r) => r.recording).length;
  const iotGrantedCount = scheduleAssignments.filter((s) => s.iotAccess).length;

  return (
    <>
      <Head
        title="Dashboard Admin Ruangan"
        lead="Kelola ruang kelas, pencocokan jadwal mata kuliah dengan dosen, serta hak akses IoT dan rekaman."
        action={
          <Link to="/admin/kelas" className={btn}>
            Kelola Ruangan &amp; Jadwal
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Total ruang kelas"
          value={rooms.length}
          hint="Gedung Kuliah Bersama"
          icon={<Building2 size={20} />}
        />
        <Stat
          label="Ruang sedang aktif"
          value={activeRooms}
          hint="Digunakan perkuliahan"
          icon={<MonitorCheck size={20} />}
        />
        <Stat
          label="Jadwal terpasang"
          value={scheduleAssignments.length}
          hint={`${iotGrantedCount} jadwal dengan akses IoT`}
          icon={<CalendarCheck2 size={20} />}
        />
        <Stat
          label="Sedang merekam"
          value={recordingRooms}
          hint="Sesuai jadwal dosen aktif"
          icon={<Radio size={20} />}
        />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-[18px] font-bold text-ink">
              Status Ruangan &amp; Dosen Penanggung Jawab
            </h2>
            <Link
              to="/admin/kelas"
              className="text-[13px] font-semibold text-pri transition-colors hover:text-prid hover:underline"
            >
              Atur Jadwal &amp; Akses
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {rooms.map((r) => {
              const roomSchedules = scheduleAssignments.filter((s) => s.roomId === r.id);
              return (
                <Card key={r.id} interactive className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[18px] font-bold text-ink">{r.name}</h3>
                      <Badge t={r.active ? "ok" : "neu"}>{r.active ? "Aktif" : "Kosong"}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-mute">{r.building}</p>

                    <dl className="mt-3 space-y-1.5 text-[13px]">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="flex items-center gap-1.5 text-mute">
                          <UserCheck size={14} aria-hidden="true" />
                          Dosen Terdeteksi
                        </dt>
                        <dd className="font-semibold text-ink">
                          {r.lecturerDetected ? r.lecturerName : "Belum ada"}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-mute">Status Rekaman</dt>
                        <dd>
                          <Badge t={r.recording ? "info" : "neu"}>
                            {r.recording ? `Merekam (${r.lecture})` : "Tidak merekam"}
                          </Badge>
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-mute">Jadwal Terdaftar</dt>
                        <dd className="font-semibold text-ink">
                          {roomSchedules.length} mata kuliah
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex items-center justify-between border-t border-pril pt-3">
                    <span className="text-xs text-mute">Kontrol IoT oleh dosen jadwal</span>
                    <Link to="/admin/kelas" className={btnSecondary}>
                      Cocokkan Jadwal
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        <Card className="xl:col-span-4">
          <h2 className="mb-3 text-[18px] font-bold text-ink">Log Aktivitas Ruangan</h2>
          <ul className="divide-y divide-pril">
            {deviceLogs.map((log) => (
              <li key={log.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-pri">{log.room}</span>
                  <span className="text-xs text-mute">{log.time}</span>
                </div>
                <p className="mt-1 text-[13px] text-ink">{log.action}</p>
                <p className="mt-0.5 text-xs text-mute">Pelaku: {log.actor}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
