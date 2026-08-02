import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export function BrandPartnershipBanner() {
  const proof = [["IP", "Owned formats"], ["360°", "Campaign system"], ["LIVE", "Community access"]];
  return <section className="relative overflow-hidden border-y border-white/[.07] bg-[#060806]">
    <div className="grid lg:min-h-[420px] lg:grid-cols-[1.04fr_.96fr]">
      <div className="relative min-h-[280px] overflow-hidden sm:min-h-[330px] lg:min-h-full">
        <Image src="/images/services/brand-activation.png" alt="NovaVerse esports brand activation connecting partners with gaming audiences" fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-cover object-center transition-transform duration-[1400ms] hover:scale-[1.025]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,6,.08),rgba(6,8,6,.18)_55%,rgba(6,8,6,.88))] lg:bg-[linear-gradient(270deg,#060806_0%,rgba(6,8,6,.62)_14%,rgba(6,8,6,.05)_50%,rgba(6,8,6,.42)_100%)]" />
        <div className="absolute inset-x-4 bottom-4 grid grid-cols-3 border border-white/15 bg-black/60 backdrop-blur-xl sm:inset-x-8 sm:bottom-7">
          {proof.map(([value, label]) => <div key={label} className="min-w-0 border-r border-white/10 px-2.5 py-3 last:border-r-0 sm:px-5"><strong className="font-heading text-base font-black uppercase text-white sm:text-xl">{value}</strong><p className="mt-1 truncate text-[5px] font-black uppercase tracking-[.1em] text-[#9DFF3F] sm:text-[7px] sm:tracking-[.13em]">{label}</p></div>)}
        </div>
        <div className="absolute left-5 top-5 flex items-center gap-2 text-[7px] font-black uppercase tracking-[.2em] text-white/70 sm:left-8 sm:top-8"><span className="h-1.5 w-1.5 rounded-full bg-[#9DFF3F] shadow-[0_0_10px_#9DFF3F]" /> Built for India</div>
      </div>
      <div className="relative z-10 flex items-center bg-[#060806] px-5 py-9 sm:px-9 sm:py-10 lg:pl-12 lg:pr-[max(3rem,calc((100vw-1280px)/2))]">
        <span aria-hidden="true" className="pointer-events-none absolute -right-3 top-1/2 -translate-y-1/2 font-heading text-[clamp(6rem,11vw,11rem)] font-black uppercase leading-none tracking-[-.08em] text-white/[.018]">Partner</span>
        <div className="relative ml-auto flex w-full max-w-[650px] flex-col items-end text-right">
          <div className="mb-6 flex w-full items-center justify-between border-b border-white/10 pb-3">
            <span className="text-[7px] font-black uppercase tracking-[.2em] text-white/25">NV / 04</span>
            <p className="text-right text-[8px] font-black uppercase tracking-[.28em] text-[#9DFF3F] md:text-[9px]">Brand partnerships</p>
          </div>
          <h2 className="max-w-[10ch] font-heading text-[2.55rem] font-black uppercase leading-[.84] tracking-[-.065em] text-white sm:text-[3.2rem] lg:text-[clamp(3.15rem,4.35vw,4.35rem)] lg:leading-[.83]">Enter gaming culture.<br/><span className="text-[#9DFF3F]">Earn relevance.</span></h2>
          <p className="mt-5 max-w-[550px] text-sm leading-6 text-white/58 md:text-[15px]">We turn brand ambition into tournament IPs, creator-led campaigns and community moments people choose to join.</p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:justify-end">
            <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="group inline-flex h-[48px] items-center justify-between gap-5 rounded-full bg-[#9DFF3F] pl-6 pr-2 text-[9px] font-black uppercase tracking-[.16em] text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(157,255,63,.2)] sm:justify-start md:text-[10px]">Build with NovaVerse <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#9DFF3F]"><ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" /></span></a>
            <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="group inline-flex h-[48px] items-center justify-between gap-5 rounded-full border border-white/16 px-6 text-[9px] font-black uppercase tracking-[.16em] text-white transition-colors hover:border-[#9DFF3F]/45 hover:text-[#9DFF3F] md:text-[10px]">WhatsApp <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></a>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
