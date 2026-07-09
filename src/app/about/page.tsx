"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CORE_VALUES, TEAM_MEMBERS } from "@/lib/constants";
import { motion } from "framer-motion";

export default function AboutPage() {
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
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-white">
      <Navbar />

      <section className="relative pt-[160px] pb-[80px] border-b border-[rgba(157,255,63,0.10)] bg-black/40">
        <div className="container-base max-w-[900px] mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-heading font-black uppercase tracking-wider mb-6 text-white">
            About NovaVerse
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            Building India&apos;s most comprehensive and inclusive esports ecosystem.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-[72px]">
            <span className="text-[#9DFF3F] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-[16px] block">Who We Are</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black uppercase mb-[24px] text-white">Premier Ecosystem</h2>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
              Empowering players, teams, and creators to compete, grow, and thrive at every level.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-[24px] max-w-[1000px] mx-auto mb-[120px] py-[40px] border-y border-[rgba(255,255,255,0.05)]">
            {[
              { value: "3+", label: "Tournaments" },
              { value: "5,000+", label: "Players" },
              { value: "Rs. 3L+", label: "Prize Pool" },
              { value: "6+ Mos", label: "Excellence" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center">
                <h3 className="text-3xl md:text-5xl font-heading font-black text-white mb-[8px]">{stat.value}</h3>
                <p className="text-[#FFFFFF]/60 font-bold uppercase tracking-[0.1em] text-[10px] md:text-xs">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px] md:gap-[80px] max-w-[1000px] mx-auto mb-[120px]">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="border-t-2 border-[#9DFF3F] pt-[32px]">
              <h3 className="text-[#9DFF3F] font-bold uppercase tracking-[0.2em] text-sm mb-[24px]">Mission</h3>
              <p className="text-white/90 text-lg md:text-xl font-sans normal-case tracking-normal leading-relaxed font-light">
                To build the most comprehensive and inclusive esports ecosystem where every player has a genuine opportunity to compete, improve, and succeed.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="border-t-2 border-[#FFFFFF]/20 pt-[32px]">
              <h3 className="text-[#FFFFFF]/60 font-bold uppercase tracking-[0.2em] text-sm mb-[24px]">Vision</h3>
              <p className="text-white/90 text-lg md:text-xl font-sans normal-case tracking-normal leading-relaxed font-light">
                To build the strongest esports ecosystem by producing elite players, professional tournaments, and sustainable industry growth.
              </p>
            </motion.div>
          </div>

          <div className="max-w-[1000px] mx-auto mb-[120px]">
            <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-2xl md:text-4xl font-heading font-black text-white uppercase tracking-wider mb-[40px] border-b border-[rgba(255,255,255,0.1)] pb-[24px]">What We Stand For</motion.h3>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-[64px] gap-x-[48px]">
              {CORE_VALUES.map((value, idx) => (
                <motion.div key={idx} variants={fadeUp} className="group">
                  <div className="text-[#9DFF3F] font-heading font-black text-4xl mb-[16px] opacity-40 group-hover:opacity-100 transition-opacity">0{idx + 1}</div>
                  <h4 className="text-xl font-heading font-black text-white uppercase tracking-wider mb-[16px]">{value.title}</h4>
                  <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="max-w-[1000px] mx-auto">
            <motion.h3 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-2xl md:text-4xl font-heading font-black text-white uppercase tracking-wider mb-[40px] border-b border-[rgba(255,255,255,0.1)] pb-[24px]">Leadership & Core Team</motion.h3>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-wrap gap-[24px] justify-center">
              {TEAM_MEMBERS.map((member, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  className="relative overflow-hidden bg-[rgba(255,255,255,0.02)] border border-[rgba(157,255,63,0.18)] rounded-2xl flex flex-col items-center text-center w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  {/* Cinematic studio-lighting background texture */}
                  <div
                    className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.10]"
                    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?q=80&w=800)" }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 z-0 bg-[#050806]/70" />

                  {/* Foreground content */}
                  <div className="relative z-10 flex flex-col items-center text-center w-full p-[32px] md:p-[40px]">
                    <div className="w-[80px] h-[80px] rounded-full bg-[#9DFF3F]/10 border border-[#9DFF3F]/30 mb-[24px] flex items-center justify-center overflow-hidden">
                      <span className="text-[#9DFF3F] font-heading font-black text-3xl uppercase">{member.name[0]}</span>
                    </div>
                    <h4 className="text-xl md:text-2xl font-heading font-black text-white mb-[8px]">{member.name}</h4>
                    <p className="text-[#FFFFFF]/60 text-[10px] font-bold uppercase tracking-widest mb-[24px]">{member.role}</p>
                    <p className="text-[rgba(255,255,255,0.6)] text-sm leading-relaxed mb-[24px] max-w-[240px] flex-grow">{member.desc}</p>
                    <div className="flex flex-wrap justify-center gap-2 mt-auto pt-[24px] border-t border-[rgba(255,255,255,0.05)] w-full">
                      {member.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] text-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.1)] px-3 py-1 rounded-full uppercase tracking-wider">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
