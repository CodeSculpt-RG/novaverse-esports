import { deletePartner } from "@/app/admin/actions";

import { AdminTable } from "@/components/admin/AdminTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getPartners } from "@/lib/data/content";

export default async function AdminPartnersPage() {
  await requireAdmin();
  const partners = await getPartners({ useAdmin: true });

  return (
    <>
      <PageHeader title="Partners" description="Manage sponsor and partner logos, categories, and website links." actionHref="/admin/partners/new" actionLabel="New Partner" />
      <AdminTable rows={partners} editBasePath="/admin/partners" deleteAction={deletePartner} />
    </>
  );
}
