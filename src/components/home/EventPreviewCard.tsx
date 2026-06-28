export function EventPreviewCard({
  event,
}: {
  event: { title: string; game: string; prizePool: string; date: string };
}) {
  return (
    <article className="flex min-h-[230px] flex-col rounded-lg border border-[rgba(157,255,63,0.18)] bg-[rgba(255,255,255,0.045)] p-6">
      <span className="mb-5 w-max rounded-full border border-[rgba(157,255,63,0.28)] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#9DFF3F]">
        {event.game}
      </span>
      <h3 className="font-heading text-xl font-black uppercase leading-tight text-white">{event.title}</h3>
      <div className="mt-auto space-y-3 border-t border-white/10 pt-5 text-xs">
        <div className="flex justify-between gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Prize Pool</span>
          <span className="font-black text-[#9DFF3F]">{event.prizePool}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">Date</span>
          <span className="text-white/80">{event.date}</span>
        </div>
      </div>
    </article>
  );
}
