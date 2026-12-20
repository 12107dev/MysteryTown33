import type { Metadata } from "next";
import { getI18n } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { PageHero } from "@/components/ui";
import { JoinClient } from "@/components/JoinClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "دخول المدينة" };

export default async function JoinPage() {
  const { tr } = await getI18n();
  const s = await getSettings();
  return (
    <>
      <PageHero eyebrow={tr("دخول المدينة", "Join the city")} title={tr("ادخل السيرفر الآن", "Join the server")} sub={tr("اختر الطريقة الأنسب لك للاتصال بالمدينة.", "Pick the connection method that suits you best.")} />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <JoinClient j={{ serverName: s.serverName, cfxUrl: s.cfxUrl, f8: s.f8Command, direct: s.directCommand, ip: s.serverHost, ticket: s.discordTicket, invite: s.discordInvite }} />
      </div>
    </>
  );
}
