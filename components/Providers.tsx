"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { CircleCheck, CircleAlert, Info, X } from "lucide-react";

type Lang = "ar" | "en";
const LangCtx = createContext<{ lang: Lang; tr: (ar: string, en: string) => string }>({ lang: "ar", tr: (a) => a });
export const useT = () => useContext(LangCtx);

type Toast = { id: number; kind: "success" | "error" | "info"; text: string };
const ToastCtx = createContext<(text: string, kind?: Toast["kind"]) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function Providers({ lang, children }: { lang: Lang; children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const push = useCallback((text: string, kind: Toast["kind"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, kind, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  const value = useMemo(() => ({ lang, tr: (ar: string, en: string) => (lang === "en" ? en : ar) }), [lang]);
  const icons = { success: CircleCheck, error: CircleAlert, info: Info };
  const colors = { success: "text-emerald-400", error: "text-red-400", info: "text-sky-400" };
  return (
    <LangCtx.Provider value={value}>
      <ToastCtx.Provider value={push}>
        {children}
        <div className="fixed bottom-5 start-1/2 z-[100] flex w-[min(92vw,420px)] -translate-x-1/2 flex-col gap-2 rtl:translate-x-1/2" role="status" aria-live="polite">
          {toasts.map((t) => {
            const I = icons[t.kind];
            return (
              <div key={t.id} className="glass flex items-center gap-3 rounded-xl bg-black/70 px-4 py-3 shadow-2xl" style={{ animation: "toastIn .3s both" }}>
                <I className={colors[t.kind]} size={20} />
                <span className="flex-1 text-sm font-semibold">{t.text}</span>
                <button onClick={() => setToasts((x) => x.filter((y) => y.id !== t.id))} aria-label="close" className="text-mute hover:text-white"><X size={16} /></button>
              </div>
            );
          })}
        </div>
      </ToastCtx.Provider>
    </LangCtx.Provider>
  );
}
