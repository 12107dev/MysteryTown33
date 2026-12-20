import { checkAdminPassword, createSession } from "@/lib/auth";
import { clientIp, fail, json, rateLimit, sameOrigin } from "@/lib/http";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  if (!rateLimit("login:" + clientIp(req), 8, 15 * 60_000)) return fail("محاولات كثيرة، حاول بعد 15 دقيقة", 429);
  const b = await req.json().catch(() => null);
  if (!b || !checkAdminPassword(String(b.password ?? ""))) return fail("كلمة المرور غير صحيحة (أو ADMIN_PASSWORD غير مضبوط في .env)", 401);
  await createSession();
  return json({ ok: true });
}
