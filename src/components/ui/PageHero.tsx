import type { ReactNode } from "react";

export function PageHero({ eyebrow, title, accent, description, aside }: { eyebrow: string; title: string; accent?: string; description: string; aside?: ReactNode }) {
  return <section className="relative overflow-hidden border-b border-white/[.07] pb-16 pt-[145px] md:pb-24 md:pt-[175px]">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(157,255,63,.085),transparent_31%)]" />
    <div className="pointer-events-none absolute inset-0 cyber-grid opacity-20" />
    <div className="container-base relative grid items-end gap-8 lg:grid-cols-[1fr_390px]">
      <div><p className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[.28em] text-[#9DFF3F]"><span className="h-px w-9 bg-[#9DFF3F]" />{eyebrow}</p><h1 className="max-w-[900px] font-heading text-[clamp(3.5rem,9vw,7rem)] font-black uppercase leading-[.86] tracking-[-.07em] text-white">{title}{accent && <><br/><span className="text-[#9DFF3F]">{accent}</span></>}</h1></div>
      <div className="border-l border-white/10 pl-6"><p className="text-base leading-7 text-white/55">{description}</p>{aside}</div>
    </div>
  </section>;
}

export function ActionPanel({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return <section className="group relative overflow-hidden border-y border-white/10 bg-[#080c09] shadow-[0_30px_90px_rgba(0,0,0,.24)]">
    <div className="pointer-events-none absolute inset-0 cyber-grid opacity-[.12]" />
    <div className="pointer-events-none absolute -right-32 -top-44 h-[500px] w-[500px] rounded-full bg-[#9DFF3F]/[.07] blur-3xl transition-opacity duration-700 group-hover:opacity-80" />
    <div className="absolute inset-y-0 left-0 w-[3px] bg-[#9DFF3F] shadow-[0_0_24px_rgba(157,255,63,.55)]" />
    <div className="relative grid md:grid-cols-[1fr_0.72fr]">
      <div className="px-7 py-10 md:px-12 md:py-12 lg:px-16">
        <p className="mb-5 flex items-center gap-3 text-[9px] font-black uppercase tracking-[.3em] text-[#9DFF3F]"><span className="h-px w-8 bg-[#9DFF3F]" />{eyebrow}</p>
        <h2 className="max-w-[760px] font-heading text-[clamp(2.35rem,5vw,4.6rem)] font-black uppercase leading-[.88] tracking-[-.06em] text-white">{title}</h2>
      </div>
      <div className="flex flex-col justify-center border-t border-white/10 px-7 py-9 md:border-l md:border-t-0 md:px-10 lg:px-12">
        <div className="mb-7 flex items-center gap-3 text-[8px] font-black uppercase tracking-[.24em] text-white/30"><span className="grid h-7 w-7 place-items-center rounded-full border border-[#9DFF3F]/35 text-[#9DFF3F]">N</span> NovaVerse / Connect</div>
        <p className="max-w-[500px] text-sm leading-6 text-white/55 md:text-[15px]">{description}</p>
        <div className="mt-7 flex flex-wrap gap-3 [&_a]:transition-all [&_a]:duration-300 [&_a:hover]:-translate-y-0.5">{children}</div>
      </div>
    </div>
    <div className="relative flex items-center justify-between border-t border-white/[.07] px-7 py-3 text-[7px] font-black uppercase tracking-[.26em] text-white/25 md:px-12 lg:px-16"><span>Strategy · Culture · Competition</span><span className="text-[#9DFF3F]">NV / 2026</span></div>
  </section>;
}
