"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Megaphone, MonitorPlay, Trophy } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { DiscordCTA } from "@/components/home/DiscordCTA";
import { EventPreviewCard } from "@/components/home/EventPreviewCard";
import { Hero } from "@/components/home/Hero";
import { SectionHeader } from "@/components/home/SectionHeader";
import { ServicePreviewCard } from "@/components/home/ServicePreviewCard";
import { StatStrip } from "@/components/home/StatStrip";
import { EVENTS, HOME_FEATURES, SERVICES, SOCIAL_LINKS } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const featureIcons = [
  <Trophy key="trophy" size={28} />,
  <Megaphone key="megaphone" size={28} />,
  <MonitorPlay key="monitor" size={28} />,
];

export default function Home() {
  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <Hero />
      <StatStrip />

      <section className="section-padding cyber-grid">
        <div className="container-base">
          <SectionHeader
            eyebrow="Built For Esports Growth"
            title="India's Next-Generation Esports Ecosystem"
            description="NovaVerse helps players, creators, communities, and brands build meaningful presence in competitive gaming through tournaments, production, content, and partnerships."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mx-auto grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-3"
          >
            {HOME_FEATURES.map((feature, index) => (
              <motion.article
                key={feature.title}
                variants={fadeUp}
                className="rounded-lg border border-[rgba(157,255,63,0.18)] bg-[#101714]/70 p-7 text-center transition-colors hover:border-[rgba(157,255,63,0.38)] hover:bg-[#101714]"
              >
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(157,255,63,0.22)] bg-[rgba(157,255,63,0.08)] text-[#9DFF3F]">
                  {featureIcons[index]}
                </div>
                <h3 className="mb-3 font-heading text-lg font-black uppercase tracking-[0.08em] text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-white/62">{feature.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding border-y border-[rgba(157,255,63,0.10)] bg-[#0B0F0D]">
        <div className="container-base">
          <SectionHeader title="Featured Services" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mx-auto mb-10 grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch"
          >
            {SERVICES.slice(0, 3).map((service, index) => (
              <motion.div key={service.title} variants={fadeUp}>
                <ServicePreviewCard index={index + 1} title={service.title} description={"shortDescription" in service && service.shortDescription ? service.shortDescription : service.description} />
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex h-[44px] items-center justify-center rounded-full border border-[rgba(157,255,63,0.28)] bg-white/5 px-8 text-[12px] font-black uppercase tracking-[0.12em] text-white transition-colors hover:border-[#9DFF3F] hover:text-[#9DFF3F]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <SectionHeader title="Latest Events" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-10 max-w-[1000px]"
          >
            <div className="relative overflow-hidden rounded-lg border border-[rgba(157,255,63,0.22)] bg-[rgba(157,255,63,0.06)] p-10 text-center md:p-12">
              <div className="cyber-grid absolute inset-0 opacity-45" />
              <div className="relative z-10">
                <h3 className="mb-4 font-heading text-3xl font-black uppercase tracking-[0.16em] text-white md:text-5xl">Coming Soon</h3>
                <p className="mx-auto max-w-[520px] text-sm leading-relaxed text-white/72">
                  Major tournaments and competitive experiences are being prepared. Stay tuned.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mx-auto mb-10 grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-3"
          >
            {EVENTS.slice(0, 3).map((event) => (
              <motion.div key={event.title} variants={fadeUp}>
                <EventPreviewCard event={event} />
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link href="/events" className="font-heading text-[12px] font-black uppercase tracking-[0.14em] text-[#9DFF3F] transition-colors hover:text-white">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding border-y border-[rgba(157,255,63,0.10)] bg-[#0B0F0D]">
        <div className="container-base">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto max-w-[760px] text-center"
          >
            <h2 className="font-heading text-[clamp(2rem,8vw,3rem)] font-black uppercase leading-tight text-white md:text-[clamp(3rem,6vw,4.5rem)]">
              Partner With NovaVerse
            </h2>
            <p className="mx-auto mt-6 max-w-[620px] text-[15px] leading-relaxed text-white/70 md:text-lg">
              Collaborate with an esports ecosystem built for competitive gaming, youth culture, and digital-first brand engagement.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={SOCIAL_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#9DFF3F] px-8 text-[13px] font-black uppercase tracking-[0.1em] text-black transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(157,255,63,0.3)]"
              >
                Connect on LinkedIn
              </a>
              <a
                href={SOCIAL_LINKS.WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/35 bg-white/5 px-8 text-[13px] font-black uppercase tracking-[0.1em] text-white transition-colors hover:border-[#9DFF3F] hover:text-[#9DFF3F]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <DiscordCTA />
      <Footer />
    </main>
  );
}
