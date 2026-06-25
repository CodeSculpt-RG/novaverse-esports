"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { SOCIAL_LINKS, EVENTS } from "@/lib/constants";
import { motion } from "framer-motion";
import { Disc, Camera, Tv, Briefcase, MessageCircle, Trophy, Megaphone, MonitorPlay } from "lucide-react";
import Link from "next/link";

export default function Home() {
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

      {/* SECTION 1 - HERO */}
      <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center pt-[76px]">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video autoPlay loop muted playsInline preload="metadata" className="w-full h-full object-cover">
            <source src="/homescreen.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[rgba(0,0,0,0.62)]"></div>
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.82), rgba(0,0,0,0.40), #1B1716)" }}></div>
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, rgba(129,1,0,0.30), transparent 60%)" }}></div>
        </div>

        <div className="relative z-10 w-full max-w-[980px] px-6 mx-auto flex flex-col items-center text-center pb-12">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center w-full">
            <motion.span variants={fadeUp} className="inline-block text-[#FDEBDE]/80 font-bold uppercase tracking-[0.25em] text-[10px] md:text-xs mb-6">
              INDIA&apos;S NEXT GENERATION ESPORTS ECOSYSTEM
            </motion.span>
            
            <motion.h1 variants={fadeUp} className="font-heading font-black uppercase tracking-tight mb-8 leading-[0.92] text-gradient-hero w-full max-w-full text-[clamp(2.4rem,13vw,3.6rem)] md:text-[clamp(3.2rem,8vw,5rem)] lg:text-[clamp(4.5rem,8vw,7.5rem)]">
              ENTER THE NOVAVERSE
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-base md:text-lg text-[rgba(255,255,255,0.72)] max-w-[640px] mb-12 font-light leading-relaxed">
              Empowering players, teams, creators, and brands through competitive gaming, world-class tournaments, and innovative esports experiences.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row justify-center gap-6 w-full max-w-md mx-auto">
              <a href={SOCIAL_LINKS.DISCORD} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-gradient-to-br from-[#810100] to-[#630102] text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(129,1,0,0.4)] transition-all duration-300 w-full sm:w-auto">
                Join Discord
              </a>
              <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(253,235,222,0.12)] backdrop-blur-md text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:-translate-y-1 hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300 w-full sm:w-auto">
                Chat On WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - PROOF STRIP */}
      <section className="border-y border-[rgba(253,235,222,0.08)] bg-black/40">
        <div className="container-base py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-center max-w-[1000px] mx-auto">
            {[
              { val: "3+", label: "Tournaments Hosted" },
              { val: "5,000+", label: "Players Competed" },
              { val: "₹3L+", label: "Prize Pool" },
              { val: "6+ Months", label: "of Excellence" }
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-2xl md:text-3xl font-heading font-black text-white mb-1">{stat.val}</span>
                <span className="text-[10px] md:text-[11px] text-[#FDEBDE]/60 uppercase tracking-widest font-bold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - WHAT NOVAVERSE DOES */}
      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-16">
            <span className="text-[#810100] font-bold uppercase tracking-[0.2em] text-[11px] mb-4 block">Built For Esports Growth</span>
            <h2 className="text-[clamp(2rem,8vw,2.75rem)] md:text-[clamp(3rem,6vw,4.5rem)] font-heading font-black uppercase mb-6 text-white leading-tight">India&apos;s Next-Generation Esports Ecosystem</h2>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
              NovaVerse Esports helps players, creators, communities, and brands build meaningful presence in competitive gaming through tournaments, production, content, and partnerships.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto">
            {[
              { icon: <Trophy size={28} className="text-[#810100]" />, title: "Competitive Events", desc: "Elite tournaments and grassroots leagues designed to elevate competitive integrity." },
              { icon: <Megaphone size={28} className="text-[#810100]" />, title: "Brand & IP Creation", desc: "Strategic esports property development and high-impact brand activations." },
              { icon: <MonitorPlay size={28} className="text-[#810100]" />, title: "Community & Media", desc: "Premium content production and community-driven digital experiences." }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] p-8 rounded-2xl text-center flex flex-col items-center hover:bg-[rgba(255,255,255,0.04)] transition-colors">
                <div className="w-14 h-14 rounded-full bg-[#810100]/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-heading font-black uppercase tracking-wider mb-3">{feature.title}</h3>
                <p className="text-sm text-[rgba(255,255,255,0.6)] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 - FEATURED SERVICES PREVIEW */}
      <section className="section-padding bg-black/20 border-y border-[rgba(253,235,222,0.04)]">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-16">
            <h2 className="text-[clamp(2rem,8vw,2.75rem)] md:text-[clamp(3rem,6vw,4.5rem)] font-heading font-black uppercase text-white mb-6 leading-tight">Featured Services</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto mb-12">
            {[
              { num: "01", title: "Curate IP's", desc: "End-to-end conceptualization and execution of original esports tournament IPs." },
              { num: "02", title: "Brand Activation", desc: "Connecting non-endemic brands to the gaming audience authentically." },
              { num: "03", title: "White Label Production", desc: "Professional broadcast and tournament operations for external organizations." }
            ].map((service, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-transparent border-t border-[rgba(253,235,222,0.12)] pt-6 flex flex-col items-start group">
                <span className="text-2xl font-heading font-black text-[#810100] mb-4 opacity-50 group-hover:opacity-100 transition-opacity">{service.num}</span>
                <h3 className="text-xl font-heading font-black text-white uppercase tracking-wider mb-3">{service.title}</h3>
                <p className="text-sm text-[rgba(255,255,255,0.6)] leading-relaxed mb-6">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link href="/services" className="inline-flex items-center justify-center h-[42px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(253,235,222,0.12)] text-[#FDEBDE] font-heading font-bold uppercase text-[12px] tracking-wider hover:bg-[rgba(255,255,255,0.1)] transition-colors">
              Explore Services →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5 - FEATURED EVENTS PREVIEW */}
      <section className="section-padding">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center mb-16">
            <h2 className="text-[clamp(2rem,8vw,2.75rem)] md:text-[clamp(3rem,6vw,4.5rem)] font-heading font-black uppercase text-white mb-6 leading-tight">Latest Events</h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12 max-w-[1000px] mx-auto">
            <div className="w-full bg-[#810100]/5 border border-[#810100]/20 rounded-2xl flex flex-col justify-center items-center text-center p-12 relative overflow-hidden">
              <h3 className="text-3xl md:text-5xl font-heading font-black uppercase tracking-widest text-[#FDEBDE] mb-4">Coming Soon</h3>
              <p className="text-[rgba(255,255,255,0.72)] max-w-[500px] mx-auto text-sm leading-relaxed">
                Major tournaments and competitive experiences are being prepared. Stay tuned.
              </p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1000px] mx-auto mb-12">
            {EVENTS.slice(0, 3).map((event, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-[rgba(255,255,255,0.02)] border border-[rgba(253,235,222,0.06)] p-6 rounded-xl flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[#FDEBDE] text-[10px] font-bold uppercase tracking-[0.15em] border border-[#FDEBDE]/20 px-2.5 py-1 rounded-full">{event.game}</span>
                </div>
                <h3 className="text-lg font-heading font-black text-white mb-4 uppercase">{event.title}</h3>
                <div className="space-y-2 mt-auto border-t border-[rgba(255,255,255,0.05)] pt-4">
                  <div className="flex justify-between text-xs"><span className="text-white/40 uppercase tracking-widest text-[9px]">Prize Pool</span><span className="font-bold text-[#810100]">{event.prizePool}</span></div>
                  <div className="flex justify-between text-xs"><span className="text-white/40 uppercase tracking-widest text-[9px]">Date</span><span className="text-white/80">{event.date}</span></div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link href="/events" className="inline-flex text-[#810100] font-heading font-bold uppercase text-[12px] tracking-wider hover:text-white transition-colors">
              View All Events →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6 - PARTNER CTA PREVIEW */}
      <section className="section-padding bg-black/40 border-y border-[rgba(253,235,222,0.04)]">
        <div className="container-base">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center">
            <h2 className="text-[clamp(2rem,8vw,2.75rem)] md:text-[clamp(3rem,6vw,4.5rem)] font-heading font-black uppercase text-white mb-6 leading-tight">Partner With NovaVerse</h2>
            <p className="text-base md:text-lg text-[rgba(255,255,255,0.72)] font-light leading-relaxed mb-10 max-w-[600px] mx-auto">
              Collaborate with an esports ecosystem built for competitive gaming, youth culture, and digital-first brand engagement.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
              <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-gradient-to-br from-[#810100] to-[#630102] text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:-translate-y-1 transition-all duration-300">
                Connect on LinkedIn
              </a>
              <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-[48px] px-8 rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(253,235,222,0.12)] text-[#FDEBDE] font-heading font-bold uppercase text-[13px] tracking-wider hover:bg-[rgba(255,255,255,0.1)] transition-colors">
                Chat On WhatsApp
              </a>
            </div>
            
            <div className="border-t border-[rgba(255,255,255,0.05)] pt-12 flex flex-wrap justify-center gap-8 md:gap-16 opacity-30">
              <span className="font-heading font-black tracking-[0.2em] uppercase text-sm md:text-base">Coming Soon</span>
              <span className="font-heading font-black tracking-[0.2em] uppercase text-sm md:text-base">Brand Partner</span>
              <span className="font-heading font-black tracking-[0.2em] uppercase text-sm md:text-base">Sponsor</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 7 - COMMUNITY CTA */}
      <section className="section-padding bg-transparent">
        <div className="container-base px-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[760px] mx-auto text-center py-[64px] md:py-[80px] lg:py-[96px]">
            <span className="text-[#810100] font-bold uppercase tracking-[0.3em] text-[10px] md:text-[12px] mb-[16px] block">Community</span>
            <h2 className="text-[clamp(2rem,8vw,2.75rem)] md:text-[clamp(3rem,6vw,4.5rem)] font-heading font-black uppercase text-white mb-6 leading-tight">Join the NovaVerse Community</h2>
            <p className="text-[15px] md:text-lg text-[rgba(255,255,255,0.72)] mb-12 max-w-[600px] mx-auto">
              Connect with players, creators, tournament organizers, and esports professionals inside our official Discord community.
            </p>
            
            <a 
              href={SOCIAL_LINKS.DISCORD} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center h-[48px] md:h-[52px] px-[24px] md:px-[32px] rounded-full bg-gradient-to-br from-[#810100] to-[#630102] text-[#FDEBDE] font-bold uppercase text-[14px] md:text-[15px] tracking-[0.06em] hover:-translate-y-[3px] hover:shadow-[0_20px_50px_rgba(129,1,0,0.38)] transition-all duration-300"
            >
              <Disc className="mr-2" size={20} /> Join Discord
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
