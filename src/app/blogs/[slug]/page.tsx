import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getBlogBySlug } from "@/lib/data/content";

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
      <article className="container-base max-w-[900px] pt-[150px] pb-20">
        <p className="mb-5 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F]">{blog.category ?? "NovaVerse"}</p>
        <h1 className="font-heading text-4xl font-black uppercase leading-tight md:text-6xl">{blog.title}</h1>
        {blog.excerpt && <p className="mt-6 text-lg leading-relaxed text-white/72">{blog.excerpt}</p>}
        <div className="mt-10 whitespace-pre-wrap rounded-lg border border-[rgba(157,255,63,0.18)] bg-white/[0.035] p-6 leading-relaxed text-white/75 md:p-8">
          {blog.content || "Full article content will be available soon."}
        </div>
      </article>
      <Footer />
    </main>
  );
}