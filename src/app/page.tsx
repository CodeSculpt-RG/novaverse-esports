"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Megaphone, MonitorPlay, Trophy } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CommunityCTA } from "@/components/home/CommunityCTA";
import { BrandPartnershipBanner } from "@/components/home/BrandPartnershipBanner";
import { EventPreviewCard } from "@/components/home/EventPreviewCard";
import { Hero } from "@/components/home/Hero";
import { SectionHeader } from "@/components/home/SectionHeader";
import { ServicePreviewCard } from "@/components/home/ServicePreviewCard";
import { StatStrip } from "@/components/home/StatStrip";
import { EVENTS, HOME_FEATURES } from "@/lib/constants";
import { SERVICES as SERVICE_CARDS } from "@/lib/services";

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

      <section className="section-padding relative overflow-hidden cyber-grid">
        <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-[#9DFF3F]/[.045] blur-3xl" />
        <div className="container-base">
          <SectionHeader
            eyebrow="Built For Next Esports Universe"
            title="Next-Generation Esports Ecosystem"
            description="NovaVerse helps players, creators, communities, and brands build meaningful presence in competitive gaming through tournaments, production, content, and partnerships."
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="mx-auto grid max-w-[1120px] grid-cols-1 gap-3 md:grid-cols-3 md:gap-px md:overflow-hidden md:border md:border-white/10 md:bg-white/10"
          >
            {HOME_FEATURES.map((feature, index) => (
              <motion.article
                key={feature.title}
                variants={fadeUp}
                className="group relative overflow-hidden border border-white/10 bg-[#0a0f0c]/95 p-6 text-left transition-all duration-500 hover:border-[#9DFF3F]/35 hover:bg-[#0d150f] md:min-h-[280px] md:border-0 md:p-8"
              >
                <span className="absolute right-5 top-5 font-heading text-5xl font-black text-white/[.035] transition-colors group-hover:text-[#9DFF3F]/[.07]">0{index + 1}</span>
                <div className="mb-12 flex h-12 w-12 items-center justify-center border border-[#9DFF3F]/25 bg-[#9DFF3F]/[.06] text-[#9DFF3F] transition-transform duration-500 group-hover:-translate-y-1">
                  {featureIcons[index]}
                </div>
                <p className="mb-3 text-[8px] font-black uppercase tracking-[.24em] text-[#9DFF3F]">NovaVerse pillar</p>
                <h3 className="mb-3 font-heading text-xl font-black uppercase leading-none tracking-[-.02em] text-white">{feature.title}</h3>
                <p className="max-w-[290px] text-sm leading-6 text-white/52">{feature.description}</p>
                <div className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#9DFF3F] transition-transform duration-500 group-hover:scale-x-100" />
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="hidden section-padding border-y border-[rgba(157,255,63,0.10)] bg-[#0B0F0D]">
        <div className="container-base">
          <SectionHeader title="Featured Services" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto w-full items-stretch"
          >
            {SERVICE_CARDS.slice(0, 3).map((service) => (
              <motion.div 
                key={service.title} 
                variants={fadeUp} 
                className="h-full flex flex-col"
              >
                <ServicePreviewCard 
                  index={parseInt(service.number, 10)} 
                  title={service.title} 
                  description={service.description} 
                  image={service.image}
                  alt={service.alt}
                />
              </motion.div>
            ))}
          </motion.div>

          <Link
            href="/services"
            className="font-sans text-xs uppercase font-bold tracking-[0.2em] px-8 py-3 rounded-full border border-[#9DFF3F]/40 bg-transparent text-white hover:bg-[#9DFF3F] hover:text-black transition-all duration-300 mx-auto block w-fit mt-12"
          >
            EXPLORE ALL SERVICES
          </Link>
        </div>
      </section>

      <section className="section-padding relative overflow-hidden border-y border-white/[.06] bg-[#070a08]">
        <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] bg-[radial-gradient(circle,rgba(157,255,63,.055),transparent_68%)]" />
        <div className="container-base">
          <div className="relative mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-[10px] font-black uppercase tracking-[.28em] text-[#9DFF3F]">Competition archive</p>
              <h2 className="font-heading text-[clamp(2.5rem,7vw,5rem)] font-black uppercase leading-[.9] tracking-[-.055em] text-white">Latest events</h2>
            </div>
            <p className="max-w-[360px] text-sm leading-6 text-white/50">Tournaments built for competitive integrity, community energy and broadcast-ready moments.</p>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="relative mx-auto grid max-w-7xl grid-cols-1 gap-5 lg:grid-cols-[1.45fr_.85fr]"
          >
            <motion.div variants={fadeUp}><EventPreviewCard event={EVENTS[0]} featured /></motion.div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {EVENTS.slice(1, 3).map((event) => <motion.div key={event.title} variants={fadeUp}><EventPreviewCard event={event} /></motion.div>)}
            </div>
          </motion.div>

          <div className="mt-9 text-center">
            <Link href="/events" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-[10px] font-black uppercase tracking-[.18em] text-white transition-all hover:border-[#9DFF3F]/50 hover:text-[#9DFF3F]">
              Explore all events <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <BrandPartnershipBanner />

      <CommunityCTA />
      <Footer />
    </main>
  );
}
