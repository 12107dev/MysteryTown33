import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";
import { SESSION_COOKIE as COOKIE, secretKey, verifyToken, type Role, type Session } from "./token";
export type { Role, Session };

const MAX_AGE = 60 * 60 * 8;
const ADMIN: Session = { uid: 1, email: "admin", name: "Admin", role: "admin" };

export function adminConfigured() {
  return (process.env.ADMIN_PASSWORD ?? "").length >= 8 && (process.env.AUTH_SECRET ?? "").length >= 32;
}
export function checkAdminPassword(input: string) {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(process.env.ADMIN_PASSWORD ?? "").digest();
  return adminConfigured() && timingSafeEqual(a, b);
}
export async function createSession() {
  const token = await new SignJWT({ ...ADMIN }).setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(secretKey());
  (await cookies()).set(COOKIE, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: MAX_AGE });
}
export async function destroySession() { (await cookies()).delete(COOKIE); }
export async function getSession(): Promise<Session | null> {
  if (!adminConfigured()) return null;
  return verifyToken((await cookies()).get(COOKIE)?.value);
}
