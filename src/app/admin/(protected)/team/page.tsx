
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getTeamMembers } from "@/lib/data/content";

export default async function AdminTeamPage() {
  await requireAdmin();
  const members = await getTeamMembers({ useAdmin: true });

  return (
    <>
      <PageHeader title="Team" description="Team member management schema is ready. Add full CRUD here when leadership profiles need frequent editing." />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <article key={member.id} className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#0B0F0D] p-5">
            <p className="font-heading text-lg font-black uppercase text-white">{member.name}</p>
            <p className="mt-2 text-[11px] font-black uppercase tracking-[0.14em] text-[#9DFF3F]">{member.role}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/62">{member.bio}</p>
          </article>
        ))}
      </div>
    </>
  );
}
