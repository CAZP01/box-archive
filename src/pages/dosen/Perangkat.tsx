import { useState } from "react";
import { Lightbulb, Power, Projector, ShieldCheck, Wind } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btnSecondary, Card, EmptyState, Head } from "@/components/ui";
import { controlDevice } from "@/lib/api";
import { rooms, scheduleAssignments } from "@/lib/mock";

type DeviceType = "ac" | "lampu" | "proyektor";

const deviceMeta: Record<DeviceType, { label: string; icon: typeof Wind }> = {
  ac: { label: "AC Ruangan", icon: Wind },
  lampu: { label: "Lampu Kelas", icon: Lightbulb },
  proyektor: { label: "Proyektor", icon: Projector },
};

export default function DosenPerangkatPage() {
  const { user } = useAuth();
  const lecturerFirst = user?.name.split(",")[0] ?? "Dr. Siti Aminah";

  const assignedSchedules = scheduleAssignments.filter(
    (s) => s.lecturerName.includes(lecturerFirst) || s.lecturerName.includes("Siti Aminah")
  );
  const assignedRoomIds = new Set(assignedSchedules.map((s) => s.roomId));
  const myRooms = rooms.filter((r) => assignedRoomIds.has(r.id));

  const [st, setSt] = useState<Record<string, Record<DeviceType, boolean>>>(
    Object.fromEntries(rooms.map((r) => [r.id, { ...r.devices }]))
  );
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const toggle = async (roomId: string, device: DeviceType) => {
    const next = !st[roomId][device];
    setBusyKey(`${roomId}-${device}`);
    const ok = await controlDevice(roomId, device, next ? "on" : "off");
    setMsg({
      ok,
      t: ok
        ? `${deviceMeta[device].label} di ${roomId} berhasil ${next ? "dinyalakan" : "dimatikan"}.`
        : `Perintah ${deviceMeta[device].label} ke ${roomId} dikirim dalam mode simulasi lokal (backend belum terhubung).`,
    });
    setSt((s) => ({ ...s, [roomId]: { ...s[roomId], [device]: next } }));
    setBusyKey(null);
  };

  const turnOffAll = async (roomId: string) => {
    setBusyKey(`${roomId}-all`);
    await Promise.all([
      controlDevice(roomId, "ac", "off"),
      controlDevice(roomId, "lampu", "off"),
      controlDevice(roomId, "proyektor", "off"),
    ]);
    setSt((s) => ({ ...s, [roomId]: { ac: false, lampu: false, proyektor: false } }));
    setMsg({
      ok: true,
      t: `Seluruh perangkat kelas di ${roomId} telah dimatikan.`,
    });
    setBusyKey(null);
  };

  return (
    <>
      <Head
        title="Kontrol Perangkat IoT Kelas"
        lead="Kendalikan AC, lampu, dan proyektor pada ruang kelas yang ditugaskan kepada Anda."
      />

      {msg && (
        <div
          role="status"
          className={`mb-5 rounded-md border px-4 py-3 text-[13px] font-medium ${
            msg.ok
              ? "border-pri/25 bg-pril text-prid"
              : "border-warn/30 bg-warn/10 text-warn"
          }`}
        >
          {msg.t}
        </div>
      )}

      {myRooms.length === 0 ? (
        <EmptyState
          title="Belum ada ruang kelas dengan akses IoT"
          description="Admin belum mencocokkan jadwal mata kuliah Anda dengan ruang kelas yang memiliki akses kontrol IoT."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {myRooms.map((r) => {
            const schedule = assignedSchedules.find((s) => s.roomId === r.id);
            const hasIotAccess = schedule?.iotAccess ?? false;
            const onCount = Object.values(st[r.id]).filter(Boolean).length;

            return (
              <Card key={r.id} interactive className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h2 className="text-[18px] font-bold text-ink">{r.name}</h2>
                      <p className="text-xs text-mute">
                        {schedule
                          ? `${schedule.courseCode} · ${schedule.courseName} (${schedule.day}, ${schedule.time})`
                          : r.building}
                      </p>
                    </div>
                    <Badge t={hasIotAccess ? "ok" : "neu"}>
                      <ShieldCheck size={13} aria-hidden="true" />
                      {hasIotAccess ? "Akses IoT Aktif" : "Akses Terbatas"}
                    </Badge>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {(["ac", "lampu", "proyektor"] as DeviceType[]).map((d) => {
                      const isOn = st[r.id][d];
                      const Icon = deviceMeta[d].icon;
                      const isBusy = busyKey === `${r.id}-${d}`;
                      return (
                        <li
                          key={d}
                          className="flex items-center justify-between rounded-md border border-pril bg-bg px-3.5 py-2.5 transition-colors duration-150 hover:border-pri/30"
                        >
                          <div className="flex items-center gap-2.5">
                            <div
                              className={`grid h-9 w-9 place-items-center rounded-md transition-colors ${
                                isOn ? "bg-pri text-white" : "bg-white text-mute"
                              }`}
                              aria-hidden="true"
                            >
                              <Icon size={17} />
                            </div>
                            <div>
                              <p className="text-[13px] font-semibold text-ink">
                                {deviceMeta[d].label}
                              </p>
                              <p className="text-xs text-mute">{isOn ? "Menyala" : "Mati"}</p>
                            </div>
                          </div>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={isOn}
                            aria-label={`Ubah status ${deviceMeta[d].label} di ${r.name}`}
                            disabled={!hasIotAccess || isBusy}
                            onClick={() => toggle(r.id, d)}
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 disabled:opacity-40 ${
                              isOn ? "bg-pri" : "bg-neu/40"
                            }`}
                          >
                            <span
                              className={`inline-block h-6 w-6 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                                isOn ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => turnOffAll(r.id)}
                  disabled={!hasIotAccess || onCount === 0 || busyKey === `${r.id}-all`}
                  className={`${btnSecondary} w-full`}
                >
                  <Power size={15} aria-hidden="true" />
                  Matikan Semua Perangkat ({onCount} aktif)
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </>
  );
}
