import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { PageHero } from "@/components/ui";
import { getSettings } from "@/lib/settings";
import { ApplyClient } from "@/components/ApplyClient";

export const metadata: Metadata = { title: "التقديمات" };

export default async function ApplyPage() {
  const { tr } = await getI18n();
  const s = await getSettings();
  return (
    <>
      <PageHero eyebrow={tr("التقديمات", "Applications")} title={tr("قدّم الآن", "Apply now")} sub={tr("اختر نوع التقديم وأجب بصدق، ثم انسخ طلبك وأرسله في تذكرة Discord.", "Choose an application type, answer honestly, then paste it into a Discord ticket.")} />
      <div className="mx-auto max-w-6xl px-5 py-12"><ApplyClient ticketUrl={s.discordTicket} /></div>
    </>
  );
}
