import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getServices } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Services | NovaVerse Esports",
  description: "Esports IP creation, brand activations, white-label production, media content, and competitive gaming services.",
};

export default async function ServicesPage() {
  const services = await getServices({ publishedOnly: true });

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <section className="relative border-b border-[rgba(157,255,63,0.10)] bg-black/40 pt-[160px] pb-[80px]">
        <div className="container-base mx-auto max-w-[900px] text-center">
          <h1 className="mb-6 font-heading text-4xl font-black uppercase tracking-wider text-white md:text-6xl">Services</h1>
          <p className="text-lg font-light leading-relaxed text-white/72 md:text-xl">End-to-end esports solutions for brands, creators, teams, and communities.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-base">
          <div className="flex flex-col gap-12">
            {services.map((service, index) => (
              <article key={service.id} className="grid items-center gap-8 rounded-lg border border-[rgba(157,255,63,0.18)] bg-white/[0.035] p-6 md:grid-cols-[0.55fr_1fr] md:p-8">
                <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-[rgba(157,255,63,0.12)] bg-[#0B0F0D]">
                  <span className="font-heading text-7xl font-black text-[#9DFF3F]/35">0{index + 1}</span>
                </div>
                <div>
                  <p className="mb-3 font-heading text-2xl font-black text-[#9DFF3F]/70">0{index + 1}</p>
                  <h2 className="mb-5 font-heading text-3xl font-black uppercase text-white md:text-4xl">{service.title}</h2>
                  <p className="mb-7 text-base leading-relaxed text-white/72">{service.fullDescription ?? service.shortDescription}</p>
                  <p className="mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-white/55">What&apos;s Included</p>
                  <ul className="mb-8 grid gap-3">
                    {service.includedItems.map((item: string) => (
                      <li key={item} className="flex gap-3 text-sm text-white/78">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9DFF3F]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex h-[42px] items-center justify-center rounded-full border border-[rgba(157,255,63,0.20)] bg-white/[0.05] px-8 font-heading text-[12px] font-bold uppercase tracking-wider text-white transition-colors hover:text-[#9DFF3F]">
                    Discuss Project
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
