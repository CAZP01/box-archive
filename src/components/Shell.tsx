import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Archive,
  BookOpen,
  CalendarClock,
  Cpu,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  MonitorCheck,
  ShieldAlert,
  UserCircle2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "@/providers/AuthProvider";
import { Badge, btn, Card } from "@/components/ui";
import type { Role } from "@/lib/mock";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  matchPrefix?: string;
}

const navByRole: Record<Role, { main: NavItem[]; account: NavItem[] }> = {
  mahasiswa: {
    main: [
      { href: "/mahasiswa", label: "Dashboard", icon: LayoutDashboard },
      { href: "/mahasiswa/mata-kuliah", label: "Mata Kuliah", icon: BookOpen },
      {
        href: "/mahasiswa/arsip",
        label: "Arsip Perkuliahan",
        icon: Archive,
        matchPrefix: "/mahasiswa/arsip",
      },
      {
        href: "/mahasiswa/chatbot/L-101",
        label: "AI Chatbot",
        icon: MessageSquare,
        matchPrefix: "/mahasiswa/chatbot",
      },
    ],
    account: [{ href: "/mahasiswa/profil", label: "Profil & Sesi", icon: UserCircle2 }],
  },
  dosen: {
    main: [
      { href: "/dosen", label: "Dashboard", icon: LayoutDashboard },
      { href: "/dosen/mata-kuliah", label: "Mata Kuliah", icon: BookOpen },
      { href: "/dosen/sesi", label: "Sesi Perkuliahan", icon: CalendarClock },
      { href: "/dosen/perangkat", label: "Kontrol IoT Kelas", icon: Cpu },
      { href: "/dosen/arsip", label: "Arsip Perkuliahan", icon: Archive },
    ],
    account: [{ href: "/dosen/profil", label: "Profil & Sesi", icon: UserCircle2 }],
  },
  admin: {
    main: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/kelas", label: "Ruangan & Jadwal", icon: MonitorCheck },
    ],
    account: [{ href: "/admin/profil", label: "Profil & Sesi", icon: UserCircle2 }],
  },
};

const roleLabel: Record<Role, string> = {
  mahasiswa: "Mahasiswa",
  dosen: "Dosen",
  admin: "Admin Ruangan",
};

export default function Shell() {
  const { pathname: path } = useLocation();
  const navigate = useNavigate();
  const { user, isReady, logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const segment = path.split("/")[1];
  const routeRole: Role =
    segment === "dosen" || segment === "admin" || segment === "mahasiswa" ? segment : "mahasiswa";

  useEffect(() => {
    if (isReady && !user) {
      navigate("/login", { replace: true });
    }
  }, [isReady, user, navigate]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [path]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  if (!isReady || !user) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg p-6">
        <div className="flex items-center gap-3 rounded-lg border border-pril bg-white px-5 py-4">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-pri border-t-transparent" />
          <p className="text-[13px] font-medium text-mute">Memuat sesi JWT SuperApp...</p>
        </div>
      </div>
    );
  }

  const activeNav = navByRole[user.role];
  const unauthorized = user.role !== routeRole;

  const renderNavLinks = () => (
    <div className="flex flex-1 flex-col justify-between gap-6 p-3">
      <div className="space-y-5">
        <div>
          <p className="mb-2 px-3 text-xs font-semibold text-pril/80">Menu Utama</p>
          <ul className="space-y-1">
            {activeNav.main.map((item) => {
              const Icon = item.icon;
              const isActive = item.matchPrefix
                ? path.startsWith(item.matchPrefix)
                : path === item.href;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex min-h-[44px] items-center gap-3 rounded-md px-3 py-2 text-[13px] transition-all duration-150 ${
                      isActive
                        ? "bg-pril font-semibold text-prid"
                        : "font-medium text-white/90 hover:bg-pri/80 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="mb-2 px-3 text-xs font-semibold text-pril/80">Akun &amp; Sesi</p>
          <ul className="space-y-1">
            {activeNav.account.map((item) => {
              const Icon = item.icon;
              const isActive = path === item.href;
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group flex min-h-[44px] items-center gap-3 rounded-md px-3 py-2 text-[13px] transition-all duration-150 ${
                      isActive
                        ? "bg-pril font-semibold text-prid"
                        : "font-medium text-white/90 hover:bg-pri/80 hover:text-white"
                    }`}
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15 pt-3">
        <div className="mb-2 rounded-md bg-pri/45 p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13px] font-semibold text-white">{user.name}</p>
            <Badge t="soft">{roleLabel[user.role]}</Badge>
          </div>
          <p className="mt-1 truncate text-xs text-pril/85">{user.identifier}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="flex min-h-[44px] w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-white/90 transition-colors duration-150 hover:bg-bad/85 hover:text-white"
        >
          <LogOut size={17} aria-hidden="true" />
          <span>Keluar dari Sesi</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-bg md:flex">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-prid/20 bg-prid px-4 py-3 text-white md:hidden">
        <Link to={`/${user.role}`} className="flex items-center gap-2.5">
          <span
            className="grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-bold text-prid"
            aria-hidden="true"
          >
            BA
          </span>
          <div>
            <p className="text-[14px] font-bold leading-tight">Box Archive</p>
            <p className="text-xs text-pril/90">{roleLabel[user.role]}</p>
          </div>
        </Link>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Buka menu navigasi"
          className="grid h-11 w-11 place-items-center rounded-md text-white transition-colors duration-150 hover:bg-pri"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="fixed inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity"
            onClick={() => {
              setDrawerOpen(false);
              triggerRef.current?.focus();
            }}
            aria-hidden="true"
          />
          <aside
            id="mobile-nav-drawer"
            aria-label="Navigasi utama"
            className="relative z-50 flex h-full w-72 max-w-[85vw] flex-col bg-prid text-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-bold text-prid"
                  aria-hidden="true"
                >
                  BA
                </span>
                <span className="text-[16px] font-bold">Box Archive</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  triggerRef.current?.focus();
                }}
                aria-label="Tutup menu navigasi"
                className="grid h-10 w-10 place-items-center rounded-md text-white hover:bg-pri"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col overflow-y-auto">{renderNavLinks()}</nav>
          </aside>
        </div>
      )}

      <aside className="hidden bg-prid text-white md:sticky md:top-0 md:flex md:h-screen md:w-64 md:shrink-0 md:flex-col">
        <div className="border-b border-white/15 px-5 py-5">
          <Link to={`/${user.role}`} className="flex items-center gap-3">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-[13px] font-bold text-prid"
              aria-hidden="true"
            >
              BA
            </span>
            <div>
              <p className="text-[17px] font-bold leading-tight">Box Archive</p>
              <p className="text-xs text-pril/85">SuperApp Kampus</p>
            </div>
          </Link>
        </div>
        <nav className="flex flex-1 flex-col overflow-y-auto" aria-label="Menu utama">
          {renderNavLinks()}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        <div key={path} className="animate-page-enter mx-auto max-w-6xl">
          {unauthorized ? (
            <Card className="mx-auto mt-8 max-w-lg text-center">
              <div
                className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-bad/10 text-bad"
                aria-hidden="true"
              >
                <ShieldAlert size={22} />
              </div>
              <h1 className="text-[20px] font-bold text-ink">Akses Halaman Dibatasi</h1>
              <p className="mt-2 text-[13px] text-mute">
                Token JWT Anda saat ini terdaftar sebagai{" "}
                <strong className="text-ink">{roleLabel[user.role]}</strong>, sehingga halaman{" "}
                <span className="capitalize">{routeRole}</span> tidak dapat diakses.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <Link to={`/${user.role}`} className={btn}>
                  Kembali ke Dashboard {roleLabel[user.role]}
                </Link>
              </div>
            </Card>
          ) : (
            <Outlet />
          )}
        </div>
      </main>
    </div>
  );
}
