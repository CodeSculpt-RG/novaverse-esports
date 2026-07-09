import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getEvents } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Events | NovaVerse Esports Tournaments",
  description: "Explore NovaVerse Esports tournaments, competitive events, prize pools, and match experiences.",
};

export default async function EventsPage() {
  const events = await getEvents({ publishedOnly: true });
  const upcoming = events.filter((event) => event.status === "upcoming" || event.status === "live");
  const past = events.filter((event) => event.status === "completed" || event.status === "cancelled");

  return (
    <main className="flex-grow bg-[#050806] text-white selection:bg-[#9DFF3F] selection:text-black">
      <Navbar />
      <section className="relative border-b border-[rgba(157,255,63,0.10)] bg-black/40 pt-[160px] pb-[80px]">
        <div className="container-base mx-auto max-w-[900px] text-center">
          <h1 className="mb-6 font-heading text-4xl font-black uppercase tracking-wider text-white md:text-6xl">Events</h1>
          <p className="text-lg font-light leading-relaxed text-white/72 md:text-xl">Discover upcoming tournaments and explore our past competitive experiences.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base">
          <div className="mx-auto mb-16 max-w-[720px] text-center">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F] md:text-xs">Upcoming Events</p>
            <h2 className="font-heading text-3xl font-black uppercase text-white md:text-5xl">{upcoming.length ? "Registrations Open" : "Coming Soon"}</h2>
          </div>

          {upcoming.length === 0 && (
            <div className="mx-auto mb-20 max-w-[1000px] rounded-lg border border-[rgba(157,255,63,0.20)] bg-[rgba(157,255,63,0.06)] px-6 py-16 text-center">
              <h3 className="mb-4 font-heading text-2xl font-black uppercase tracking-widest text-white md:text-4xl">Registrations Closed</h3>
              <p className="mx-auto max-w-[520px] text-sm leading-relaxed text-white/72">Major tournaments, leagues, and competitive experiences are currently being prepared.</p>
            </div>
          )}

          <EventGrid events={upcoming} />

          <h3 className="mx-auto mb-8 max-w-[1000px] border-b border-white/10 pb-5 font-heading text-2xl font-black uppercase text-white md:text-4xl">Past Events</h3>
          <EventGrid events={past} />
        </div>
      </section>
      <Footer />
    </main>
  );
}

// Game-to-background-image mapping for event cards
const GAME_BG: Record<string, string> = {
  "BGMI":       "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800",
  "Free Fire":  "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800",
  "Valorant":   "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=800",
  "CS2":        "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800",
  "default":    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800",
};

function EventGrid({ events }: { events: Array<Awaited<ReturnType<typeof getEvents>>[number]> }) {
  return (
    <div className="mx-auto mb-16 grid max-w-[1000px] grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => {
        const bgImage = GAME_BG[event.game ?? ""] ?? GAME_BG["default"];
        return (
          <article
            key={event.id}
            className={`group relative flex min-h-[300px] flex-col overflow-hidden rounded-lg border border-[rgba(157,255,63,0.18)] ${event.status === "cancelled" ? "opacity-60 grayscale" : ""}`}
          >
            {/* Background image */}
            <div
              className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.15] transition-opacity duration-500 group-hover:opacity-[0.22]"
              style={{ backgroundImage: `url(${bgImage})` }}
            />
            {/* Dark overlay */}
            <div className="absolute inset-0 z-0 bg-[rgba(5,8,6,0.82)]" />

            {/* Foreground content */}
            <div className="relative z-10 flex h-full flex-col p-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <span className="rounded-full border border-[rgba(157,255,63,0.28)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#9DFF3F]">{event.game}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.14em] text-white/55">{event.status}</span>
              </div>
              <h4 className="mb-7 font-heading text-xl font-black uppercase text-white md:text-2xl">{event.title}</h4>
              <div className="mt-auto space-y-3 text-sm">
                <Row label="Prize Pool" value={event.prizePool ?? "TBA"} />
                <Row label="Slots" value={event.totalSlots ?? "TBA"} />
                <Row label="Date" value={event.eventDate ? event.eventDate.toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : "TBA"} />
                <Row label="Type" value={event.eventType ?? "Online"} />
              </div>
              {event.note && <p className="mt-5 rounded-md border border-[rgba(157,255,63,0.16)] bg-[rgba(157,255,63,0.06)] p-3 text-xs italic text-white/62">{event.note}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-white/5 pb-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-white/45">{label}</span>
      <span className="text-right font-bold text-white/85">{value}</span>
    </div>
  );
}

