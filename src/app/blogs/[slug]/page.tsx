import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getBlogBySlug } from "@/lib/data/content";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";
import { JsonLd } from "@/components/SeoStructuredData";
import { absoluteUrl, articleImageUrl, blogPath, isArticleIndexable, privateMetadata, publicMetadata, SITE_HOST, SITE_NAME } from "@/lib/seo";

const findBlog = cache(getBlogBySlug);

function publicationDate(date?: Date | null) {
  return date && Number.isFinite(date.valueOf()) && date.valueOf() > 0 ? date.toISOString() : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await findBlog(slug);

  if (!blog) {
    notFound();
  }

  const indexable = isArticleIndexable(blog.content);
  const description = indexable
    ? blog.excerpt?.trim() || blog.content?.trim().replace(/\s+/g, " ").slice(0, 155) || blog.title
    : "This NovaVerse Esports article is currently unavailable.";
  const metadata = publicMetadata(blogPath(blog.slug), `${blog.title} | ${SITE_NAME}`, description, articleImageUrl(blog.coverImageUrl) ?? null);
  return indexable ? metadata : { ...metadata, ...privateMetadata };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await findBlog(slug);
  if (!blog) notFound();
  const url = absoluteUrl(blogPath(blog.slug));
  const indexable = isArticleIndexable(blog.content);
  const datePublished = indexable ? publicationDate(blog.publishedAt) : undefined;
  const image = indexable ? articleImageUrl(blog.coverImageUrl) : undefined;
  const imageUrl = image ? new URL(image) : undefined;
  const imageSrc = imageUrl?.hostname === SITE_HOST ? imageUrl.pathname + imageUrl.search : image;
  const useOptimizer = imageUrl?.hostname === SITE_HOST || imageUrl?.hostname === "images.unsplash.com";
  const author = indexable && "author" in blog ? blog.author?.trim() : undefined;

  return (
    <main className="min-h-screen bg-[#050806] text-white">
      {indexable && <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BlogPosting", "@id": `${url}#article`, url, headline: blog.title,
            description: blog.excerpt || undefined, inLanguage: "en-IN", datePublished,
            image, author: author ? { "@type": author === "NovaVerse Editorial" ? "Organization" : "Person", name: author } : undefined,
            publisher: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: SITE_NAME },
            mainEntityOfPage: { "@id": url },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Blogs", item: absoluteUrl("/blogs") },
              { "@type": "ListItem", position: 3, name: blog.title, item: url },
            ],
          },
        ],
      }} />}
      <Navbar />
      <article className="pb-20 pt-[130px]">
        <div className="container-base max-w-[1100px]">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-white/70"><Link href="/blogs">Esports news and insights</Link></nav>
          <p className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F]">{blog.category ?? "NovaVerse"} · NovaVerse Editorial</p>
          <h1 className="max-w-[1000px] font-heading text-[clamp(2.7rem,7vw,5.8rem)] font-black uppercase leading-[.9] tracking-[-.06em]">{blog.title}</h1>
          {indexable && blog.excerpt && <p className="mt-7 max-w-[780px] text-lg leading-8 text-white/58">{blog.excerpt}</p>}
          {(author || datePublished) && <p className="mt-4 text-sm text-white/70">
            {author}{author && datePublished && " · "}{datePublished && <time dateTime={datePublished}>{new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" }).format(blog.publishedAt!)}</time>}
          </p>}
        </div>
        {imageSrc && <div className="container-base mt-10 max-w-[1280px]"><div className="relative aspect-[16/7] min-h-[320px] overflow-hidden rounded-[28px] border border-white/10"><Image src={imageSrc} alt={blog.title} fill preload unoptimized={!useOptimizer} sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#050806]/55 to-transparent"/></div></div>}
        <div className="container-base mt-12 grid max-w-[1050px] gap-10 lg:grid-cols-[180px_1fr]">
          <aside className="border-t border-[#9DFF3F]/35 pt-4"><p className="text-[8px] font-black uppercase tracking-[.22em] text-white/30">Filed under</p><p className="mt-2 text-xs font-black uppercase tracking-[.12em] text-[#9DFF3F]">{blog.category}</p>{"sourceName" in blog&&<a href={blog.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-7 block text-[8px] font-black uppercase tracking-[.16em] text-white/45 hover:text-[#9DFF3F]">Source: {blog.sourceName} ↗</a>}</aside>
          <div className="whitespace-pre-wrap text-[15px] leading-8 text-white/68 md:text-base">{indexable ? blog.content : "This article is currently unavailable."}</div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
