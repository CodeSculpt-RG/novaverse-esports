import { PageStructuredData } from "@/components/SeoStructuredData";
import { AnalyticsPreference } from "@/components/Analytics";
import { pageMetadata } from "@/lib/seo";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata = pageMetadata("/privacy-policy");

const sections = [
  {
    title: "Information We May Collect",
    body: "NovaVerse Esports may collect basic contact details, event registration information, team details, community-related messages, and business inquiry information when you interact with our website, events, forms, or official communication channels.",
  },
  {
    title: "How We Use Information",
    body: "We use information to manage tournaments, respond to inquiries, support team registrations, improve community experiences, share relevant updates, and operate NovaVerse Esports services professionally.",
  },
  {
    title: "Sharing And Security",
    body: "We do not sell personal information. Information may be shared with trusted service providers only when needed to operate events, communications, hosting, analytics, or platform services. We use reasonable safeguards to protect submitted information.",
  },
  {
    title: "Your Choices",
    body: "You may contact us to request updates, corrections, or removal of information where applicable. Some event or compliance records may need to be retained for operational, legal, or dispute-resolution purposes.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <PageStructuredData path="/privacy-policy" />
      <Navbar />
      <section className="border-b border-[rgba(157,255,63,0.12)] bg-[#0B0F0D] pt-[150px] pb-16">
        <div className="container-base max-w-[900px] text-center">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.28em] text-[#9DFF3F]">Legal</p>
          <h1 className="font-heading text-4xl font-black uppercase tracking-tight md:text-6xl">Privacy Policy</h1>
          <p className="mx-auto mt-6 max-w-[680px] text-base leading-relaxed text-white/72 md:text-lg">
            A clear overview of how NovaVerse Esports may collect and use information connected to tournaments, teams, creators, and community activity.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-base max-w-[900px]">
          <div className="space-y-6">
            {sections.map((section) => (
              <article key={section.title} className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-white/[0.04] p-6 md:p-8">
                <h2 className="mb-3 font-heading text-xl font-black uppercase text-white">{section.title}</h2>
                <p className="leading-relaxed text-white/70">{section.body}</p>
              </article>
            ))}
            {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <AnalyticsPreference />}
          </div>
          <p className="mt-8 text-sm leading-relaxed text-white/50">
            This placeholder policy should be reviewed by qualified legal counsel before production use.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
