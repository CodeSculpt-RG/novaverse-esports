import { PageStructuredData } from "@/components/SeoStructuredData";
import { pageMetadata } from "@/lib/seo";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/ui/PageHero";
import { BlogMagazine } from "@/components/blog/BlogMagazine";

export const metadata = pageMetadata("/blogs");

export default function BlogsPage() {
  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <PageStructuredData path="/blogs" type="CollectionPage" />
      <Navbar />
      <PageHero eyebrow="NovaVerse editorial" title="Stories from" accent="inside the game." description="Insights, updates and perspectives from the forefront of Indian esports." />
      <BlogMagazine />
      <Footer />
    </main>
  );
}
