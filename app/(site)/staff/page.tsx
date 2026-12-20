import type { Metadata } from "next";
import { UserRound } from "lucide-react";
import { getI18n } from "@/lib/i18n";
import { getStaff } from "@/lib/queries";
import { EmptyState, PageHero } from "@/components/ui";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "الطاقم الإداري" };

export default async function StaffPage() {
  const { tr, pick } = await getI18n();
  const staff = await getStaff();
  return (
    <>
      <PageHero eyebrow={tr("الطاقم", "Staff")} title={tr("الطاقم الإداري", "Staff team")} sub={tr("الأشخاص الذين يديرون المدينة ويحافظون على تجربة عادلة.", "The people who run the city and keep the experience fair.")} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        {staff.length === 0 ? (
          <EmptyState title={tr("لم تتم إضافة أعضاء الطاقم بعد", "No staff members added yet")} sub={tr("تضاف الأسماء من لوحة الإدارة.", "Names are added from the admin dashboard.")}
            action={<Link href="/apply" className="btn btn-primary">{tr("قدّم للإدارة", "Apply for staff")}</Link>} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {staff.map((m) => (
              <article key={m.id} className="card-premium reveal overflow-hidden text-center">
                <div className="relative h-52 bg-[radial-gradient(80%_80%_at_50%_0%,color-mix(in_srgb,var(--primary)_35%,transparent),#101013)]">
                  {m.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.image_url} alt={m.name} className="size-full object-cover" />
                  ) : (
                    <div className="grid size-full place-items-center text-white/20"><UserRound size={88} strokeWidth={1} /></div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="p-5 pt-1">
                  <h3 className="text-lg font-black">{m.name}</h3>
                  <div className="mt-1 text-sm font-bold text-accent">{pick(m, "role")}</div>
                  {m.specialty && <div className="mt-2 inline-block rounded-md bg-white/5 px-2.5 py-1 text-xs text-mute">{pick(m, "specialty")}</div>}
                  {m.bio && <p className="mt-3 text-sm leading-7 text-mute">{pick(m, "bio")}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
