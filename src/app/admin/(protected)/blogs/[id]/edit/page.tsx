import { notFound } from "next/navigation";
import { saveBlog } from "@/app/admin/actions";

import { ContentForm } from "@/components/admin/ContentForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { blogFields } from "../../new/page";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = createSupabaseAdminClient();
  const { data: blog } = await supabase.from("blogs").select("*").eq("id", id).single();
  if (!blog) notFound();

  return (
    <>
      <PageHeader title="Edit Blog" description="Update blog content, category, and publishing state." />
      <ContentForm
        fields={blogFields}
        action={saveBlog.bind(null, id)}
        cancelHref="/admin/blogs"
        submitLabel="Save Blog"
        defaults={{
          title: blog.title,
          slug: blog.slug,
          excerpt: blog.excerpt || undefined,
          content: blog.content || undefined,
          coverImageUrl: blog.cover_image_url || undefined,
          category: blog.category || undefined,
          author: blog.author || undefined,
          isFeatured: blog.is_featured,
          isPublished: blog.is_published,
        }}
      />
    </>
  );
}
