import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getPartners } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Partners | NovaVerse Esports",
  description: "Partner with NovaVerse Esports for competitive gaming, youth culture, and digital-first brand engagement.",
};

export default async function PartnersPage() {
  const partners = await getPartners({ publishedOnly: true });

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <section className="relative border-b border-[rgba(157,255,63,0.10)] bg-black/40 pt-[160px] pb-[80px]">
        <div className="container-base mx-auto max-w-[900px] text-center">
          <h1 className="mb-6 font-heading text-4xl font-black uppercase tracking-wider text-white md:text-6xl">NovaVerse Partners</h1>
          <p className="text-lg font-light leading-relaxed text-white/72 md:text-xl">Collaborate with an esports ecosystem built for competitive gaming and digital-first brand engagement.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-base">
          {partners.length === 0 ? (
            <div className="mx-auto max-w-[760px] text-center">
              <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F] md:text-xs">Official Sponsors</p>
              <h2 className="font-heading text-3xl font-black uppercase text-white md:text-5xl">Coming Soon</h2>
              <p className="mx-auto mt-6 max-w-[600px] text-base leading-relaxed text-white/72">We are actively building partnerships with leading brands, gaming companies, and media platforms.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {partners.map((partner) => (
                <a key={partner.id} href={partner.websiteUrl ?? "#"} target={partner.websiteUrl ? "_blank" : undefined} rel="noopener noreferrer" className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-white/[0.035] p-6 text-center transition-all hover:-translate-y-1 hover:border-[#9DFF3F]/45">
                  <p className="font-heading text-xl font-black uppercase text-white">{partner.name}</p>
                  <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#9DFF3F]">{partner.category ?? "Partner"}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/62">{partner.description}</p>
                </a>
              ))}
            </div>
          )}
          <div className="mx-auto mt-20 max-w-[900px] rounded-lg border border-[rgba(157,255,63,0.20)] bg-[#0B0F0D] p-8 text-center">
            <h2 className="font-heading text-3xl font-black uppercase">Ready To Collaborate?</h2>
            <p className="mx-auto mt-4 max-w-[560px] text-white/72">Let&apos;s build a custom partnership strategy tailored to your brand&apos;s objectives.</p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-[#9DFF3F] px-8 text-[13px] font-black uppercase tracking-[0.1em] text-black">Partner With NovaVerse</a>
              <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-8 text-[13px] font-black uppercase tracking-[0.1em] text-white hover:text-[#9DFF3F]">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}