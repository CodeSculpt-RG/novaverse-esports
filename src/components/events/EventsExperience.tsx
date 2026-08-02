"use client";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Radio, Trophy, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { EVENTS_DATA } from "@/lib/events-data";

const art = ["/images/events/legends-arena.png", "/images/events/cricket-elite.png", "/images/events/weekly-wars.png"];

export function EventsExperience() {
  const completed = EVENTS_DATA.filter((event) => event.status === "Completed");
  const cancelled = EVENTS_DATA.filter((event) => event.status === "Cancelled");
  return <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
    <Navbar />
    <section className="relative overflow-hidden border-b border-white/[.07] pb-16 pt-[145px] md:pb-24 md:pt-[175px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(157,255,63,.09),transparent_30%)] cyber-grid opacity-30" />
      <div className="container-base relative grid items-end gap-8 lg:grid-cols-[1fr_420px]">
        <div><p className="mb-5 text-[10px] font-black uppercase tracking-[.28em] text-[#9DFF3F]">Tournament platform</p><h1 className="font-heading text-[clamp(3.8rem,11vw,8rem)] font-black uppercase leading-[.82] tracking-[-.075em]">Play.<br /><span className="text-[#9DFF3F]">Compete .</span><br />Be remembered.</h1></div>
        <div className="border-l border-white/10 pl-6"><p className="text-base leading-7 text-white/58">Competitive events built around fair play, clean production and unforgettable community moments.</p><div className="mt-6 flex gap-8"><Stat value="5+" label="Events delivered" /><Stat value="470+" label="Competitive slots" /></div></div>
      </div>
    </section>

    <section className="section-padding border-b border-white/[.06] bg-[#070a08]"><div className="container-base">
      <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative min-h-[480px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_35px_100px_rgba(0,0,0,.38)]">
        <Image src={art[0]} alt="NovaVerse esports arena prepared for a future event" fill priority sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,6,4,.98),rgba(3,6,4,.78)_48%,rgba(3,6,4,.1))]" />
        <div className="relative flex min-h-[480px] max-w-[680px] flex-col justify-between p-7 md:p-12"><span className="flex w-fit items-center gap-2 rounded-full border border-[#9DFF3F]/25 bg-[#9DFF3F]/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-[.2em] text-[#9DFF3F]"><Radio size={12} /> In production</span><div><p className="mb-3 text-[10px] font-black uppercase tracking-[.25em] text-[#9DFF3F]">The next drop</p><h2 className="font-heading text-[clamp(2.6rem,7vw,5rem)] font-black uppercase leading-[.9] tracking-[-.055em]">A new arena<br />is loading.</h2><p className="mt-5 max-w-[450px] text-sm leading-6 text-white/55">The next NovaVerse competition is being shaped. Follow the community to catch registration before the lobby fills.</p><Link href="/contact" className="group mt-7 inline-flex h-12 items-center gap-4 rounded-full bg-[#9DFF3F] pl-6 pr-2 text-[10px] font-black uppercase tracking-[.17em] text-black">Get event updates <span className="grid h-9 w-9 place-items-center rounded-full bg-black text-[#9DFF3F]"><ArrowUpRight size={15} /></span></Link></div></div>
      </motion.div>
    </div></section>

    <section className="section-padding"><div className="container-base">
      <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 md:flex-row md:items-end"><div><p className="mb-3 text-[10px] font-black uppercase tracking-[.28em] text-[#9DFF3F]">Competition archive</p><h2 className="font-heading text-[clamp(2.5rem,7vw,4.75rem)] font-black uppercase leading-none tracking-[-.055em]">Past events</h2></div><p className="max-w-[370px] text-sm leading-6 text-white/45">A record of tournaments, formats and communities that competed with NovaVerse.</p></div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">{completed.map((event, index) => <EventCard key={event.id} event={event} index={index} />)}</div>
      <div className="mt-20"><div className="mb-6 flex items-center gap-4"><h3 className="text-[10px] font-black uppercase tracking-[.25em] text-white/38">Cancelled records</h3><span className="h-px flex-1 bg-white/[.07]" /></div><div className="grid gap-3 md:grid-cols-2">{cancelled.map(event => <div key={event.id} className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5"><div className="mb-3 flex justify-between gap-3"><span className="text-[9px] font-black uppercase tracking-[.17em] text-white/28">{event.date} · {event.game}</span><span className="text-[8px] font-black uppercase tracking-[.16em] text-red-300/60">Cancelled</span></div><h4 className="font-heading text-lg font-black uppercase text-white/65">{event.title}</h4><p className="mt-2 text-xs leading-5 text-white/35">{event.note}</p></div>)}</div></div>
    </div></section><Footer />
  </main>;
}

function EventCard({ event, index }: { event: (typeof EVENTS_DATA)[number]; index: number }) { return <motion.article initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`group relative flex min-h-[390px] overflow-hidden rounded-[24px] border border-white/10 bg-[#0b0f0d] transition-all hover:-translate-y-1 hover:border-[#9DFF3F]/35 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}><Image src={art[index % 3]} alt={`${event.title} esports event`} fill sizes="(max-width:1024px) 100vw,50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_10%,rgba(3,6,4,.4)_50%,rgba(3,6,4,.98))]" /><div className="relative z-10 mt-auto w-full p-6"><div className="mb-3 flex justify-between"><span className="text-[9px] font-black uppercase tracking-[.2em] text-[#9DFF3F]">{event.game} · {event.type}</span><span className="text-[8px] uppercase tracking-[.16em] text-white/40">Completed</span></div><h3 className="font-heading text-[clamp(1.45rem,3vw,2.15rem)] font-black uppercase leading-none tracking-[-.035em]">{event.title}</h3><div className="mt-5 grid grid-cols-3 border-t border-white/10 pt-4"><Meta icon={<Trophy size={13} />} label="Prize" value={event.prizePool} /><Meta icon={<Users size={13} />} label="Slots" value={event.slots} /><Meta icon={<CalendarDays size={13} />} label="Date" value={event.date} /></div></div></motion.article> }
function Stat({ value, label }: { value: string; label: string }) { return <div><strong className="block font-heading text-2xl font-black">{value}</strong><span className="text-[9px] uppercase tracking-[.18em] text-white/35">{label}</span></div> }
function Meta({ icon, label, value }: { icon: ReactNode; label: string; value: string }) { return <div className="min-w-0 border-r border-white/[.08] px-3 first:pl-0 last:border-0"><div className="mb-1 flex items-center gap-1 text-[#9DFF3F]">{icon}<span className="text-[8px] uppercase text-white/35">{label}</span></div><p className="truncate text-[10px] font-black md:text-xs">{value}</p></div> }
