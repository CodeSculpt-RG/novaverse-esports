import type { MetadataRoute } from "next";
import { getBlogs } from "@/lib/data/content";
import { absoluteUrl, blogPath, isArticleIndexable, pages } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogs({ publishedOnly: true });
  const urls = new Set(Object.keys(pages));
  for (const blog of blogs) {
    if (isArticleIndexable(blog.content)) urls.add(blogPath(blog.slug));
  }
  return Array.from(urls, (path) => ({ url: absoluteUrl(path) }));
}
