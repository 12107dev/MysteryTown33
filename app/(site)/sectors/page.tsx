import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getProducts, getSectors } from "@/lib/queries";
import { PageHero } from "@/components/ui";
import { SectorsClient } from "@/components/SectorsClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "القطاعات" };

export default async function SectorsPage() {
  const { tr, pick } = await getI18n();
  const [s, sectors, products] = await Promise.all([getSettings(), getSectors(), getProducts()]);
  const prod = products.find((p) => p.category === "sectors");
  const features = prod?.features ?? [];
  const fallbackDesc = tr("قطاع مستقل قابل للتملّك داخل المدينة.", "An independent sector available for ownership.");
  return (
    <>
      <PageHero eyebrow={tr("القطاعات", "Sectors")} title={tr("قطاعات المدينة", "City sectors")} sub={tr("اختر القطاع الذي يعكس هويتك، وتحقق من حالته: متاح أو مباع.", "Pick the sector that fits your identity and check its status: available or sold.")} />
      <div className="mx-auto max-w-7xl px-5 py-12">
        <SectorsClient
          sectors={sectors.map((x) => ({ id: x.id, slug: x.slug, code: x.code, name: pick(x, "name"), desc: pick(x, "description") || fallbackDesc, icon: x.icon, accent: x.accent, status: x.status }))}
          features={features}
          price={prod ? Number(prod.price) : 0}
          productSlug={prod?.slug ?? ""}
          ticketUrl={s.discordTicket}
        />
      </div>
    </>
  );
}
