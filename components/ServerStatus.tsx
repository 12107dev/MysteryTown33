"use client";
import { useEffect, useState } from "react";
import { Wifi, WifiOff, Users } from "lucide-react";
import { useT } from "./Providers";

export type Status = { online: boolean; players: number; max: number; name: string; source: string; checkedAt: number; error?: string };

export function useServerStatus(everyMs = 30_000) {
  const [s, setS] = useState<Status | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const r = await fetch("/api/status", { cache: "no-store" });
        const d = await r.json();
        if (alive) { setS(d); setFailed(false); }
      } catch { if (alive) setFailed(true); }
    };
    load();
    const t = setInterval(load, everyMs);
    return () => { alive = false; clearInterval(t); };
  }, [everyMs]);
  return { status: s, failed, loading: !s && !failed };
}

export function StatusBadge({ fallbackName, big }: { fallbackName: string; big?: boolean }) {
  const { status, failed, loading } = useServerStatus();
  const { tr } = useT();
  const online = !!status?.online;
  const pct = status && status.max ? Math.min(100, Math.round((status.players / status.max) * 100)) : 0;

  return (
    <div className={`glass rounded-2xl ${big ? "p-6" : "p-4"} text-start`} aria-live="polite">
      <div className="flex items-center gap-3">
        {loading ? (
          <div className="skeleton h-10 w-40" />
        ) : (
          <>
            <span className={`grid size-10 place-items-center rounded-xl ${online ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
              {online ? <Wifi size={20} /> : <WifiOff size={20} />}
            </span>
            <div className="min-w-0">
              <div className={`flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wider ${online ? "text-emerald-400" : "text-red-400"}`}>
                <span className={`size-2.5 rounded-full bg-current ${online ? "pulse-dot" : ""}`} />
                {failed ? tr("غير معروف", "UNKNOWN") : online ? "ONLINE" : "OFFLINE"}
              </div>
              <div className="truncate text-xs text-mute">{status?.name || fallbackName}</div>
            </div>
          </>
        )}
      </div>
      {!loading && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-1.5 text-mute"><Users size={15} /> {tr("اللاعبون", "Players")}</span>
            <b className="font-display text-lg">{online ? status!.players : "—"} <span className="text-mute">/ {online && status!.max ? status!.max : "—"}</span></b>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-700" style={{ width: `${online ? pct : 0}%` }} />
          </div>
          {!online && (
            <p className="mt-3 text-xs leading-6 text-mute">
              {failed
                ? tr("تعذّر قراءة الحالة الآن. سنعيد المحاولة تلقائياً.", "Couldn't read the status. Retrying automatically.")
                : tr("لم نتمكن من الوصول إلى السيرفر عبر FiveM API. قد يكون متوقفاً أو غير متاح للقراءة العامة.", "The server couldn't be reached via the FiveM API. It may be down or not publicly readable.")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Compact live stats for the community section. */
export function LivePlayers() {
  const { status, loading } = useServerStatus();
  if (loading) return <span className="skeleton inline-block h-8 w-16 align-middle" />;
  return <>{status?.online ? status.players : "—"}</>;
}
