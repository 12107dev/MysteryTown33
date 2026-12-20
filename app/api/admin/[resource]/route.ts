import { RESOURCES } from "@/lib/resources";
import { coerce, insertRow, listRows } from "@/lib/crud";
import { READONLY_MSG } from "@/lib/store";
import { fail, json, requireSession } from "@/lib/http";

type Ctx = { params: Promise<{ resource: string }> };

export async function GET(req: Request, { params }: Ctx) {
  const res = RESOURCES[(await params).resource];
  if (!res) return fail("Not found", 404);
  const s = await requireSession(req, res.roles);
  if (s instanceof Response) return s;
  return json({ ok: true, rows: await listRows(res) });
}

export async function POST(req: Request, { params }: Ctx) {
  const res = RESOURCES[(await params).resource];
  if (!res || !res.canCreate) return fail("Not found", 404);
  const s = await requireSession(req, res.roles);
  if (s instanceof Response) return s;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid JSON");
  const { out, errors } = coerce(res, body, false);
  if (Object.keys(errors).length) return json({ ok: false, error: "Validation failed", errors }, 422);
  try {
    const row = await insertRow(res, out);
    return json({ ok: true, row });
  } catch {
    return fail(READONLY_MSG, 503);
  }
}
