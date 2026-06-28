import Link from "next/link";
import { SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { Gamepad2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(157,255,63,0.18)] bg-[#050806] py-10 md:py-12">
      <div className="container-base">
        <div className="grid gap-10 text-center md:grid-cols-[1.2fr_1fr_1.1fr] md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="mb-3 flex flex-col items-center font-heading uppercase leading-none md:items-start">
              <span className="text-[24px] font-black tracking-[0.14em] text-white">
                <span className="text-[#9DFF3F] drop-shadow-[0_0_14px_rgba(157,255,63,0.35)]">NOVA</span> VERSE
              </span>
              <span className="mt-1 text-[9px] font-bold tracking-[0.32em] text-white/65">ESPORTS</span>
            </Link>
            <p className="max-w-[360px] text-sm leading-relaxed text-white/70">
              India&apos;s next-generation esports ecosystem built for tournaments, teams, creators, and competitive gaming culture.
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
          <div className="flex gap-6 text-[10px] font-medium uppercase tracking-widest text-white/42 md:text-xs">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#9DFF3F]">Privacy Policy</Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-[#9DFF3F]">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
