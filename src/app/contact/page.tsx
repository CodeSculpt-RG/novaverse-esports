"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SOCIAL_LINKS } from "@/lib/constants";
import { motion } from "framer-motion";
import { BriefcaseBusiness, Camera, Clapperboard, Gamepad2, MailCheck, Megaphone } from "lucide-react";

export default function ContactPage() {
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
            Contact Us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-lg md:text-xl text-[rgba(255,255,255,0.72)] font-light leading-relaxed">
            Reach out to our team for partnerships, business inquiries, or general support.
          </motion.p>
        </div>
      </section>

      <section className="section-padding min-h-[50vh] flex flex-col justify-center">
        <div className="container-base relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-[720px] mx-auto text-center flex flex-col items-center">
            <span className="text-[#9DFF3F] font-bold uppercase tracking-[0.3em] text-[10px] md:text-xs mb-[16px] block">Social Hub</span>
            <h2 className="text-4xl md:text-5xl font-heading font-black uppercase text-white mb-[20px]">Connect With NovaVerse</h2>
            <p className="text-lg text-[rgba(255,255,255,0.72)] mb-[56px] max-w-[500px]">
              Join the community, collaborate with us, or start a conversation.
            </p>
            
            <motion.div variants={staggerContainer} className="flex flex-row justify-center gap-[24px] md:gap-[32px] mb-[64px] flex-wrap max-w-[600px] mx-auto">
              {[
                { icon: <Gamepad2 size={32} className="md:w-8 md:h-8" />, label: "Discord", url: SOCIAL_LINKS.DISCORD },
                { icon: <Camera size={32} className="md:w-8 md:h-8" />, label: "Instagram", url: SOCIAL_LINKS.INSTAGRAM },
                { icon: <Clapperboard size={32} className="md:w-8 md:h-8" />, label: "YouTube", url: SOCIAL_LINKS.YOUTUBE },
                { icon: <BriefcaseBusiness size={32} className="md:w-8 md:h-8" />, label: "LinkedIn", url: SOCIAL_LINKS.LINKEDIN },
                { icon: <Megaphone size={32} className="md:w-8 md:h-8" />, label: "WhatsApp Channel", url: SOCIAL_LINKS.WHATSAPP },
              ].map((social, idx) => (
                <motion.div key={idx} variants={fadeUp} className="flex flex-col items-center gap-[16px] group">
                  <a 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-[64px] h-[64px] md:w-[80px] md:h-[80px] rounded-full bg-[rgba(255,255,255,0.05)] border border-[rgba(157,255,63,0.20)] flex items-center justify-center text-[rgba(255,255,255,0.65)] group-hover:text-black group-hover:-translate-y-2 group-hover:bg-[#9DFF3F] group-hover:border-[#9DFF3F] group-hover:shadow-[0_18px_42px_rgba(157,255,63,0.24)] transition-all duration-300 shadow-xl"
                  >
                    {social.icon}
                  </a>
                  <span className="text-[rgba(255,255,255,0.4)] uppercase tracking-widest text-[10px] font-bold group-hover:text-white transition-colors">{social.label}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="border-t border-[rgba(255,255,255,0.1)] pt-[48px] w-full max-w-[600px] mt-[12px]">
              <h3 className="text-2xl md:text-3xl font-heading font-black uppercase text-white mb-6">Send Us a Message</h3>
              <form action="https://formspree.io/f/mojzgzjy" method="POST" className="flex flex-col gap-5 text-left w-full">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm text-[rgba(255,255,255,0.72)] uppercase tracking-wider font-bold">Email Address</label>
                  <input type="email" id="email" name="email" required className="bg-[rgba(255,255,255,0.05)] border border-[rgba(157,255,63,0.20)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#9DFF3F] transition-colors" placeholder="your@email.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm text-[rgba(255,255,255,0.72)] uppercase tracking-wider font-bold">Message</label>
                  <textarea id="message" name="message" required rows={5} className="bg-[rgba(255,255,255,0.05)] border border-[rgba(157,255,63,0.20)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#9DFF3F] transition-colors resize-none" placeholder="How can we help?"></textarea>
                </div>
                <button type="submit" className="mt-2 bg-[#9DFF3F] text-black font-bold uppercase tracking-wider py-4 px-8 rounded-full hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(157,255,63,0.25)] transition-all self-center md:self-start w-full md:w-auto">
                  Send Message
                </button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
