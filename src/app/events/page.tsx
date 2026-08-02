"use client";

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { EventsExperience } from "@/components/events/EventsExperience";

// Note: metadata export is not allowed in a "use client" component.
// But we'll leave the title/description off or export it in a separate layout if needed.
// However, standard Next.js requires removing `metadata` from "use client" files.

// Removed metadata export to allow "use client" directive

export const EVENTS_DATA = [
  {
    id: "legends-arena",
    title: "NovaVerse Legends Arena",
    game: "BGMI",
    prizePool: "10,000 INR",
    slots: "250",
    date: "February 2025",
    type: "Online",
    status: "Completed",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/legends-arena.webp",
    note: ""
  },
  {
    id: "cricket-elite-cup",
    title: "Cricket Elite Ultimate Cup",
    game: "WCC3",
    prizePool: "5,000 INR",
    slots: "20",
    date: "May 2025",
    type: "Online",
    status: "Completed",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/cricket-elite-cup.jpg",
    note: ""
  },
  {
    id: "weekly-wars",
    title: "NovaVerse Weekly Wars",
    game: "BGMI",
    prizePool: "5,000 INR",
    slots: "120",
    date: "October 2025",
    type: "Online",
    status: "Completed",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/weekly-wars.webp",
    note: ""
  },
  {
    id: "wow-championship",
    title: "BGMI WOW Championship",
    game: "BGMI",
    prizePool: "2,000 INR",
    slots: "60",
    date: "November 2025",
    type: "Online",
    status: "Completed",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/wow-championship.webp",
    note: ""
  },
  {
    id: "stumble-solo-legends",
    title: "Stumble Solo Legends",
    game: "STUMBLE GUYS",
    prizePool: "1,200 INR",
    slots: "20",
    date: "April 2026",
    type: "Online",
    status: "Completed",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/stumble-solo-legends.webp",
    note: ""
  },
  {
    id: "conquest-season-1",
    title: "NovaVerse Conquest Season-1",
    game: "BGMI",
    prizePool: "20,000 INR",
    slots: "450",
    date: "April 2026",
    type: "Online",
    status: "Cancelled",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/conquest-season-1.webp",
    note: "Event cancelled due to low active registered teams."
  },
  {
    id: "rise-of-dragons",
    title: "The Rise Of Dragons",
    game: "BGMI & FREE FIRE",
    prizePool: "50,000 INR",
    slots: "2500",
    date: "March 2026",
    type: "Online",
    status: "Cancelled",
    banner: "https://novaverse-esports--novaverseesport.replit.app/events/rise-of-dragons.jpg",
    note: "Production Partner: NovaVerse Esports | Organised by KXN Esports."
  }
];

export default function EventsPage() {
  return <EventsExperience />;
}

function LegacyEventsPage() {
  const upcoming = EVENTS_DATA.filter((event) => event.status !== "Completed" && event.status !== "Cancelled");
  const past = EVENTS_DATA.filter((event) => event.status === "Completed" || event.status === "Cancelled");

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-brand-primary selection:text-black">
      <Navbar />
      <section className="relative border-b border-white/5 bg-black/40 pt-[160px] pb-[80px]">
        <div className="container-base mx-auto max-w-[900px] text-center">
          <h1 className="mb-6 font-heading text-4xl font-black uppercase tracking-wider text-white md:text-6xl">Events</h1>
          <p className="text-lg font-light leading-relaxed text-white/72 md:text-xl">Discover upcoming tournaments and explore our past competitive experiences.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base max-w-7xl mx-auto">
          <div className="mx-auto mb-16 max-w-[720px] text-center">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary md:text-xs">Upcoming Events</p>
            <h2 className="font-heading text-3xl font-black uppercase text-white md:text-5xl">{upcoming.length ? "Registrations Open" : "Coming Soon"}</h2>
          </div>

          {upcoming.length === 0 && (
            <div className="mx-auto mb-20 max-w-[1000px] rounded-lg border border-brand-primary/20 bg-brand-primary/5 px-6 py-16 text-center">
              <h3 className="mb-4 font-heading text-2xl font-black uppercase tracking-widest text-white md:text-4xl">Registrations Closed</h3>
              <p className="mx-auto max-w-[520px] text-sm leading-relaxed text-white/72">Major tournaments, leagues, and competitive experiences are currently being prepared.</p>
            </div>
          )}

          {upcoming.length > 0 && <EventGrid events={upcoming} />}

          {past.length > 0 && (
            <>
              <div className="mx-auto mb-8 max-w-[1000px] border-b border-white/10 pb-5 text-center">
                <h3 className="font-heading text-2xl font-black uppercase text-white md:text-4xl">Past Events</h3>
              </div>
              <EventGrid events={past} />
            </>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function EventGrid({ events }: { events: typeof EVENTS_DATA }) {
  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeUp: any = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="mx-auto mb-16 grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {events.map((event) => {
        const isCompleted = event.status === "Completed";
        const badgeClasses = isCompleted 
          ? "bg-brand-primary/20 text-brand-primary border-brand-primary" 
          : "bg-red-500/20 text-red-500 border-red-500";

        return (
          <motion.article
            variants={fadeUp}
            key={event.id}
            className={`flex flex-col bg-[#0B0F0D] rounded-xl border border-white/10 overflow-hidden relative transition-all hover:border-brand-primary/30 ${event.status === "Cancelled" ? "opacity-75 grayscale-[0.3]" : ""}`}
          >
            {/* Banner Image */}
            <div className="relative w-full h-48">
              <img 
                src={event.banner} 
                alt={event.title} 
                className="w-full h-48 object-cover rounded-t-xl"
              />
              {/* Status Badge */}
              <div className={`absolute top-3 right-3 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded border ${badgeClasses}`}>
                {event.status}
              </div>
            </div>

            {/* Card Body */}
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex flex-col gap-1 mb-5">
                <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">{event.game}</span>
                <h4 className="font-heading text-xl font-black uppercase text-white leading-tight">{event.title}</h4>
              </div>
              
              {/* Grid Stats */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-sm mt-auto">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Prize Pool</span>
                  <span className="font-bold text-white">{event.prizePool}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Slots</span>
                  <span className="font-bold text-white">{event.slots}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Date</span>
                  <span className="font-bold text-white">{event.date}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Type</span>
                  <span className="font-bold text-white">{event.type}</span>
                </div>
              </div>

              {/* Notes */}
              {event.note && (
                <div className="text-xs text-gray-400 italic mt-4 p-2 bg-white/5 rounded">
                  {event.note}
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
