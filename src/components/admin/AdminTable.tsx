import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function AdminTable({
  rows,
  editBasePath,
  deleteAction,
}: {
  rows: Array<{ id: string; title?: string; name?: string; slug: string; isPublished?: boolean; isFeatured?: boolean; status?: string | null }>;
  editBasePath: string;
  deleteAction?: (id: string) => Promise<void>;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#0B0F0D]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead className="border-b border-[rgba(157,255,63,0.14)] text-[10px] font-black uppercase tracking-[0.16em] text-white/48">
            <tr>
              <th className="px-5 py-4">Title</th>
              <th className="px-5 py-4">Slug</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Flags</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-5 py-4 font-heading font-bold uppercase text-white">{row.title ?? row.name}</td>
                <td className="px-5 py-4 text-sm text-white/55">{row.slug}</td>
                <td className="px-5 py-4 text-sm text-white/65">{row.status ?? (row.isPublished ? "published" : "draft")}</td>
                <td className="px-5 py-4 text-xs text-white/55">
                  {row.isFeatured ? "Featured" : "Standard"} / {row.isPublished ? "Published" : "Draft"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-4">
                    <Link href={`${editBasePath}/${row.id}/edit`} className="text-[11px] font-black uppercase tracking-[0.12em] text-[#9DFF3F]">
                      Edit
                    </Link>
                    {deleteAction && <DeleteButton action={deleteAction.bind(null, row.id)} />}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="p-8 text-center text-sm text-white/55">No content yet. Create the first item to publish it on the website.</p>}
    </div>
  );
}
