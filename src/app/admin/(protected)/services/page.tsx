import { saveService } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getServices } from "@/lib/data/content";

const serviceFields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", required: true },
  { name: "order", label: "Display Order", type: "number" as const },
  { name: "shortDescription", label: "Short Description", type: "textarea" as const },
  { name: "fullDescription", label: "Full Description", type: "textarea" as const },
  { name: "includedItems", label: "Included Items (one per line)", type: "textarea" as const },
  { name: "isPublished", label: "Published", type: "checkbox" as const },
];

export default async function AdminServicesPage() {
  await requireAdmin();
  const services = await getServices({ useAdmin: true });
  const firstService = services[0];

  return (
    <>
      <PageHeader title="Services" description="Manage homepage and services page offerings. Use the form to add the next service item." />
      <div className="grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <div className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#0B0F0D] p-5">
          <h2 className="mb-4 font-heading text-xl font-black uppercase">Current Services</h2>
          <div className="space-y-3">
            {services.map((service) => (
              <article key={service.id} className="rounded-md border border-white/10 bg-white/[0.03] p-4">
                <p className="font-bold text-white">{service.title}</p>
                <p className="mt-1 text-sm text-white/55">{service.slug}</p>
              </article>
            ))}
          </div>
        </div>
        <ContentForm
          fields={serviceFields}
          action={saveService.bind(null, null)}
          cancelHref="/admin/dashboard"
          submitLabel="Create Service"
          defaults={{ order: firstService ? firstService.order + 1 : 0 }}
        />
      </div>
    </>
  );
}
