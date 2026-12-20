"use client";
import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { EmptyState } from "./ui";
import { useT } from "./Providers";

export type RuleView = { id: number; category: string; title: string; body: string };

export function RulesClient({ rules, cats }: { rules: RuleView[]; cats: { key: string; label: string }[] }) {
  const { tr } = useT();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(
    () => rules.filter((r) => (cat === "all" || r.category === cat) && (r.title + r.body).toLowerCase().includes(q.toLowerCase())),
    [rules, cat, q]
  );
  const label = (k: string) => cats.find((c) => c.key === k)?.label ?? k;
  return (
    <>
      <div className="relative mb-5">
        <Search size={18} className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-mute" />
        <input className="input ps-11" placeholder={tr("ابحث في القوانين...", "Search rules...")} value={q} onChange={(e) => setQ(e.target.value)} aria-label="search" />
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {[{ key: "all", label: tr("الكل", "All") }, ...cats].map((c) => (
          <button key={c.key} onClick={() => setCat(c.key)} className={`btn btn-sm ${cat === c.key ? "btn-primary" : "btn-ghost"}`}>
            {c.label} <span className="opacity-60">{c.key === "all" ? rules.length : rules.filter((r) => r.category === c.key).length}</span>
          </button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState title={tr("لا توجد قوانين مطابقة", "No matching rules")} sub={tr("جرّب كلمة بحث أخرى أو تصنيفاً آخر.", "Try another keyword or category.")} />
      ) : (
        <div className="grid gap-3">
          {list.map((r, i) => (
            <div key={r.id} className="card-premium overflow-hidden !rounded-2xl">
              <button className="flex w-full items-center gap-4 p-5 text-start" onClick={() => setOpen(open === r.id ? null : r.id)} aria-expanded={open === r.id}>
                <span className="font-display grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15 font-bold text-primary">{i + 1}</span>
                <span className="flex-1"><span className="block font-black">{r.title}</span><span className="text-xs text-accent">{label(r.category)}</span></span>
                <ChevronDown className={`text-mute transition ${open === r.id ? "rotate-180" : ""}`} size={20} />
              </button>
              {open === r.id && <div className="pop border-t border-line px-5 py-4 ps-[76px] leading-8 text-white/80 whitespace-pre-line">{r.body}</div>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
