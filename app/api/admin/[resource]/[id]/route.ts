import { RESOURCES } from "@/lib/resources";
import { coerce, updateRow, deleteRow } from "@/lib/crud";
import { READONLY_MSG } from "@/lib/store";
import { fail, json, requireSession } from "@/lib/http";

type Ctx = { params: Promise<{ resource: string; id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { resource, id } = await params;
  const res = RESOURCES[resource];
  const n = Number(id);
  if (!res || !Number.isInteger(n)) return fail("Not found", 404);
  const s = await requireSession(req, res.roles);
  if (s instanceof Response) return s;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid JSON");
  const { out, errors } = coerce(res, body, true);
  if (Object.keys(errors).length) return json({ ok: false, error: "Validation failed", errors }, 422);

  try {
    const row = await updateRow(res, n, out);
    if (!row) return fail("Not found", 404);
    return json({ ok: true, row });
  } catch {
    return fail(READONLY_MSG, 503);
  }
}

export async function DELETE(req: Request, { params }: Ctx) {
  const { resource, id } = await params;
  const res = RESOURCES[resource];
  const n = Number(id);
  if (!res || !res.canDelete || !Number.isInteger(n)) return fail("Not found", 404);
  const s = await requireSession(req, res.roles);
  if (s instanceof Response) return s;
  try { await deleteRow(res, n); } catch { return fail(READONLY_MSG, 503); }
  return json({ ok: true });
}
