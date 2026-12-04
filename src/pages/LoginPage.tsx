import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, GraduationCap, BookOpenCheck, Cpu } from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { btn, btnSecondary, Card, ErrorState } from "@/components/ui";
import type { Role } from "@/lib/mock";

const roleCards: { role: Role; title: string; subtitle: string; icon: typeof GraduationCap }[] = [
  {
    role: "mahasiswa",
    title: "Masuk sebagai Mahasiswa",
    subtitle: "Arsip kuliah, ringkasan, materi adaptif, dan AI Chatbot",
    icon: GraduationCap,
  },
  {
    role: "dosen",
    title: "Masuk sebagai Dosen",
    subtitle: "Sesi kuliah, arsip AI, dan kontrol IoT kelas",
    icon: BookOpenCheck,
  },
  {
    role: "admin",
    title: "Masuk sebagai Admin",
    subtitle: "Kelola ruangan, jadwal mata kuliah, dan akses dosen",
    icon: Cpu,
  },
];

export default function LoginPage() {
  const { user, isReady, login, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isReady && user) {
      navigate(`/${user.role}`, { replace: true });
    }
  }, [isReady, user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Masukkan alamat email kampus yang valid.");
      return;
    }
    if (password.length < 4) {
      setError("Kata sandi minimal 4 karakter.");
      return;
    }

    setBusy(true);
    try {
      await login(trimmedEmail, password);
    } catch {
      setError("Gagal memverifikasi kredensial. Periksa kembali email dan kata sandi Anda.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg px-4 py-8 md:flex md:items-center md:justify-center md:px-8">
      <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-12 lg:items-center">
        <section className="lg:col-span-5">
          <div className="inline-flex items-center gap-3 rounded-lg bg-prid px-3.5 py-2 text-white">
            <span
              className="grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-bold text-prid"
              aria-hidden="true"
            >
              BA
            </span>
            <div>
              <p className="text-xs font-medium text-pril">SuperApp Kampus</p>
              <p className="text-[14px] font-bold leading-tight">Box Archive</p>
            </div>
          </div>

          <h1 className="mt-6 text-[32px] font-bold leading-tight tracking-tight text-ink md:text-[40px]">
            Smart Class dan Arsip Perkuliahan Terintegrasi
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-mute">
            Satu akun SuperApp dengan autentikasi JWT untuk mengakses ringkasan materi, transkrip,
            materi adaptif, AI Chatbot, serta kontrol perangkat ruang kelas.
          </p>

          <div className="mt-6 rounded-lg border border-pril bg-white p-4">
            <div className="flex items-start gap-3">
              <div
                className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-pril text-pri"
                aria-hidden="true"
              >
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2 className="text-[14px] font-semibold text-ink">Autentikasi JWT Terpusat</h2>
                <p className="mt-0.5 text-xs leading-relaxed text-mute">
                  Token sesi dari portal SuperApp menentukan hak akses dashboard Mahasiswa, Dosen,
                  atau Admin secara otomatis.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7">
          <Card className="p-6 md:p-8">
            <h2 className="text-[20px] font-bold text-ink">Masuk ke Box Archive</h2>
            <p className="mt-1 text-[13px] text-mute">
              Gunakan kredensial akun kampus Anda untuk menerima token JWT sesi.
            </p>

            {error && (
              <div className="mt-4">
                <ErrorState message={error} />
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold text-ink">
                  Email Kampus
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@kampus.ac.id"
                    className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white pl-10 pr-3.5 text-[14px] text-ink transition-colors duration-150 placeholder:text-neu focus:border-pri"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-1.5 block text-[13px] font-semibold text-ink"
                >
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mute"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPass ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="min-h-[44px] w-full rounded-md border border-neu/35 bg-white pl-10 pr-12 text-[14px] text-ink transition-colors duration-150 placeholder:text-neu focus:border-pri"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    className="absolute right-1.5 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-sm text-mute transition-colors duration-150 hover:bg-pril hover:text-prid"
                  >
                    {showPass ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={busy} className={`${btn} w-full`}>
                {busy ? "Memverifikasi token JWT..." : "Masuk dengan Akun SuperApp"}
              </button>
            </form>

            <div className="mt-6 border-t border-pril pt-5">
              <p className="text-xs font-semibold text-mute">
                Pratinjau Peran JWT (Simulasi Portal SuperApp)
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {roleCards.map(({ role, title, subtitle, icon: Icon }) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => loginAsDemo(role)}
                    className={`${btnSecondary} flex-col items-start justify-start p-3 text-left`}
                  >
                    <span className="flex w-full items-center justify-between">
                      <span className="capitalize">{role}</span>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className="mt-1 text-xs font-normal text-mute">{subtitle}</span>
                    <span className="sr-only">{title}</span>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
