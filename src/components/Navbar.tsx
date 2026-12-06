"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/brand/Logo";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 z-50 h-[82px] w-full border-b transition-all duration-500 ${
        scrolled ? "glass-nav shadow-[0_16px_50px_rgba(0,0,0,.22)]" : "border-white/[.06] bg-[linear-gradient(180deg,rgba(5,8,6,.88),rgba(5,8,6,.44))]"
      }`}
    >
      <div className="container-base h-full">
        <div className="flex h-full w-full items-center justify-between lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-14">
          
          <Logo />

          {/* Navigation Center */}
          <div className="hidden items-center justify-self-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`group relative py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                    isActive ? "text-[#9DFF3F]" : "text-[rgba(255,255,255,0.72)] hover:text-white"
                  }`}
                >
                  {link.name}
                  <span 
                    className={`absolute bottom-1 left-1/2 h-px -translate-x-1/2 bg-[#9DFF3F] shadow-[0_0_12px_rgba(157,255,63,0.7)] transition-all duration-300 ${
                      isActive ? "w-5" : "w-0 group-hover:w-5"
                    }`}
                  ></span>
                </Link>
              );
            })}
          </div>
          
          {/* CTA Right */}
          <div className="hidden lg:flex justify-end">
            <a
              href={SOCIAL_LINKS.DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#caff94] bg-[#9DFF3F] px-5 text-[11px] font-black uppercase tracking-[.15em] text-black shadow-[inset_0_1px_0_rgba(255,255,255,.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(157,255,63,.26)] whitespace-nowrap"
            >
              Join Discord <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex justify-end lg:hidden">
            <button
              className="group relative grid h-11 w-11 place-items-center overflow-hidden rounded-[13px] border border-white/[.14] bg-white/[.045] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.07),0_10px_30px_rgba(0,0,0,.24)] backdrop-blur-md transition-all hover:border-[#9DFF3F]/45 hover:bg-[#9DFF3F]/[.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DFF3F]/70 active:scale-95"
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
              aria-expanded={isOpen}
            >
              <span className="absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-[#9DFF3F] shadow-[0_0_8px_#9DFF3F]" />
              <span className="flex w-[21px] flex-col items-end gap-[4px]" aria-hidden="true">
                <span className="h-[1.5px] w-[21px] rounded-full bg-white transition-all duration-300 group-hover:w-[17px]" />
                <span className="h-[1.5px] w-[15px] rounded-full bg-[#9DFF3F] transition-all duration-300 group-hover:w-[21px]" />
                <span className="h-[1.5px] w-[18px] rounded-full bg-white/80 transition-all duration-300 group-hover:w-[14px]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0 0%)" }} exit={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }} transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[100] flex h-[100dvh] flex-col overflow-hidden bg-[#060906] lg:hidden">
            <div className="pointer-events-none absolute right-0 top-0 h-[55vh] w-[70vw] bg-[radial-gradient(circle_at_top_right,rgba(157,255,63,.08),transparent_64%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-[.13] [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:100%_72px]" />

            <div className="relative flex h-[78px] shrink-0 items-center justify-between border-b border-white/[.07] px-5 sm:px-7">
              <Logo onClick={() => setIsOpen(false)} />
              <button className="group relative grid h-10 w-10 place-items-center rounded-full border border-white/[.12] bg-white/[.04] text-white transition-all hover:border-[#9DFF3F]/40 hover:bg-[#9DFF3F]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9DFF3F]/70" onClick={() => setIsOpen(false)} aria-label="Close menu">
                <span className="absolute h-px w-[18px] rotate-45 bg-white transition-transform group-hover:rotate-[135deg]" />
                <span className="absolute h-px w-[18px] -rotate-45 bg-[#9DFF3F] transition-transform group-hover:rotate-45" />
              </button>
            </div>

            <div className="relative flex min-h-0 w-full flex-grow flex-col overflow-y-auto px-5 pb-5 pt-6 sm:px-7 sm:pb-7 sm:pt-8">
              <div className="mb-4 flex items-end justify-between border-b border-white/[.08] pb-4">
                <div>
                  <p className="mb-1.5 text-[8px] font-black uppercase tracking-[.34em] text-[#9DFF3F]">Navigation</p>
                  <p className="font-heading text-[clamp(1.55rem,7vw,2.25rem)] font-black uppercase leading-none tracking-[-.05em] text-white">Menu</p>
                </div>
                <p className="mb-0.5 text-[9px] font-bold tracking-[.14em] text-white/30">01—07</p>
              </div>

              <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } } }} className="flex flex-col">
                {NAV_LINKS.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div key={link.name} variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } } }}>
                      <Link href={link.href} onClick={() => setIsOpen(false)} aria-current={isActive ? "page" : undefined} className="group relative flex min-h-[45px] items-center border-b border-white/[.065] transition-colors">
                        <span className={`mr-4 w-4 font-sans text-[8px] font-bold tracking-[.1em] transition-colors ${isActive ? "text-[#9DFF3F]" : "text-white/20 group-hover:text-white/45"}`}>{String(index + 1).padStart(2, "0")}</span>
                        <span className={`font-heading text-[clamp(1.18rem,5.8vw,1.55rem)] font-black uppercase leading-none tracking-[-.035em] transition-all duration-300 ${isActive ? "translate-x-1 text-[#9DFF3F]" : "text-white/68 group-hover:translate-x-1 group-hover:text-white"}`}>{link.name}</span>
                        <span className={`ml-auto transition-all duration-300 ${isActive ? "w-9 opacity-100" : "w-0 opacity-0 group-hover:w-7 group-hover:opacity-100"}`}><span className="block h-px w-full bg-[#9DFF3F]" /></span>
                        {isActive && <span className="ml-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9DFF3F] shadow-[0_0_9px_rgba(157,255,63,.8)]" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>

              <div className="mt-auto pt-6">
                <a href={SOCIAL_LINKS.DISCORD} target="_blank" rel="noopener noreferrer" className="group flex h-[52px] w-full items-center justify-between rounded-full bg-[#9DFF3F] pl-6 pr-2 text-[10px] font-black uppercase tracking-[.18em] text-black shadow-[0_16px_40px_rgba(157,255,63,.15)] transition-all active:scale-[.985]">
                  Join Discord
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-[#9DFF3F]"><ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
