
import { PageHeader } from "@/components/admin/PageHeader";
import { getBlogs, getEvents, getPartners, getServices } from "@/lib/data/content";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export default async function AdminDashboardPage() {
  await requireAdmin();
  const [events, blogs, partners, services] = await Promise.all([
    getEvents({ useAdmin: true }),
    getBlogs({ useAdmin: true }),
    getPartners({ useAdmin: true }),
    getServices({ useAdmin: true })
  ]);
  const cards = [
    { label: "Total Events", value: events.length },
    { label: "Published Blogs", value: blogs.filter((item) => item.isPublished).length },
    { label: "Active Partners", value: partners.filter((item) => item.isPublished).length },
    { label: "Services", value: services.length },
    { label: "Upcoming Events", value: events.filter((item) => item.status === "upcoming" || item.status === "live").length },
    { label: "Draft Content", value: [...events, ...blogs, ...partners, ...services].filter((item) => !item.isPublished).length },
  ];

  return (
    <>
      <PageHeader title="Dashboard" description="A quick operational overview of NovaVerse website content." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <article key={card.label} className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#0B0F0D] p-6">
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/48">{card.label}</p>
            <p className="mt-4 font-heading text-4xl font-black text-[#9DFF3F]">{card.value}</p>
          </article>
        ))}
      </div>
    </>
  );
}
