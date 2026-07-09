// Background image URLs per service index (0-based)
const SERVICE_BG_IMAGES = [
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", // 01 CURATE IP'S – Esports stage
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800", // 02 BRAND ACTIVATION – Gaming setup
  "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800", // 03 WHITE LABEL PRODUCTION – Broadcast room
  "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800", // 04 MEDIA CONTENT – Audio/video studio
  "https://images.unsplash.com/photo-1560253023-3ec5d502959f?q=80&w=800",   // 05 MEDIA RIGHTS – Digital screens
];

export function ServicePreviewCard({
  index,
  title,
  description,
}: {
  index: number;
  title: string;
  description: string;
}) {
  const bgImage = SERVICE_BG_IMAGES[(index - 1) % SERVICE_BG_IMAGES.length];

  return (
    <article className="group relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-[rgba(157,255,63,0.20)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(157,255,63,0.45)] hover:shadow-[0_20px_55px_rgba(157,255,63,0.12)]">
      {/* Background image layer */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center opacity-[0.12] transition-opacity duration-500 group-hover:opacity-[0.18]"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Dark base overlay */}
      <div className="absolute inset-0 z-0 bg-[#101714]/80" />

      {/* Foreground content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-7">
        <div className="flex flex-col">
          <p className="mb-5 font-heading text-3xl font-black text-[#9DFF3F]/70 transition-colors group-hover:text-[#9DFF3F]">
            {String(index).padStart(2, "0")}
          </p>
          <h3 className="mb-3 font-heading text-xl md:text-2xl font-black uppercase leading-tight break-normal text-white">{title}</h3>
          <p className="text-sm md:text-base leading-7 text-white/70">{description}</p>
        </div>
      </div>
    </article>
  );
}

