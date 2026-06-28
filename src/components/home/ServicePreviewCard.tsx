export function ServicePreviewCard({
  index,
  title,
  description,
}: {
  index: number;
  title: string;
  description: string;
}) {
  return (
    <article className="group h-full min-h-[340px] rounded-2xl border border-[rgba(157,255,63,0.20)] bg-[#101714]/80 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(157,255,63,0.45)] hover:shadow-[0_20px_55px_rgba(157,255,63,0.12)]">
      <div className="flex flex-col">
        <p className="mb-5 font-heading text-3xl font-black text-[#9DFF3F]/70 transition-colors group-hover:text-[#9DFF3F]">
          {String(index).padStart(2, "0")}
        </p>
        <h3 className="mb-3 font-heading text-xl md:text-2xl font-black uppercase leading-tight break-normal text-white">{title}</h3>
        <p className="text-sm md:text-base leading-7 text-white/70">{description}</p>
      </div>
    </article>
  );
}
