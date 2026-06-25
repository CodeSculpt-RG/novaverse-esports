import React from "react";
import Link from "next/link";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { Disc, Camera, Tv, Briefcase, MessageCircle } from "lucide-react"; 

export function Footer() {
  return (
    <footer className="bg-transparent border-t border-white/5 py-12 md:py-16">
      <div className="container-base">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-4 mb-12">
          
          <div className="md:w-1/3 flex flex-col items-start text-left">
            <Link href="/" className="text-2xl font-heading font-black text-white flex items-center gap-2 mb-2 tracking-widest">
              <span className="text-brand-primary">NOVA</span>VERSE
            </Link>
            <p className="text-white/60 font-light leading-relaxed max-w-[280px] text-sm">
              Building India&apos;s next generation esports ecosystem.
            </p>
          </div>

          <div className="md:w-1/3 flex justify-start md:justify-center w-full md:w-auto">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-white/60 text-[11px] md:text-xs font-semibold tracking-wider uppercase">
              {NAV_LINKS.slice(0, 4).map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-brand-primary transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-1/3 flex justify-start md:justify-end gap-5">
            <a href={SOCIAL_LINKS.DISCORD} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label="Discord">
              <Disc size={20} />
            </a>
            <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label="Instagram">
              <Camera size={20} />
            </a>
            <a href={SOCIAL_LINKS.YOUTUBE} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label="YouTube">
              <Tv size={20} />
            </a>
            <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label="LinkedIn">
              <Briefcase size={20} />
            </a>
            <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors" aria-label="WhatsApp">
              <MessageCircle size={20} />
            </a>
          </div>
          
        </div>

        <div className="border-t border-[rgba(253,235,222,0.08)] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-[10px] md:text-xs font-medium tracking-widest uppercase">
            &copy; 2026 NovaVerse Esports. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-white/40 text-[10px] md:text-xs font-medium tracking-widest uppercase">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
