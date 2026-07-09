import React from "react";
import Link from "next/link";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="flex items-center gap-3 font-sans group w-max"
    >
      <img src="/image_d24cdf.png" className="w-8 h-8 object-contain" alt="NovaVerse Esports" />
      <span className="font-bold text-xl tracking-tight text-white whitespace-nowrap">
        NovaVerse Esports
      </span>
    </Link>
  );
}
