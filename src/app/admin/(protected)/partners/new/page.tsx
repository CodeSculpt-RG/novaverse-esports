import { savePartner } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export const partnerFields = [
  { name: "name", label: "Name", required: true },
  { name: "slug", label: "Slug", required: true },
  { name: "category", label: "Category" },
  { name: "logoUrl", label: "Logo URL", type: "url" as const },
  { name: "websiteUrl", label: "Website URL", type: "url" as const },
  { name: "description", label: "Description", type: "textarea" as const },
  { name: "isFeatured", label: "Featured", type: "checkbox" as const },
  { name: "isPublished", label: "Published", type: "checkbox" as const },
];

export default async function NewPartnerPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New Partner" description="Add a sponsor, partner, or collaborator profile." />
      <ContentForm fields={partnerFields} action={savePartner.bind(null, null)} cancelHref="/admin/partners" submitLabel="Create Partner" />
    </>
  );
}
