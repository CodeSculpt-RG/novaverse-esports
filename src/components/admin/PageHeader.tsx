import Link from "next/link";

export function PageHeader({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-[10px] font-black uppercase tracking-[0.28em] text-[#9DFF3F]">Admin</p>
        <h1 className="font-heading text-3xl font-black uppercase tracking-tight text-white md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-[680px] text-sm leading-relaxed text-white/62 md:text-base">{description}</p>}
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="inline-flex h-11 items-center justify-center rounded-full bg-[#9DFF3F] px-6 text-[12px] font-black uppercase tracking-[0.12em] text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(157,255,63,0.22)]"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
