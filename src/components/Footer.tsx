import Link from "next/link";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { Gamepad2, Megaphone } from "lucide-react";
import { NovaVerseIcon } from "./brand/NovaVerseIcon";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export function Footer() {
  return (
    <footer className="border-t border-[rgba(157,255,63,0.18)] bg-[#050806] py-10 md:py-12">
      <div className="container-base">
        <div className="grid gap-10 text-center md:grid-cols-[1.2fr_1fr_1.1fr] md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="mb-4 flex items-center gap-3 transition-opacity hover:opacity-80">
              <NovaVerseIcon className="w-8 h-8 md:w-10 md:h-10 text-[#9DFF3F]" />
              <div className="flex flex-col items-start justify-center">
                <div className="font-sans text-xl sm:text-2xl md:text-3xl font-black uppercase leading-none tracking-tight whitespace-nowrap flex items-center">
                  <span className="text-[#9DFF3F]">NOVA</span>
                  <span className="text-white">VERSE</span>
                </div>
                <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-[0.3em] mt-0.5 whitespace-nowrap">
                  ESPORTS
                </span>
              </div>
            </Link>
            <p className="max-w-[360px] text-sm leading-relaxed text-white/70">
              Next-generation esports ecosystem built for tournaments, teams, creators, and competitive gaming culture.
            </p>
          </div>

          <nav className="flex flex-col items-center md:items-start">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-[#9DFF3F]">Quick Links</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white/62">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="transition-colors hover:text-[#9DFF3F]">{link.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-center md:items-end">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.24em] text-[#9DFF3F]">Community</p>
            <a
              href={SOCIAL_LINKS.DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-full border border-[rgba(157,255,63,0.24)] bg-white/[0.04] px-5 text-[12px] font-black uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:border-[#9DFF3F] hover:text-[#9DFF3F] hover:shadow-[0_0_24px_rgba(157,255,63,0.18)]"
            >
              <Gamepad2 className="mr-2" size={17} />
              Join Discord
            </a>
            <p className="mt-4 max-w-[300px] text-sm leading-relaxed text-white/55 md:text-right">
              Match updates, team registration, community drops, and tournament announcements.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[rgba(157,255,63,0.12)] pt-5 text-center md:flex-row md:text-left">
          <p className="text-[10px] font-medium uppercase tracking-widest text-white/42 md:text-xs">
            &copy; 2026 NovaVerse Esports. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={SOCIAL_LINKS.INSTAGRAM} target="_blank" rel="noopener noreferrer"><InstagramIcon className="w-5 h-5 text-gray-400 hover:text-brand-primary transition-colors"/></a>
            <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="w-5 h-5 text-gray-400 hover:text-brand-primary transition-colors"/></a>
            <a href={SOCIAL_LINKS.YOUTUBE} target="_blank" rel="noopener noreferrer"><YoutubeIcon className="w-5 h-5 text-gray-400 hover:text-brand-primary transition-colors"/></a>
            <a href={SOCIAL_LINKS.DISCORD} target="_blank" rel="noopener noreferrer"><Gamepad2 className="w-5 h-5 text-gray-400 hover:text-brand-primary transition-colors"/></a>
            <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer"><Megaphone className="w-5 h-5 text-gray-400 hover:text-brand-primary transition-colors"/></a>
          </div>
          <div className="flex gap-6 text-[10px] font-medium uppercase tracking-widest text-white/42 md:text-xs mt-2 md:mt-0">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#9DFF3F]">Privacy Policy</Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-[#9DFF3F]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
