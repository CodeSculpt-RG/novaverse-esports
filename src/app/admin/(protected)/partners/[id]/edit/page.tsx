import { notFound } from "next/navigation";
import { savePartner } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { partnerFields } from "../../new/page";

export default async function EditPartnerPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = createSupabaseAdminClient();
  const { data: partner } = await supabase.from("partners").select("*").eq("id", id).single();
  if (!partner) notFound();

  return (
    <>
      <PageHeader title="Edit Partner" description="Update partner visibility, logo, and profile details." />
      <ContentForm
        fields={partnerFields}
        action={savePartner.bind(null, id)}
        cancelHref="/admin/partners"
        submitLabel="Save Partner"
        defaults={{
          name: partner.name,
          slug: partner.slug,
          logoUrl: partner.logo_url || undefined,
          websiteUrl: partner.website_url || undefined,
          description: partner.description || undefined,
          category: partner.category || undefined,
          isFeatured: partner.is_featured,
          isPublished: partner.is_published,
        }}
      />
    </>
  );
}
