import { NextResponse } from "next/server";
import { getSession, type Role, type Session } from "./auth";

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (message: string, status = 400, extra?: object) => json({ ok: false, error: message, ...extra }, status);

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || "local").trim();
}

/** Block cross-site writes: Origin (when present) must match the Host. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser clients / same-origin GET-style fetches
  try {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

const hits = new Map<string, number[]>();
/** Tiny in-memory sliding-window limiter (per instance). Use Redis/Upstash for multi-instance deployments. */
export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const arr = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (arr.length >= max) {
    hits.set(key, arr);
    return false;
  }
  arr.push(now);
  hits.set(key, arr);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return true;
}

export async function requireSession(req: Request, roles?: Role[]): Promise<Session | Response> {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const s = await getSession();
  if (!s) return fail("Unauthorized", 401);
  if (roles && !roles.includes(s.role)) return fail("Forbidden", 403);
  return s;
}
