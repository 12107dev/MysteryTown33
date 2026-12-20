import { jwtVerify } from "jose";

export type Role = "admin" | "editor";
export type Session = { uid: number; email: string; name: string; role: Role };
export const SESSION_COOKIE = "mt_session";

export function secretKey() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be set (>= 32 chars)");
  return new TextEncoder().encode(s);
}

export async function verifyToken(token?: string): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return { uid: Number(payload.uid), email: String(payload.email), name: String(payload.name), role: payload.role as Role };
  } catch {
    return null;
  }
}
