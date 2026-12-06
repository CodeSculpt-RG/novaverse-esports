import { getBlogs } from "@/lib/data/content";
import { BlogGrid } from "@/components/blog/BlogGrid";

export async function BlogMagazine() {
  const blogs = await getBlogs({ publishedOnly: true });
  return <BlogGrid blogs={blogs.map((blog) => ({
    id: String(blog.id),
    slug: blog.slug,
    title: blog.title,
    category: blog.category ?? "NovaVerse",
    excerpt: blog.excerpt ?? "",
    coverImageUrl: blog.coverImageUrl ?? "/images/services/curated-ip.png",
  }))} />;
}
