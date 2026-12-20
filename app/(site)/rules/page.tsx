import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { getRules } from "@/lib/queries";
import { PageHero } from "@/components/ui";
import { RulesClient } from "@/components/RulesClient";
import { RULE_CATEGORIES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "القوانين" };

export default async function RulesPage() {
  const { tr, pick, lang } = await getI18n();
  const rules = await getRules();
  return (
    <>
      <PageHero eyebrow={tr("القوانين", "Rules")} title={tr("قوانين المدينة", "City rules")} sub={tr("القوانين الظاهرة حالياً نصوص تجريبية تُستبدل من لوحة الإدارة.", "The rules shown are placeholder text that staff replace from the admin dashboard.")} />
      <div className="mx-auto max-w-4xl px-5 py-12">
        <RulesClient rules={rules.map((r) => ({ id: r.id, category: r.category, title: pick(r, "title"), body: pick(r, "body") }))} cats={RULE_CATEGORIES.map((c) => ({ key: c.key, label: lang === "en" ? c.en : c.ar }))} />
      </div>
    </>
  );
}
