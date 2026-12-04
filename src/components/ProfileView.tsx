"use client";

import { KeyRound, LogOut, ShieldCheck, UserCircle2 } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btn, btnSecondary, Card, Head } from "@/components/ui";
import type { Role } from "@/lib/mock";

const roleNames: Record<Role, string> = {
  mahasiswa: "Mahasiswa",
  dosen: "Dosen",
  admin: "Admin Smart Class",
};

export default function ProfileView() {
  const { user, token, logout, loginAsDemo } = useAuth();
  if (!user) return null;

  const expiresAt = new Date(user.exp * 1000).toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <>
      <Head
        title="Profil & Sesi SuperApp"
        lead="Informasi akun terhubung dan detail token JWT aktif."
      />

      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-4 border-b border-pril pb-5">
            <div
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gold bg-pril text-prid"
              aria-hidden="true"
            >
              <UserCircle2 size={28} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[20px] font-bold text-ink">{user.name}</h2>
                <Badge t="soft">{roleNames[user.role]}</Badge>
              </div>
              <p className="mt-0.5 text-[13px] text-mute">{user.unit}</p>
            </div>
          </div>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium text-mute">Email Kampus</dt>
              <dd className="mt-0.5 text-[14px] font-semibold text-ink">{user.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-mute">Nomor Identitas</dt>
              <dd className="mt-0.5 text-[14px] font-semibold text-ink">{user.identifier}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-mute">Subject ID (JWT sub)</dt>
              <dd className="mt-0.5 text-[14px] font-semibold text-ink">{user.sub}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-mute">Penerbit Token (iss)</dt>
              <dd className="mt-0.5 text-[14px] font-semibold text-ink">{user.iss}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-pril pt-5">
            <button type="button" onClick={logout} className={btn}>
              <LogOut size={16} aria-hidden="true" />
              Keluar dari Akun
            </button>
          </div>
        </Card>

        <Card className="lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <div
              className="grid h-9 w-9 place-items-center rounded-md bg-pril text-pri"
              aria-hidden="true"
            >
              <KeyRound size={18} />
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-ink">Status Token JWT</h2>
              <p className="text-xs text-mute">Berlaku hingga {expiresAt}</p>
            </div>
          </div>

          <div className="mt-4 rounded-md bg-bg p-3">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-ok">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Token aktif di sesi browser</span>
            </div>
            <p className="break-all font-mono text-xs text-mute">
              {token ? `${token.slice(0, 48)}...` : "Tidak ada token"}
            </p>
          </div>

          <div className="mt-5 border-t border-pril pt-4">
            <p className="text-xs font-semibold text-mute">
              Ganti Peran Uji Coba (Simulasi JWT SuperApp)
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {(["mahasiswa", "dosen", "admin"] as Role[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => loginAsDemo(r)}
                  disabled={user.role === r}
                  className={btnSecondary}
                >
                  <span className="capitalize">{r}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
