"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 h-[76px] ${
        scrolled ? "glass-nav" : "bg-[rgba(5,8,6,0.20)] border-b border-transparent"
      }`}
    >
      <div className="container-base h-full">
        <div className="flex justify-between h-[76px] items-center lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-14 w-full">
          
          <Logo />

          {/* Navigation Center */}
          <div className="hidden lg:flex justify-self-center items-center gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[13px] font-bold tracking-[0.08em] uppercase transition-colors relative group py-2 ${
                    isActive ? "text-[#9DFF3F]" : "text-[rgba(255,255,255,0.72)] hover:text-white"
                  }`}
                >
                  {link.name}
                  <span 
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#9DFF3F] shadow-[0_0_12px_rgba(157,255,63,0.7)] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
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
              className="flex items-center justify-center h-[42px] px-[24px] rounded-full bg-[#9DFF3F] text-black font-bold uppercase text-[13px] tracking-wider hover:-translate-y-[2px] hover:shadow-[0_15px_34px_rgba(157,255,63,0.34)] transition-all duration-300 whitespace-nowrap"
            >
              Join Discord
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex justify-end lg:hidden">
            <button
              className="text-white relative p-2 focus:outline-none transition-transform active:scale-95"
              onClick={() => setIsOpen(true)}
              aria-label="Open Menu"
            >
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="2.5" rx="1.25" fill="white"/>
                <rect y="8.75" width="28" height="2.5" rx="1.25" fill="white"/>
                <rect y="17.5" width="28" height="2.5" rx="1.25" fill="white"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="lg:hidden fixed inset-0 bg-[#050806] cyber-grid flex flex-col z-[100] h-[100dvh]"
          >
            <div className="flex justify-between items-center h-[76px] px-[24px] border-b border-[rgba(157,255,63,0.14)]">
              <Logo onClick={() => setIsOpen(false)} />
              <button
                className="text-white p-2 focus:outline-none"
                onClick={() => setIsOpen(false)}
                aria-label="Close Menu"
              >
                <X size={32} />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center space-y-8 w-full flex-grow px-8">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-[clamp(1.5rem,6vw,2rem)] font-heading font-bold uppercase tracking-[0.1em] transition-colors ${
                      isActive ? "text-[#9DFF3F]" : "text-[rgba(255,255,255,0.72)] hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-8 border-t border-white/10 w-full flex justify-center mt-4">
                <a
                  href={SOCIAL_LINKS.DISCORD}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-[48px] px-[24px] rounded-full bg-[#9DFF3F] text-black font-heading font-bold uppercase text-[14px] tracking-wider shadow-[0_16px_38px_rgba(157,255,63,0.25)]"
                >
                  Join Discord
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
