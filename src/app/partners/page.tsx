"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SOCIAL_LINKS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Handshake, Target, Rocket } from "lucide-react";

export default function PartnersPage() {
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
            NovaVerse Partners
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            Collaborate with an esports ecosystem built for competitive gaming, youth culture, and digital-first brand engagement.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-[56px]">
            <span className="text-[#810100] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-[16px] block">Official Sponsors</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black uppercase text-white mb-[24px]">Coming Soon</h2>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.72)] font-light leading-relaxed max-w-[600px] mx-auto">
              We are actively building partnerships with leading brands, gaming companies, and media platforms. Official partner announcements will be revealed soon.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[1000px] mx-auto mb-[120px] opacity-40 grayscale pointer-events-none">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <motion.div key={i} variants={fadeUp} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] p-[32px] rounded-2xl flex items-center justify-center min-h-[140px]">
                <span className="font-heading font-black tracking-widest text-[rgba(255,255,255,0.2)] uppercase">Partner Logo</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-[56px] border-b border-[rgba(255,255,255,0.1)] pb-[24px] max-w-[1000px] mx-auto">
            <h3 className="text-2xl md:text-4xl font-heading font-black uppercase text-white">Why Partner With Us</h3>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto mb-[120px]">
            {[
              { icon: <Target size={32} />, title: "Targeted Reach", desc: "Connect directly with Gen Z and millennial gaming audiences through authentic, native integrations." },
              { icon: <Handshake size={32} />, title: "Brand Synergy", desc: "Align your brand with premium competitive esports tournaments and community-driven events." },
              { icon: <Rocket size={32} />, title: "Digital Amplification", desc: "Leverage our extensive network of creators, players, and media channels to maximize ROI." }
            ].map((benefit, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-transparent border-t border-[#810100] pt-[32px] group">
                <div className="text-[#810100] mb-[24px]">{benefit.icon}</div>
                <h4 className="text-xl font-heading font-black text-white uppercase mb-[16px]">{benefit.title}</h4>
                <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-black/40 border border-[#810100]/20 rounded-2xl p-[40px] md:p-[64px] text-center max-w-[1000px] mx-auto relative overflow-hidden">
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, rgba(129,1,0,0.15), transparent 70%)" }}></div>
            <div className="relative z-10 max-w-[600px] mx-auto">
              <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-white mb-[24px]">Ready To Collaborate?</h2>
              <p className="text-base text-[rgba(255,255,255,0.72)] mb-[40px]">
                Let&apos;s build a custom partnership strategy tailored to your brand&apos;s objectives.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-[24px]">
                <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-gradient-to-br from-[#810100] to-[#630102] text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto shadow-lg">
                  Partner With NovaVerse
                </a>
                <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(253,235,222,0.12)] text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:bg-[rgba(255,255,255,0.1)] transition-colors w-full sm:w-auto">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
