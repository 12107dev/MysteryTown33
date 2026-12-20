import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

export function SectionHead({ eyebrow, title, sub, action }: { eyebrow?: string; title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="font-display mb-2 text-sm font-bold uppercase tracking-[.3em] text-accent">{eyebrow}</div>}
        <h2 className="text-3xl font-black md:text-4xl">{title}</h2>
        {sub && <p className="mt-2 max-w-2xl text-mute">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="glass flex flex-col items-center rounded-3xl px-6 py-16 text-center">
      <div className="mb-4 grid size-16 place-items-center rounded-2xl bg-white/5 text-mute"><Inbox size={30} /></div>
      <div className="text-lg font-bold">{title}</div>
      {sub && <p className="mt-1 max-w-md text-sm text-mute">{sub}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pt-32 pb-14 grain">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,color-mix(in_srgb,var(--primary)_28%,transparent),transparent_70%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-5">
        <div className="font-display mb-3 text-sm font-bold uppercase tracking-[.3em] text-accent">{eyebrow}</div>
        <h1 className="rise text-4xl font-black md:text-6xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-mute">{sub}</p>}
      </div>
    </section>
  );
}

export const Skeleton = ({ className = "" }: { className?: string }) => <div className={`skeleton ${className}`} />;
