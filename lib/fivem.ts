export type ServerStatus = {
  online: boolean;
  players: number;
  max: number;
  name: string;
  source: "direct" | "cfx" | "none";
  checkedAt: number;
  error?: string;
};

async function getJson(url: string, ms = 4500) {
  const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(ms), headers: { "user-agent": "MysteryTownSite/1.0" } });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

const strip = (s: string) => s.replace(/\^[0-9]/g, "").trim();

/**
 * Real status from the FiveM server itself (info.json + players.json), falling back to the Cfx.re
 * server frontend API using the join code. Never fabricates "online": if both fail, online=false with the reason.
 */
export async function fetchServerStatus(opts: { host: string; port: number; cfxCode: string; fallbackName: string }): Promise<ServerStatus> {
  const base = process.env.FIVEM_SERVER_URL || `http://${opts.host}:${opts.port}`;
  const errors: string[] = [];
  if (opts.host || process.env.FIVEM_SERVER_URL) {
    try {
      const [info, players] = await Promise.all([getJson(`${base}/info.json`), getJson(`${base}/players.json`)]);
      return {
        online: true,
        players: Array.isArray(players) ? players.length : 0,
        max: Number(info?.vars?.sv_maxClients ?? 0) || 0,
        name: strip(String(info?.vars?.sv_projectName ?? info?.vars?.sv_hostname ?? opts.fallbackName)) || opts.fallbackName,
        source: "direct",
        checkedAt: Date.now(),
      };
    } catch (e) {
      errors.push("direct: " + (e as Error).message);
    }
  }
  if (opts.cfxCode) {
    try {
      const d = await getJson(`https://servers-frontend.fivem.net/api/servers/single/${encodeURIComponent(opts.cfxCode)}`);
      const x = d?.Data;
      if (x) {
        return {
          online: true,
          players: Number(x.clients ?? 0),
          max: Number(x.sv_maxclients ?? x.vars?.sv_maxClients ?? 0),
          name: strip(String(x.vars?.sv_projectName ?? x.hostname ?? opts.fallbackName)) || opts.fallbackName,
          source: "cfx",
          checkedAt: Date.now(),
        };
      }
      errors.push("cfx: empty");
    } catch (e) {
      errors.push("cfx: " + (e as Error).message);
    }
  }
  return { online: false, players: 0, max: 0, name: opts.fallbackName, source: "none", checkedAt: Date.now(), error: errors.join(" | ") };
}
