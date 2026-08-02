import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServicePreviewCard } from "@/components/home/ServicePreviewCard";
import { SERVICES } from "@/lib/services";
import { ActionPanel, PageHero } from "@/components/ui/PageHero";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | NovaVerse Esports",
  description: "Esports IP creation, brand activations, white-label production, media content, and competitive gaming services.",
};

export default function ServicesPage() {
  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-brand-primary selection:text-black">
      <Navbar />
      <PageHero eyebrow="Capabilities" title="Built for" accent="the game." description="Strategy, production and distribution for esports brands ready to move culture." />

      <section className="section-padding bg-[#050806]">
        <div className="container-base">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
            {SERVICES.map((service, index) => (
              <div key={service.number} className={index < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
                <ServicePreviewCard index={Number(service.number)} title={service.title} description={service.description} image={service.image} alt={service.alt} />
              </div>
            ))}
          </div>
          <div className="mx-auto mt-16 max-w-7xl"><ActionPanel eyebrow="Start a project" title="Bring your next esports idea to life." description="Tell us the audience, ambition and outcome. We’ll shape the right strategy and production system around it."><Link href="/contact" className="inline-flex h-12 items-center rounded-full bg-[#9DFF3F] px-6 text-[10px] font-black uppercase tracking-[.17em] text-black">Discuss your project ↗</Link></ActionPanel></div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
