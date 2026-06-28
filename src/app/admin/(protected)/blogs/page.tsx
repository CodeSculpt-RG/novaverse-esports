import { deleteBlog } from "@/app/admin/actions";

import { AdminTable } from "@/components/admin/AdminTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { getBlogs } from "@/lib/data/content";

export default async function AdminBlogsPage() {
  await requireAdmin();
  const blogs = await getBlogs({ useAdmin: true });

  return (
    <>
      <PageHeader title="Blogs" description="Manage editorial posts, announcements, and community stories." actionHref="/admin/blogs/new" actionLabel="New Blog" />
      <AdminTable rows={blogs} editBasePath="/admin/blogs" deleteAction={deleteBlog} />
    </>
  );
}
