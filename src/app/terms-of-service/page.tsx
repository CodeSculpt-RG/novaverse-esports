import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Service | NovaVerse Esports",
  description: "Terms for using NovaVerse Esports platforms, events, content, and community experiences.",
};

const sections = [
  {
    title: "Platform Usage",
    body: "By using NovaVerse Esports websites, communities, registration flows, and services, you agree to use them responsibly, lawfully, and without attempting to disrupt, abuse, or compromise the platform.",
  },
  {
    title: "Event Participation",
    body: "Players and teams participating in events must follow published rules, eligibility requirements, schedules, fair-play standards, and organizer instructions. NovaVerse Esports may review, modify, or cancel participation when rules are violated.",
  },
  {
    title: "Community Conduct",
    body: "Harassment, cheating, hate speech, impersonation, spam, and other harmful behavior are not permitted across NovaVerse Esports communities or events. We may remove users or teams that harm competitive integrity or community safety.",
  },
  {
    title: "Intellectual Property",
    body: "NovaVerse Esports branding, event formats, media, graphics, written content, and original materials remain the property of NovaVerse Esports or the relevant rights holders unless otherwise stated.",
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <section className="border-b border-[rgba(157,255,63,0.12)] bg-[#0B0F0D] pt-[150px] pb-16">
        <div className="container-base max-w-[900px] text-center">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.28em] text-[#9DFF3F]">Legal</p>
          <h1 className="font-heading text-4xl font-black uppercase tracking-tight md:text-6xl">Terms of Service</h1>
          <p className="mx-auto mt-6 max-w-[680px] text-base leading-relaxed text-white/72 md:text-lg">
            Practical terms for event participation, community conduct, intellectual property, and responsible platform usage.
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
          </div>
          <p className="mt-8 text-sm leading-relaxed text-white/50">
            These placeholder terms should be reviewed by qualified legal counsel before production use.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
