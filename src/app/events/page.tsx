"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EVENTS } from "@/lib/constants";
import { motion } from "framer-motion";

export default function EventsPage() {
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
            Events
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            Discover upcoming tournaments and explore our past competitive experiences.
          </motion.p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-[56px]">
            <span className="text-[#810100] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-[16px] block">Upcoming Events</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black uppercase text-white mb-[24px]">Coming Soon</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-[120px] max-w-[1000px] mx-auto">
            <div className="w-full bg-[#810100]/5 border border-[#810100]/20 rounded-2xl flex flex-col justify-center items-center text-center py-[80px] px-6 relative overflow-hidden">
              <h3 className="text-2xl md:text-4xl font-heading font-black uppercase tracking-widest text-[#FDEBDE] mb-[16px]">Registrations Closed</h3>
              <p className="text-[rgba(255,255,255,0.72)] max-w-[500px] mx-auto text-sm leading-relaxed">
                Major tournaments, leagues, and competitive experiences are currently being prepared. Stay tuned for upcoming registrations, prize pools, and announcements.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-[40px] border-b border-[rgba(255,255,255,0.1)] pb-[24px]">
            <h3 className="text-2xl md:text-4xl font-heading font-black uppercase text-white">Past Events</h3>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
            {EVENTS.map((event, idx) => (
              <motion.div key={idx} variants={fadeUp} className={`bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] p-[28px] md:p-[40px] rounded-2xl flex flex-col min-h-[320px] ${event.status === 'Cancelled' ? 'opacity-50 grayscale' : ''}`}>
                <div className="flex justify-between items-start mb-[24px]">
                  <span className="text-[#FDEBDE] text-[10px] font-bold uppercase tracking-[0.2em] border border-[#FDEBDE]/20 px-3 py-1.5 rounded-full">{event.game}</span>
                  <span className={`w-2 h-2 rounded-full mt-1.5 ${event.status === 'Cancelled' ? 'bg-red-500' : 'bg-green-500'}`}></span>
                </div>
                <h4 className="text-xl md:text-2xl font-heading font-black text-white uppercase mb-[32px]">{event.title}</h4>
                
                <div className="space-y-4 mb-[24px] flex-grow">
                  <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                    <span className="text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-[10px]">Status</span>
                    <span className={`font-bold text-[10px] uppercase tracking-wider ${event.status === 'Cancelled' ? 'text-red-400' : 'text-green-400'}`}>{event.status}</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                    <span className="text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-[10px]">Prize Pool</span>
                    <span className="font-bold text-[#810100]">{event.prizePool}</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                    <span className="text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-[10px]">Slots</span>
                    <span className="text-white">{event.slots}</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                    <span className="text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-[10px]">Date</span>
                    <span className="text-white">{event.date}</span>
                  </div>
                  <div className="flex justify-between text-sm border-b border-white/5 pb-2">
                    <span className="text-[rgba(255,255,255,0.5)] uppercase tracking-widest text-[10px]">Type</span>
                    <span className="text-white">{event.type}</span>
                  </div>
                </div>

                {event.note && (
                  <div className="mt-auto bg-[#810100]/10 p-4 rounded-lg border border-[#810100]/20">
                    <p className="text-[#FDEBDE]/70 text-[11px] leading-relaxed italic">{event.note}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
