import { Gamepad2 } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export function DiscordCTA() {
  return (
    <section className="section-padding">
      <div className="container-base">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="mb-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#9DFF3F] md:text-xs">Community</p>
          <h2 className="font-heading text-[clamp(2rem,8vw,3rem)] font-black uppercase leading-tight text-white md:text-[clamp(3rem,6vw,4.5rem)]">
            Join the NovaVerse Community
          </h2>
          <p className="mx-auto mt-6 max-w-[600px] text-[15px] leading-relaxed text-white/70 md:text-lg">
            Connect with players, teams, creators, and tournament organizers inside our official Discord server.
          </p>
          <a
            href={SOCIAL_LINKS.DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-[#9DFF3F] px-8 text-[13px] font-black uppercase tracking-[0.1em] text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(157,255,63,0.3)] md:h-[52px]"
          >
            <Gamepad2 className="mr-2" size={19} />
            Join Discord
          </a>
        </div>
      </div>
    </section>
  );
}
