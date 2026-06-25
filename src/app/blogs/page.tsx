"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SOCIAL_LINKS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function BlogsPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <main className="flex-grow bg-[#1B1716] text-white selection:bg-[#810100] selection:text-white">
      <Navbar />

      <section className="relative pt-[160px] pb-[80px] border-b border-[rgba(253,235,222,0.04)] bg-black/40">
        <div className="container-base max-w-[900px] mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-heading font-black uppercase tracking-wider mb-6 text-white">
            Editorial & News
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            Insights, updates, and stories from the forefront of Indian esports.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-[56px]">
            <span className="text-[#810100] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-[16px] block">The NovaVerse Blog</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black uppercase text-white mb-[24px]">Coming Soon</h2>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.72)] font-light leading-relaxed max-w-[600px] mx-auto">
              Our editorial team is preparing high-quality coverage of the esports ecosystem. In the meantime, catch our latest visual stories and match highlights on YouTube.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-[120px]">
            <a href={SOCIAL_LINKS.YOUTUBE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-[48px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[#810100]/30 text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:bg-[#810100] transition-colors shadow-lg">
              <Play size={16} className="mr-3" /> Watch Updates on YouTube
            </a>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] max-w-[1000px] mx-auto opacity-50 grayscale pointer-events-none">
            {[
              "Tournament Updates",
              "Industry News",
              "Player Stories",
              "Partnership Announcements",
              "Community Highlights"
            ].map((cat, idx) => (
              <motion.div key={idx} variants={fadeUp} className={`bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] p-[32px] rounded-2xl flex flex-col min-h-[280px] ${idx === 0 ? "md:col-span-2 lg:col-span-2" : ""}`}>
                <div className="flex-grow flex flex-col justify-end">
                  <span className="text-[#810100] text-[10px] font-bold uppercase tracking-[0.2em] mb-[16px]">{cat}</span>
                  <h3 className="text-2xl font-heading font-black text-white uppercase leading-tight mb-[16px]">Placeholder Article Title For Layout</h3>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed line-clamp-2">This is a placeholder excerpt for the upcoming editorial content. The actual articles will be published soon.</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
