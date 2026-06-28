"use client";

export function DeleteButton({ action, label = "Delete" }: { action: () => Promise<void>; label?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (window.confirm("Delete this item? This cannot be undone.")) {
          void action();
        }
      }}
      className="text-[11px] font-black uppercase tracking-[0.12em] text-white/45 transition-colors hover:text-[#9DFF3F]"
    >
      {label}
    </button>
  );
}
