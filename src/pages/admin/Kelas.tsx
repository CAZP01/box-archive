import { useMemo, useState, type FormEvent } from "react";
import { CalendarPlus, RefreshCw } from "lucide-react";
import { Badge, btn, btnSecondary, Card, EmptyState, Head } from "@/components/ui";
import { updateRoomStatus } from "@/lib/api";
import {
  courses,
  lecturersList,
  rooms as initialRooms,
  scheduleAssignments as initialSchedules,
  type RoomItem,
  type ScheduleAssignment,
} from "@/lib/mock";

type RoomFilter = "ALL" | "ACTIVE" | "RECORDING" | "EMPTY";

export default function AdminKelasPage() {
  const [roomList, setRoomList] = useState<RoomItem[]>(initialRooms);
  const [schedules, setSchedules] = useState<ScheduleAssignment[]>(initialSchedules);
  const [filter, setFilter] = useState<RoomFilter>("ALL");
  const [notice, setNotice] = useState<string | null>(null);

  const [selectedRoom, setSelectedRoom] = useState(initialRooms[0].id);
  const [selectedCourse, setSelectedCourse] = useState(courses[0].code);
  const [selectedLecturer, setSelectedLecturer] = useState(lecturersList[0]);
  const [day, setDay] = useState("Jumat");
  const [time, setTime] = useState("08:00 - 10:30");

  const filteredRooms = useMemo(() => {
    if (filter === "ACTIVE") return roomList.filter((r) => r.active);
    if (filter === "RECORDING") return roomList.filter((r) => r.recording);
    if (filter === "EMPTY") return roomList.filter((r) => !r.active);
    return roomList;
  }, [roomList, filter]);

  const handleAssignSchedule = (e: FormEvent) => {
    e.preventDefault();
    const roomObj = roomList.find((r) => r.id === selectedRoom);
    const courseObj = courses.find((c) => c.code === selectedCourse);
    if (!roomObj || !courseObj) return;

    const newItem: ScheduleAssignment = {
      id: `SCH-${Date.now().toString().slice(-4)}`,
      roomId: roomObj.id,
      roomName: roomObj.name,
      courseCode: courseObj.code,
      courseName: courseObj.name,
      lecturerName: selectedLecturer,
      day,
      time,
      iotAccess: true,
      recordingAccess: true,
    };

    setSchedules((prev) => [newItem, ...prev]);
    setNotice(
      `Jadwal ${courseObj.name} di ${roomObj.name} dicocokkan ke ${selectedLecturer} dengan akses IoT dan rekaman aktif.`
    );
  };

  const toggleAccess = (id: string, field: "iotAccess" | "recordingAccess") => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: !s[field] } : s))
    );
    setNotice("Hak akses dosen pada jadwal ruangan diperbarui.");
  };

  const changeLecturer = (id: string, lecturerName: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, lecturerName } : s))
    );
    setNotice(`Dosen penanggung jawab jadwal diperbarui ke ${lecturerName}.`);
  };

  const syncRoom = async (room: RoomItem) => {
    const nextActive = !room.active;
    const ok = await updateRoomStatus({
      room_id: room.id,
      active: nextActive,
      lecturer_detected: room.lecturerDetected,
      recording: nextActive ? room.recording : false,
    });
    setRoomList((prev) =>
      prev.map((r) =>
        r.id === room.id
          ? { ...r, active: nextActive, recording: nextActive ? r.recording : false }
          : r
      )
    );
    setNotice(
      ok
        ? `Status ruangan ${room.name} diperbarui ke server.`
        : `Status operasional ${room.name} diubah menjadi ${nextActive ? "Aktif" : "Kosong"} (simulasi lokal).`
    );
  };

  return (
    <>
      <Head
        title="Manajemen Ruangan & Jadwal"
        lead="Cocokkan ruang kelas dengan jadwal mata kuliah dan dosen untuk memberikan akses IoT serta perekaman."
      />

      {notice && (
        <div
          role="status"
          className="mb-5 rounded-md border border-pri/25 bg-pril px-4 py-3 text-[13px] font-medium text-prid"
        >
          {notice}
        </div>
      )}

      <Card className="mb-6">
        <h2 className="mb-3 text-[18px] font-bold text-ink">
          Cocokkan Jadwal Mata Kuliah &amp; Dosen ke Ruangan
        </h2>
        <form onSubmit={handleAssignSchedule} className="grid gap-3 md:grid-cols-12">
          <div className="md:col-span-2">
            <label htmlFor="assign-room" className="mb-1 block text-xs font-semibold text-mute">
              Ruang Kelas
            </label>
            <select
              id="assign-room"
              value={selectedRoom}
              onChange={(e) => setSelectedRoom(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink focus:border-pri"
            >
              {roomList.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="assign-course" className="mb-1 block text-xs font-semibold text-mute">
              Mata Kuliah
            </label>
            <select
              id="assign-course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink focus:border-pri"
            >
              {courses.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} · {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="assign-lecturer" className="mb-1 block text-xs font-semibold text-mute">
              Dosen Penanggung Jawab
            </label>
            <select
              id="assign-lecturer"
              value={selectedLecturer}
              onChange={(e) => setSelectedLecturer(e.target.value)}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink focus:border-pri"
            >
              {lecturersList.map((lec) => (
                <option key={lec} value={lec}>
                  {lec}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="assign-day" className="mb-1 block text-xs font-semibold text-mute">
              Hari &amp; Jam
            </label>
            <input
              id="assign-day"
              value={`${day}, ${time}`}
              onChange={(e) => {
                const [d, ...rest] = e.target.value.split(",");
                setDay(d.trim());
                if (rest.length) setTime(rest.join(",").trim());
              }}
              className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white px-3 text-[13px] text-ink focus:border-pri"
            />
          </div>

          <div className="flex items-end md:col-span-2">
            <button type="submit" className={`${btn} w-full`}>
              <CalendarPlus size={16} aria-hidden="true" />
              Simpan Jadwal
            </button>
          </div>
        </form>
      </Card>

      <h2 className="mb-3 text-[18px] font-bold text-ink">
        Daftar Jadwal &amp; Hak Akses IoT Dosen
      </h2>
      <Card className="mb-8 overflow-x-auto p-0">
        <table className="w-full min-w-[760px] text-left text-[13px]">
          <thead className="bg-pril text-prid">
            <tr>
              {["Ruang", "Mata Kuliah", "Waktu", "Dosen Penanggung Jawab", "Akses IoT", "Akses Rekam"].map(
                (h) => (
                  <th key={h} className="px-4 py-3.5 font-semibold">
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-pril">
            {schedules.map((s) => (
              <tr key={s.id} className="transition-colors duration-150 hover:bg-pril/35">
                <td className="px-4 py-3.5 font-semibold text-ink">{s.roomName}</td>
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-ink">{s.courseName}</p>
                  <p className="text-xs text-mute">{s.courseCode}</p>
                </td>
                <td className="px-4 py-3.5 text-mute">
                  {s.day}, {s.time}
                </td>
                <td className="px-4 py-3.5">
                  <select
                    aria-label={`Pilih dosen untuk ${s.courseName}`}
                    value={s.lecturerName}
                    onChange={(e) => changeLecturer(s.id, e.target.value)}
                    className="min-h-[38px] rounded-md border border-neu/30 bg-white px-2.5 text-[13px] text-ink focus:border-pri"
                  >
                    {lecturersList.map((lec) => (
                      <option key={lec} value={lec}>
                        {lec}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={s.iotAccess}
                    aria-label={`Akses IoT untuk ${s.courseName}`}
                    onClick={() => toggleAccess(s.id, "iotAccess")}
                    className="inline-flex min-h-[36px] items-center gap-2"
                  >
                    <Badge t={s.iotAccess ? "ok" : "neu"}>
                      {s.iotAccess ? "Diizinkan" : "Nonaktif"}
                    </Badge>
                  </button>
                </td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={s.recordingAccess}
                    aria-label={`Akses rekam untuk ${s.courseName}`}
                    onClick={() => toggleAccess(s.id, "recordingAccess")}
                    className="inline-flex min-h-[36px] items-center gap-2"
                  >
                    <Badge t={s.recordingAccess ? "info" : "neu"}>
                      {s.recordingAccess ? "Diizinkan" : "Nonaktif"}
                    </Badge>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[18px] font-bold text-ink">Status Operasional Ruangan</h2>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["ALL", "Semua Ruang"],
              ["ACTIVE", "Aktif"],
              ["RECORDING", "Merekam"],
              ["EMPTY", "Kosong"],
            ] as [RoomFilter, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                filter === key ? "bg-pri text-white" : "bg-pril text-prid hover:bg-pri/20"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredRooms.length === 0 ? (
        <EmptyState
          title="Tidak ada ruang pada filter ini"
          description="Pilih filter lain untuk menampilkan daftar ruang kelas."
          action={
            <button type="button" onClick={() => setFilter("ALL")} className={btnSecondary}>
              Tampilkan Semua Ruang
            </button>
          }
        />
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full min-w-[660px] text-left text-[13px]">
            <thead className="bg-pril text-prid">
              <tr>
                {["Ruang", "Status", "Deteksi Dosen", "Rekaman", "Sesi & Waktu", "Aksi"].map(
                  (h) => (
                    <th key={h} className="px-4 py-3.5 font-semibold">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-pril">
              {filteredRooms.map((r) => (
                <tr key={r.id} className="transition-colors duration-150 hover:bg-pril/35">
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-ink">{r.name}</p>
                    <p className="text-xs text-mute">{r.id}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge t={r.active ? "ok" : "neu"}>{r.active ? "Aktif" : "Kosong"}</Badge>
                  </td>
                  <td className="px-4 py-3.5 text-ink">
                    {r.lecturerDetected ? r.lecturerName : "Belum terdeteksi"}
                  </td>
                  <td className="px-4 py-3.5">
                    <Badge t={r.recording ? "info" : "neu"}>
                      {r.recording ? "Merekam" : "Tidak merekam"}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-mute">
                    {r.lecture} · {r.sessionTime}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => syncRoom(r)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-pri hover:underline"
                    >
                      <RefreshCw size={13} aria-hidden="true" />
                      Ubah Status Ruang
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </>
  );
}
