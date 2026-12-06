import Link from "next/link";
import { Zap } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-poster.webp" aria-hidden="true" className="h-full w-full object-cover">
          <source src="/homescreen-mobile.mp4" type="video/mp4" media="(max-width: 1023px)" />
          <source src="/homescreen.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.62)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.68)_45%,rgba(0,0,0,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_50%,rgba(157,255,63,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55)_0%,transparent_45%,#050806_100%)]" />
        <div className="scanline absolute inset-0 opacity-[0.12]" />
      </div>

      <div className="container-base relative z-10 flex min-h-[100svh] items-center pt-[96px] pb-24">
        <div
          className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center md:mx-0 md:items-start md:text-left"
        >
          <div
            className="hero-enter mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(157,255,63,0.45)] bg-[rgba(157,255,63,0.08)] px-4 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-[#9DFF3F] shadow-[0_0_28px_rgba(157,255,63,0.16)] md:text-xs"
          >
            <Zap size={14} />
            Premier Esports Ecosystem
          </div>

          <h1
            className="hero-enter [animation-delay:100ms] max-w-full text-[clamp(2.5rem,13vw,3.8rem)] font-black uppercase leading-[0.92] text-white text-glow md:text-[clamp(3rem,8vw,5rem)] lg:text-[clamp(4rem,8vw,7.5rem)]"
          >
            Compete.
            <br />
            Dominate.
            <br />
            Evolve.
          </h1>

          <p
            className="hero-enter [animation-delay:200ms] mt-7 max-w-[640px] text-[15px] leading-relaxed text-white/75 md:text-lg"
          >
            NovaVerse Esports brings players, creators and brands together through tournaments, event production and gaming content in India.
          </p>

          <div className="hero-enter [animation-delay:300ms] mt-10 flex w-full max-w-[460px] flex-col gap-4 sm:flex-row md:max-w-none">
            <Link
              href="/events"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#9DFF3F] px-7 text-[12px] font-black uppercase tracking-[0.12em] text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(157,255,63,0.34)] md:h-[54px] md:px-8"
            >
              Join A Tournament
            </Link>
            <a
              href={SOCIAL_LINKS.DISCORD}
              data-analytics-event="event_registration_click"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/45 bg-black/20 px-7 text-[12px] font-black uppercase tracking-[0.12em] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#9DFF3F] hover:text-[#9DFF3F] md:h-[54px] md:px-8"
            >
              Register Your Team
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 h-10 w-[1px] -translate-x-1/2 overflow-hidden bg-white/15">
        <div className="h-4 w-full animate-[marquee_1.8s_linear_infinite] bg-[#9DFF3F]" />
      </div>
    </section>
  );
}
