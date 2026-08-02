import { ArrowRight, ArrowUpRight, Handshake, Radio, Sparkles } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

const signals = [
  { value: "IP", label: "Owned formats", note: "Original properties" },
  { value: "360°", label: "Full-funnel", note: "One connected campaign" },
  { value: "LIVE", label: "Real communities", note: "Participation over reach" },
  { value: "IND", label: "Culture first", note: "Built for India" },
];

export function BrandPartnershipCTA() {
  return <section className="relative overflow-hidden border-y border-white/[.07] bg-[#070a08]">
    <div className="pointer-events-none absolute inset-0 cyber-grid opacity-[.1]" />
    <div className="pointer-events-none absolute -right-28 -top-48 h-[620px] w-[620px] rounded-full bg-[#9DFF3F]/[.065] blur-3xl" />
    <div className="container-base relative py-8 md:py-10">
      <div className="relative overflow-hidden border border-white/10 bg-[#0a0e0b]/95 shadow-[0_40px_120px_rgba(0,0,0,.35)]">
        <div className="absolute inset-y-0 left-0 w-[3px] bg-[#9DFF3F] shadow-[0_0_28px_rgba(157,255,63,.5)]" />
        <div className="grid lg:grid-cols-[1.12fr_.88fr]">
          <div className="relative px-6 py-10 sm:px-9 md:px-12 md:py-12 lg:px-14">
            <div className="mb-9 flex items-center justify-between border-b border-white/[.08] pb-4">
              <p className="flex items-center gap-3 text-[8px] font-black uppercase tracking-[.28em] text-[#9DFF3F] md:text-[9px]"><Sparkles size={13} /> Brand partnership studio</p>
              <span className="hidden items-center gap-2 text-[7px] font-black uppercase tracking-[.2em] text-white/30 sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9DFF3F]" /> Now building</span>
            </div>
            <h2 className="max-w-[10ch] font-heading text-[clamp(2.7rem,7.2vw,5.6rem)] font-black uppercase leading-[.83] tracking-[-.07em] text-white">Enter gaming culture.<br/><span className="text-[#9DFF3F]">Earn relevance.</span></h2>
            <p className="mt-6 max-w-[580px] text-sm leading-6 text-white/56 md:text-base md:leading-7">We turn brand ambition into tournament IPs, creator-led campaigns and community moments people choose to join.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="group inline-flex h-[52px] items-center justify-between gap-5 rounded-full bg-[#9DFF3F] pl-6 pr-2 text-[9px] font-black uppercase tracking-[.16em] text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(157,255,63,.2)] sm:justify-start md:text-[10px]">Build with NovaVerse <span className="grid h-10 w-10 place-items-center rounded-full bg-black text-[#9DFF3F]"><ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" /></span></a>
              <a href={SOCIAL_LINKS.WHATSAPP} target="_blank" rel="noopener noreferrer" className="group inline-flex h-[52px] items-center justify-between gap-5 rounded-full border border-white/15 bg-white/[.025] px-6 text-[9px] font-black uppercase tracking-[.16em] text-white transition-colors hover:border-[#9DFF3F]/45 hover:text-[#9DFF3F] md:text-[10px]">WhatsApp channel <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></a>
            </div>
          </div>
          <div className="relative border-t border-white/10 bg-[#080c09] p-5 sm:p-7 md:p-9 lg:border-l lg:border-t-0">
            <div className="mb-5 flex items-center justify-between"><div className="grid h-11 w-11 place-items-center border border-[#9DFF3F]/30 bg-[#9DFF3F]/[.06] text-[#9DFF3F]"><Handshake size={22} strokeWidth={1.5} /></div><span className="text-[7px] font-black uppercase tracking-[.22em] text-white/25">NV / Partnership system</span></div>
            <div className="grid grid-cols-2 gap-2">
              {signals.map((signal, index) => <div key={signal.label} className="group/signal relative min-h-[132px] overflow-hidden border border-white/[.09] bg-white/[.018] p-4 transition-colors hover:border-[#9DFF3F]/30 hover:bg-[#9DFF3F]/[.035] sm:p-5"><span className="absolute right-3 top-3 text-[7px] font-black tracking-[.18em] text-white/18">0{index + 1}</span><strong className="font-heading text-2xl font-black uppercase tracking-[-.03em] text-white sm:text-3xl">{signal.value}</strong><p className="mt-5 text-[8px] font-black uppercase tracking-[.16em] text-[#9DFF3F]">{signal.label}</p><p className="mt-1 text-[10px] text-white/35">{signal.note}</p></div>)}
            </div>
            <div className="mt-5 flex items-center gap-3 border-t border-white/[.08] pt-4 text-[7px] font-black uppercase tracking-[.2em] text-white/28"><Radio size={12} className="text-[#9DFF3F]" /> Strategy · IP · Production · Distribution</div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
