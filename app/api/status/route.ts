import { fetchServerStatus, type ServerStatus } from "@/lib/fivem";
import { getSettings } from "@/lib/settings";
import { NextResponse } from "next/server";
const json = (d: unknown) => NextResponse.json(d);

export const dynamic = "force-dynamic";
let cache: { at: number; data: ServerStatus } | null = null;

export async function GET() {
  if (cache && Date.now() - cache.at < 15_000) return json(cache.data);
  const s = await getSettings();
  const data = await fetchServerStatus({ host: s.serverHost, port: Number(s.serverPort) || 30120, cfxCode: s.cfxCode, fallbackName: s.serverName });
  cache = { at: Date.now(), data };
  return json(data);
}
