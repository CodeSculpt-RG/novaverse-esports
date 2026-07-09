import React from "react";
import { Button } from "./ui/Button";
import { SOCIAL_LINKS } from "@/lib/constants";

export function StatCard({ value, label }: { value: string, label: string }) {
  return (
    <div className="glass-card p-8 text-center group hover:border-brand-primary/50 transition-all duration-500 hover:box-glow relative overflow-hidden transform hover:-translate-y-2">
      <div className="absolute inset-0 bg-radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black text-white mb-3 text-glow relative z-10">{value}</h3>
      <p className="text-brand-cream/80 font-bold uppercase tracking-[0.2em] text-xs relative z-10">{label}</p>
    </div>
  );
}

export function EventCard({ event }: { event: { title: string; game: string; status: string; prizePool: string; slots: string; date: string; type: string; note?: string; } }) {
  const isCancelled = event.status === "Cancelled";
  return (
    <div className={`glass-panel rounded-[28px] group hover:border-brand-primary/40 transition-all duration-500 hover:shadow-[0_25px_80px_rgba(0,0,0,0.35)] relative overflow-hidden flex flex-col h-full ${isCancelled ? 'opacity-70 grayscale hover:grayscale-0' : ''}`}>
      {/* Background: Esports arena stage */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.12] transition-opacity duration-500 group-hover:opacity-[0.18]"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800)" }}
      />
      <div className="absolute inset-0 z-0 bg-black/70" />
      {/* Foreground */}
      <div className="relative z-10 flex flex-col h-full p-8">
        <div className="flex justify-between items-start mb-6">
          <span className="text-brand-cream text-[10px] font-bold uppercase tracking-[0.2em] border border-brand-cream/20 px-3 py-1.5 rounded-full">{event.game}</span>
          <span className={`text-white text-[10px] font-bold uppercase tracking-[0.2em] py-1 px-3 rounded-full flex items-center gap-2 bg-black/30 border border-white/5`}>
            <span className={`w-2 h-2 rounded-full ${isCancelled ? 'bg-white/35' : 'bg-[#9DFF3F]'}`}></span>
            {event.status}
          </span>
        </div>
        <h3 className="text-2xl font-heading font-black text-white mb-4 leading-tight">{event.title}</h3>
        <div className="grid grid-cols-2 gap-4 mb-6 flex-grow">
          <div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Prize Pool</p>
            <p className="text-brand-primary font-bold text-sm">{event.prizePool}</p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Date</p>
            <p className="text-white/90 font-medium text-sm">{event.date}</p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Slots</p>
            <p className="text-white/90 font-medium text-sm">{event.slots}</p>
          </div>
          <div>
            <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-1">Type</p>
            <p className="text-white/90 font-medium text-sm">{event.type}</p>
          </div>
        </div>
        {event.note && (
          <div className="mt-4 p-3 bg-white/5 border border-white/10 rounded-lg">
            <p className="text-white/60 text-xs italic">{event.note}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ServiceCard({ service }: { service: { title: string; description: string; included: string[]; ctaText: string; } }) {
  return (
    <div className="glass-card group hover:-translate-y-2 transition-all duration-500 flex flex-col h-full hover:border-brand-primary/50 hover:shadow-[0_25px_80px_rgba(193,18,31,0.15)] relative overflow-hidden">
      {/* Background: Broadcast/production room */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.10] transition-opacity duration-500 group-hover:opacity-[0.16]"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800)" }}
      />
      <div className="absolute inset-0 z-0 bg-black/70" />
      {/* Foreground */}
      <div className="relative z-10 flex flex-col h-full p-8 md:p-10">
        <h3 className="text-2xl font-heading font-black text-white uppercase tracking-wider mb-4">{service.title}</h3>
        <p className="text-white/70 text-sm leading-relaxed mb-8 flex-grow">{service.description}</p>
        <div className="mb-8">
          <h4 className="text-brand-cream text-xs font-bold uppercase tracking-[0.2em] mb-4">Included</h4>
          <ul className="space-y-2">
            {service.included.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                <span className="text-brand-primary mt-1">▹</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-auto">
          <Button variant="ghost" className="px-0 hover:translate-x-2 transition-transform uppercase text-sm tracking-widest text-brand-primary" href={SOCIAL_LINKS.LINKEDIN}>
            {service.ctaText} {'->'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ValueCard({ value }: { value: { title: string; desc: string; } }) {
  return (
    <div className="glass-panel p-8 rounded-2xl group hover:border-brand-primary/30 transition-all duration-300 relative overflow-hidden">
      <div className="w-1 h-12 bg-brand-primary absolute left-0 top-8 rounded-r-full group-hover:h-20 transition-all duration-500 box-glow"></div>
      <h3 className="text-xl font-heading font-black text-white uppercase tracking-wider mb-4 ml-4">{value.title}</h3>
      <p className="text-white/60 text-sm leading-relaxed ml-4">{value.desc}</p>
    </div>
  );
}

export function TeamMemberCard({ member }: { member: { name: string; role: string; desc: string; tags: string[]; } }) {
  return (
    <div className="glass-card overflow-hidden group hover:border-brand-primary/40 transition-all duration-500 transform hover:-translate-y-2 relative">
      {/* Background: Cinematic studio bokeh lighting */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.10] transition-opacity duration-500 group-hover:opacity-[0.16]"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?q=80&w=800)" }}
      />
      <div className="absolute inset-0 z-0 bg-black/70" />
      {/* Decorative initials */}
      <div className="relative z-10 h-48 flex items-center justify-center overflow-hidden">
        <div className="w-32 h-32 rounded-full border-2 border-brand-primary/30 absolute opacity-20 group-hover:scale-150 transition-transform duration-700" />
        <span className="text-white/10 font-heading font-black text-8xl uppercase pointer-events-none select-none">{member.name.split(' ')[0]}</span>
      </div>
      {/* Content panel */}
      <div className="relative z-10 p-8 border-t border-white/5">
        <div className="mb-4">
          <h3 className="text-2xl font-heading font-black text-white mb-1 group-hover:text-brand-primary transition-colors">{member.name}</h3>
          <p className="text-brand-cream/80 text-[10px] font-bold uppercase tracking-wider">{member.role}</p>
        </div>
        <p className="text-white/60 text-sm leading-relaxed mb-6">{member.desc}</p>
        <div className="flex flex-wrap gap-2">
          {member.tags.map((tag: string, i: number) => (
            <span key={i} className="text-[9px] text-white/50 border border-white/10 px-2 py-1 rounded-full uppercase tracking-wider bg-white/5">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogCard({ category, title, coverImageUrl }: { category: string, title: string, coverImageUrl?: string }) {
  return (
    <div className="glass-panel group aspect-[4/3] rounded-2xl flex flex-col justify-end hover:-translate-y-2 transition-all duration-500 hover:border-brand-primary/50 relative overflow-hidden">
      {/* Article cover image */}
      {coverImageUrl && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${coverImageUrl})` }}
        />
      )}
      {/* Heavy bottom-up gradient for legibility */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-brand-navy via-brand-navy/80 to-transparent" />
      {/* Foreground content pinned to bottom */}
      <div className="relative z-10 p-8">
        <span className="text-brand-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-3 block">{category}</span>
        <h4 className="text-white font-heading font-black text-xl uppercase tracking-wider leading-tight">{title}</h4>
      </div>
    </div>
  );
}

export function SocialContactCard({ name, desc, url, cta }: { name: string, desc: string, url: string, cta: string }) {
  return (
    <div className="glass-card p-8 md:p-10 flex flex-col h-full group hover:border-brand-primary/50 hover:shadow-[0_25px_80px_rgba(193,18,31,0.2)] transition-all duration-500">
      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-500 box-glow">
        <span className="text-white font-black text-2xl">{name[0]}</span>
      </div>
      <h3 className="text-2xl font-heading font-black text-white mb-4 uppercase tracking-wider">{name}</h3>
      <p className="text-white/60 text-sm leading-relaxed mb-8 flex-grow">{desc}</p>
      <Button variant="secondary" className="w-full" href={url}>{cta}</Button>
    </div>
  );
}
