import { PageStructuredData } from "@/components/SeoStructuredData";
import { pageMetadata } from "@/lib/seo";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getPartners } from "@/lib/data/content";
import { ActionPanel, PageHero } from "@/components/ui/PageHero";

export const metadata = pageMetadata("/partners");

export default async function PartnersPage() {
  const partners = await getPartners({ publishedOnly: true });

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <PageStructuredData path="/partners" />
      <Navbar />
      <PageHero eyebrow="Partnerships" title="Build culture." accent="Create impact." description="Collaborate with an esports ecosystem built for competitive gaming and digital-first brand engagement." />
      <section className="section-padding">
        <div className="container-base">
          {partners.length === 0 ? (
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0f0d] px-7 py-16 text-center md:py-24">
              <div className="pointer-events-none absolute inset-0 cyber-grid opacity-20"/><p className="relative mb-4 text-[9px] font-black uppercase tracking-[.3em] text-[#9DFF3F]">Partner network · In progress</p>
              <h2 className="relative font-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-[.9] tracking-[-.055em]">The right alliances<br/>are taking shape.</h2>
              <p className="relative mx-auto mt-6 max-w-[560px] text-sm leading-6 text-white/52">We are building selected partnerships with brands, gaming companies and media platforms that share our ambition.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {partners.map((partner) => {
                const url = /^https?:\/\//i.test(partner.websiteUrl ?? "") ? partner.websiteUrl : undefined;
                const className = "group rounded-[22px] border border-white/10 bg-[#0b0f0d] p-7 transition-all hover:-translate-y-1 hover:border-[#9DFF3F]/40";
                const content = <>
                  <p className="font-heading text-xl font-black uppercase text-white">{partner.name}</p>
                  <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#9DFF3F]">{partner.category ?? "Partner"}</p>
                  <p className="mt-5 text-sm leading-relaxed text-white/62">{partner.description}</p>
                </>;
                return url
                  ? <a key={partner.id} href={url} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
                  : <article key={partner.id} className={className}>{content}</article>;
              })}
            </div>
          )}
          <div className="mx-auto mt-16 max-w-7xl"><ActionPanel eyebrow="Partner with us" title="Let’s build something people remember." description="A custom partnership strategy built around your audience, objectives and role in gaming culture.">
              <a href={SOCIAL_LINKS.LINKEDIN} data-analytics-event="partnership_inquiry_click" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-[#9DFF3F] px-8 text-[13px] font-black uppercase tracking-[0.1em] text-black">Partner With NovaVerse</a>
              <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-8 text-[13px] font-black uppercase tracking-[0.1em] text-white hover:text-[#9DFF3F]">WhatsApp Channel</a>
          </ActionPanel></div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
