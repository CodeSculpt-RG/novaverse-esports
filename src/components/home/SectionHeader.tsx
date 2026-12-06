import type { ReactNode } from "react";

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <div className="mx-auto mb-12 max-w-[760px] text-center md:mb-14">
      {eyebrow && (
        <p className="mb-4 text-[10px] font-black uppercase tracking-[0.28em] text-[#9DFF3F] md:text-xs">
          {eyebrow}
        </p>
      )}
      <h2 className="font-heading text-[clamp(2rem,8vw,3rem)] font-black uppercase leading-tight text-white md:text-[clamp(3rem,6vw,4.5rem)]">
        {title}
      </h2>
      {description && <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-relaxed text-white/70 md:text-lg">{description}</p>}
    </div>
  );
}
