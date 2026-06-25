"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SOCIAL_LINKS, SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";

export default function ServicesPage() {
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
            Services
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            From IP creation and brand activations to white-label production and media rights management, NovaVerse delivers end-to-end esports solutions that drive measurable impact.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <div className="flex flex-col gap-[120px]">
            {SERVICES.map((service, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-[40px] md:gap-[80px]`}>
                <motion.div variants={fadeUp} className="w-full md:w-1/2 aspect-[4/3] bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] rounded-2xl flex items-center justify-center">
                  <span className="text-[rgba(255,255,255,0.05)] font-heading font-black text-9xl">0{idx + 1}</span>
                </motion.div>
                <motion.div variants={fadeUp} className="w-full md:w-1/2 flex flex-col items-start">
                  <span className="text-[#810100] font-heading font-black text-2xl mb-2 opacity-50">0{idx + 1}</span>
                  <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-white mb-6">{service.title}</h2>
                  <p className="text-[rgba(255,255,255,0.72)] text-base md:text-lg leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDEBDE]/60 mb-4">What&apos;s Included</h4>
                  <ul className="space-y-3 mb-10 w-full">
                    {service.included.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[rgba(255,255,255,0.8)]">
                        <div className="w-1.5 h-1.5 bg-[#810100] rounded-full mt-1.5 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center h-[42px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(253,235,222,0.12)] text-[#FDEBDE] font-heading font-bold uppercase text-[12px] tracking-wider hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                    Discuss Project
                  </a>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
