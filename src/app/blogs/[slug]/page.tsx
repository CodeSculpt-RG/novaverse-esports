import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getBlogBySlug } from "@/lib/data/content";
import Image from "next/image";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return { title: "Blog | NovaVerse Esports" };
  }

  return {
    title: `${blog.title} | NovaVerse Esports`,
    description: blog.excerpt ?? "NovaVerse Esports blog article.",
    openGraph: {
      title: blog.title,
      description: blog.excerpt ?? undefined,
      images: blog.coverImageUrl ? [blog.coverImageUrl] : undefined,
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) notFound();

  return (
    <main className="min-h-screen bg-[#050806] text-white">
      <Navbar />
      <article className="pb-20 pt-[130px]">
        <div className="container-base max-w-[1100px]">
          <p className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F]">{blog.category ?? "NovaVerse"} · NovaVerse Editorial</p>
          <h1 className="max-w-[1000px] font-heading text-[clamp(2.7rem,7vw,5.8rem)] font-black uppercase leading-[.9] tracking-[-.06em]">{blog.title}</h1>
          {blog.excerpt && <p className="mt-7 max-w-[780px] text-lg leading-8 text-white/58">{blog.excerpt}</p>}
        </div>
        {blog.coverImageUrl&&<div className="container-base mt-10 max-w-[1280px]"><div className="relative aspect-[16/7] min-h-[320px] overflow-hidden rounded-[28px] border border-white/10"><Image src={blog.coverImageUrl} alt={blog.title} fill priority sizes="100vw" className="object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#050806]/55 to-transparent"/></div></div>}
        <div className="container-base mt-12 grid max-w-[1050px] gap-10 lg:grid-cols-[180px_1fr]">
          <aside className="border-t border-[#9DFF3F]/35 pt-4"><p className="text-[8px] font-black uppercase tracking-[.22em] text-white/30">Filed under</p><p className="mt-2 text-xs font-black uppercase tracking-[.12em] text-[#9DFF3F]">{blog.category}</p>{"sourceName" in blog&&<a href={blog.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-7 block text-[8px] font-black uppercase tracking-[.16em] text-white/45 hover:text-[#9DFF3F]">Source: {blog.sourceName} ↗</a>}</aside>
          <div className="whitespace-pre-wrap text-[15px] leading-8 text-white/68 md:text-base">{blog.content || "Full article content will be available soon."}</div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
