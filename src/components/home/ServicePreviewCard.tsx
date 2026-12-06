import Image from "next/image";
import Link from "next/link";

export function ServicePreviewCard({ index, title, description, image, alt }: { index: number; title: string; description: string; image: string; alt: string }) {
  return (
    <article className="group relative flex min-h-[430px] h-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0f0d] shadow-[0_24px_80px_rgba(0,0,0,.28)] transition duration-500 hover:-translate-y-1 hover:border-[#9DFF3F]/45 hover:shadow-[0_30px_90px_rgba(0,0,0,.55)]">
      <Image src={image} alt={alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.035]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,7,5,.03)_10%,rgba(4,7,5,.46)_52%,rgba(4,7,5,.98)_100%)]" />
      <div className="absolute inset-0 rounded-[24px] opacity-0 ring-1 ring-inset ring-[#9DFF3F]/40 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative z-10 mt-auto w-full p-6 md:p-7">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-heading text-xs font-black tracking-[.18em] text-[#9DFF3F]">{String(index).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-[#9DFF3F]/50" />
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/48">NovaVerse Service</span>
        </div>
        <h3 className="max-w-[18ch] font-heading text-[clamp(1.45rem,2.5vw,2rem)] font-black uppercase leading-[1.02] tracking-[-.02em] text-white">{title}</h3>
        <p className="mt-3 max-w-[38ch] text-sm leading-6 text-white/66">{description}</p>
        <Link href="/contact" aria-label={`Discuss ${title}`} data-analytics-event="service_inquiry_click" className="mt-5 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[.16em] text-white transition-colors hover:text-[#9DFF3F]">
          Discuss project <span aria-hidden="true" className="text-[#9DFF3F] transition-transform group-hover:translate-x-1">↗</span>
        </Link>
      </div>
    </article>
  );
}
