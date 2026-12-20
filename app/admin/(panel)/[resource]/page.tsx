import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { RESOURCES } from "@/lib/resources";
import { listRows } from "@/lib/crud";
import { ResourceManager } from "@/components/admin/ResourceManager";

export const dynamic = "force-dynamic";

export default async function ResourcePage({ params }: { params: Promise<{ resource: string }> }) {
  const res = RESOURCES[(await params).resource];
  if (!res) notFound();
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (!res.roles.includes(session.role)) redirect("/admin");
  const rows = JSON.parse(JSON.stringify(await listRows(res)));
  return (
    <>
      <h1 className="mb-6 text-2xl font-black md:text-3xl">{res.label}</h1>
      <ResourceManager resKey={res.key} singular={res.singular} fields={res.fields} initial={rows} canCreate={res.canCreate} canDelete={res.canDelete} />
    </>
  );
}
