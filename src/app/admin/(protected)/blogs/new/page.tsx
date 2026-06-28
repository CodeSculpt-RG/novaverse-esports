import { saveBlog } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export const blogFields = [
  { name: "title", label: "Title", required: true },
  { name: "slug", label: "Slug", required: true },
  { name: "category", label: "Category" },
  { name: "author", label: "Author" },
  { name: "coverImageUrl", label: "Cover Image URL", type: "url" as const },
  { name: "excerpt", label: "Excerpt", type: "textarea" as const },
  { name: "content", label: "Content", type: "textarea" as const },
  { name: "isFeatured", label: "Featured", type: "checkbox" as const },
  { name: "isPublished", label: "Published", type: "checkbox" as const },
];

export default async function NewBlogPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New Blog" description="Create a blog post or news update." />
      <ContentForm fields={blogFields} action={saveBlog.bind(null, null)} cancelHref="/admin/blogs" submitLabel="Create Blog" />
    </>
  );
}
