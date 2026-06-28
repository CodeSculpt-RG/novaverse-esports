import { STATS } from "@/lib/constants";

export function StatStrip() {
  return (
    <section className="border-y border-[rgba(157,255,63,0.14)] bg-[#050806]/95">
      <div className="container-base py-7">
        <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-heading text-2xl font-black uppercase text-[#9DFF3F] md:text-3xl">{stat.value}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/75 md:text-[11px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
