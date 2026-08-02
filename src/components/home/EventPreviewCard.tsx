import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy, Users } from "lucide-react";

type EventCardData = {
  title: string;
  game: string;
  status: string;
  prizePool: string;
  slots: string;
  date: string;
  type: string;
  image?: string;
  imageAlt?: string;
};

export function EventPreviewCard({ event, featured = false }: { event: EventCardData; featured?: boolean }) {
  return (
    <article className={`group relative flex h-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0f0d] shadow-[0_24px_80px_rgba(0,0,0,.3)] transition-all duration-500 hover:-translate-y-1 hover:border-[#9DFF3F]/40 ${featured ? "min-h-[520px]" : "min-h-[250px]"}`}>
      {event.image && <Image src={event.image} alt={event.imageAlt ?? event.title} fill sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 40vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]" />}
      <div className={`absolute inset-0 ${featured ? "bg-[linear-gradient(180deg,rgba(4,7,5,.03)_15%,rgba(4,7,5,.38)_48%,rgba(4,7,5,.98)_100%)]" : "bg-[linear-gradient(90deg,rgba(4,7,5,.95)_0%,rgba(4,7,5,.72)_57%,rgba(4,7,5,.18)_100%)] md:bg-[linear-gradient(180deg,rgba(4,7,5,.12)_5%,rgba(4,7,5,.92)_100%)]"}`} />
      <div className="absolute inset-0 rounded-[24px] opacity-0 ring-1 ring-inset ring-[#9DFF3F]/35 transition-opacity duration-500 group-hover:opacity-100" />

      <div className={`relative z-10 flex w-full flex-col ${featured ? "justify-between p-6 md:p-8" : "justify-end p-5 md:p-6"}`}>
        {featured && (
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-[#9DFF3F]/30 bg-black/35 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.2em] text-[#9DFF3F] backdrop-blur-md">Featured event</span>
            <span className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.17em] text-white/55"><span className="h-1.5 w-1.5 rounded-full bg-[#9DFF3F] shadow-[0_0_8px_#9DFF3F]" /> {event.status}</span>
          </div>
        )}

        <div>
          {!featured && <div className="mb-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#9DFF3F]" /><span className="text-[9px] font-bold uppercase tracking-[.18em] text-white/55">{event.status}</span></div>}
          <p className="mb-2 text-[10px] font-black uppercase tracking-[.22em] text-[#9DFF3F]">{event.game} · {event.type}</p>
          <h3 className={`max-w-[18ch] font-heading font-black uppercase tracking-[-.035em] text-white ${featured ? "text-[clamp(2rem,5vw,3.5rem)] leading-[.96]" : "text-[clamp(1.35rem,3vw,1.8rem)] leading-[1.02]"}`}>{event.title}</h3>

          <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-4 ${featured ? "max-w-[620px]" : ""}`}>
            <div className="flex items-center gap-2"><Trophy size={14} className="text-[#9DFF3F]" /><span className="text-[9px] font-bold uppercase tracking-[.14em] text-white/42">Prize</span><span className="text-xs font-black text-white">{event.prizePool}</span></div>
            <div className="flex items-center gap-2"><Users size={14} className="text-[#9DFF3F]" /><span className="text-[9px] font-bold uppercase tracking-[.14em] text-white/42">Slots</span><span className="text-xs font-black text-white">{event.slots}</span></div>
            <span className="text-[10px] font-bold uppercase tracking-[.12em] text-white/48">{event.date}</span>
            {featured && <Link href="/events" aria-label={`View ${event.title}`} className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-[#9DFF3F] text-black transition-transform hover:rotate-45"><ArrowUpRight size={17} /></Link>}
          </div>
        </div>
      </div>
    </article>
  );
}
