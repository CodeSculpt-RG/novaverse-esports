import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getBlogs } from "@/lib/data/content";
import { PageHero } from "@/components/ui/PageHero";
import { BlogMagazine } from "@/components/blog/BlogMagazine";

export const metadata: Metadata = {
  title: "Blogs | NovaVerse Esports",
  description: "NovaVerse Esports news, tournament updates, player stories, and community coverage.",
};

export default async function BlogsPage() {
  const blogs = await getBlogs({ publishedOnly: true });

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <PageHero eyebrow="NovaVerse editorial" title="Stories from" accent="inside the game." description="Insights, updates and perspectives from the forefront of Indian esports." />
      <BlogMagazine />
      <section className="hidden section-padding">
        <div className="container-base">
          {blogs.length === 0 ? (
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0f0d] px-7 py-16 text-center md:py-24">
              <div className="pointer-events-none absolute inset-0 cyber-grid opacity-20"/><p className="relative mb-4 text-[9px] font-black uppercase tracking-[.3em] text-[#9DFF3F]">Editorial desk · In production</p>
              <h2 className="relative font-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-[.9] tracking-[-.055em]">The first stories<br/>are being written.</h2>
              <p className="relative mx-auto mt-6 max-w-[560px] text-sm leading-6 text-white/52">Until the journal opens, catch visual stories and tournament highlights on YouTube.</p>
              <a href={SOCIAL_LINKS.YOUTUBE} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex h-12 items-center rounded-full border border-[rgba(157,255,63,0.28)] px-8 text-[12px] font-black uppercase tracking-[0.12em] text-white transition-colors hover:text-[#9DFF3F]">
                Watch Updates on YouTube
              </a>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blogs/${blog.slug}`}
                  className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-lg border border-[rgba(157,255,63,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9DFF3F]/45 hover:shadow-[0_20px_55px_rgba(157,255,63,0.10)]"
                >
                  {/* Article cover image background */}
                  {blog.coverImageUrl && (
                    <div
                      className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${blog.coverImageUrl})` }}
                    />
                  )}
                  {/* Heavy bottom-up gradient overlay for legibility */}
                  <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#050806] via-[#050806]/80 to-transparent" />
                  {/* If no cover image, apply a subtle base */}
                  {!blog.coverImageUrl && (
                    <div className="absolute inset-0 z-0 bg-white/[0.035]" />
                  )}

                  {/* Foreground content — pinned to bottom */}
                  <div className="relative z-10 mt-auto flex flex-col p-6">
                    <p className="mb-3 text-[10px] font-black uppercase tracking-[0.22em] text-[#9DFF3F]">{blog.category ?? "NovaVerse"}</p>
                    <h2 className="font-heading text-2xl font-black uppercase leading-tight text-white transition-colors group-hover:text-[#9DFF3F]">{blog.title}</h2>
                    <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-white/62">{blog.excerpt}</p>
                    <span className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9DFF3F]/70 transition-colors group-hover:text-[#9DFF3F]">Read Article →</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
