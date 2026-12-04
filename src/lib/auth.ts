import type { Role } from "@/lib/mock";

export interface AuthUser {
  sub: string;
  name: string;
  email: string;
  role: Role;
  identifier: string;
  unit: string;
  exp: number;
  iss: string;
}

const TOKEN_KEY = "box_archive_jwt";

export const DEMO_USERS: Record<Role, Omit<AuthUser, "exp" | "iss">> = {
  mahasiswa: {
    sub: "mhs-2108101001",
    name: "Arham Pratama",
    email: "arham.pratama@student.kampus.ac.id",
    role: "mahasiswa",
    identifier: "NIM 2108101001",
    unit: "Semester 5 · Teknik Informatika",
  },
  dosen: {
    sub: "dsn-19820412002",
    name: "Dr. Siti Aminah, M.T.",
    email: "siti.aminah@dosen.kampus.ac.id",
    role: "dosen",
    identifier: "NIDN 0012048202",
    unit: "Dosen Pengampu · Teknik Informatika",
  },
  admin: {
    sub: "adm-upttik001",
    name: "Hendra Wijaya",
    email: "hendra.iot@staff.kampus.ac.id",
    role: "admin",
    identifier: "NIP 199003152019031",
    unit: "Admin Smart Class · UPT TIK",
  },
};

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((input.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/**
 * Membuat token JWT simulasi dengan format standar header.payload.signature
 * untuk kebutuhan pengujian integrasi SuperApp sebelum backend auth aktif.
 */
export function createDemoJwt(role: Role): string {
  const header = toBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = toBase64Url(
    JSON.stringify({
      ...DEMO_USERS[role],
      iss: "superapp-kampus-auth",
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8,
    })
  );
  return `${header}.${payload}.superapp-demo-signature`;
}

export function parseJwt(token: string): AuthUser | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const raw = JSON.parse(fromBase64Url(parts[1])) as Partial<AuthUser>;
    if (!raw.role || !["mahasiswa", "dosen", "admin"].includes(raw.role)) return null;
    if (raw.exp && raw.exp * 1000 < Date.now()) return null;
    return {
      sub: raw.sub ?? "user",
      name: raw.name ?? "Pengguna SuperApp",
      email: raw.email ?? "",
      role: raw.role as Role,
      identifier: raw.identifier ?? "",
      unit: raw.unit ?? "SuperApp Kampus",
      exp: raw.exp ?? Math.floor(Date.now() / 1000) + 3600,
      iss: raw.iss ?? "superapp-kampus-auth",
    };
  } catch {
    return null;
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}
