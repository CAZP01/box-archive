import { getStoredToken, createDemoJwt, parseJwt, type AuthUser } from "@/lib/auth";
import type { Role } from "@/lib/mock";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

function authHeaders(): Record<string, string> {
  const token = getStoredToken();
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const r = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function get<T>(path: string): Promise<T> {
  const r = await fetch(`${BASE}${path}`, {
    method: "GET",
    headers: authHeaders(),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export interface LoginResponse {
  access_token: string;
  token_type?: string;
  user?: AuthUser;
}

export async function loginRequest(
  email: string,
  password: string
): Promise<{ token: string; user: AuthUser; fromMock: boolean }> {
  try {
    const res = await post<LoginResponse>("/api/v1/auth/login", { email, password });
    const parsed = parseJwt(res.access_token);
    if (!parsed) throw new Error("Token JWT tidak valid");
    return { token: res.access_token, user: parsed, fromMock: false };
  } catch {
    // Fallback simulasi JWT lokal bila backend FastAPI belum dijalankan
    const lower = email.toLowerCase();
    let role: Role = "mahasiswa";
    if (lower.includes("dosen") || lower.includes("siti")) role = "dosen";
    else if (lower.includes("admin") || lower.includes("hendra") || lower.includes("staff")) role = "admin";
    const token = createDemoJwt(role);
    const user = parseJwt(token)!;
    return { token, user, fromMock: true };
  }
}

export type ChatAnswer = {
  answer: string;
  source_context?: string;
  is_out_of_context?: boolean;
  response_time_seconds?: number;
};

export async function askChatbot(
  lecture_id: string,
  student_id: string,
  question: string
): Promise<ChatAnswer> {
  try {
    return await post<ChatAnswer>("/api/v1/chatbot/query", {
      lecture_id,
      student_id,
      question,
    });
  } catch {
    return {
      answer:
        "(Simulasi RAG) Backend FastAPI belum terhubung. Saat terhubung, jawaban disusun dari potongan transkrip sesi yang paling relevan beserta sumber konteksnya.",
      source_context: `Transkrip sesi ${lecture_id}, segmen utama`,
      is_out_of_context: false,
      response_time_seconds: 0.42,
    };
  }
}

export async function clearChatHistory(lecture_id: string, student_id: string): Promise<boolean> {
  try {
    const r = await fetch(`${BASE}/api/v1/chatbot/history/${lecture_id}/${student_id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    return r.ok;
  } catch {
    return true;
  }
}

export async function getAdaptiveContent(lecture_id: string, is_present: boolean) {
  return get(`/api/v1/archives/adaptive-content?lecture_id=${encodeURIComponent(lecture_id)}&is_present=${is_present}`);
}

export async function controlDevice(
  room_id: string,
  device_type: string,
  action: "on" | "off"
): Promise<boolean> {
  try {
    await post("/api/v1/iot/control-device", { room_id, device_type, action });
    return true;
  } catch {
    return false;
  }
}

export async function updateRoomStatus(payload: {
  room_id: string;
  active: boolean;
  lecturer_detected: boolean;
  recording: boolean;
}) {
  try {
    await post("/api/v1/iot/room-status", payload);
    return true;
  } catch {
    return false;
  }
}
