import React from "react";
import Link from "next/link";
import { NovaVerseIcon } from "./NovaVerseIcon";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="flex items-center gap-3 transition-opacity hover:opacity-80 w-max"
    >
      <NovaVerseIcon className="w-8 h-8 md:w-10 md:h-10 text-[#9DFF3F]" />
      <div className="flex flex-col items-start justify-center">
        <div className="font-sans text-xl sm:text-2xl md:text-3xl font-black uppercase leading-none tracking-tight whitespace-nowrap flex items-center">
          <span className="text-[#9DFF3F]">NOVA</span>
          <span className="text-white">VERSE</span>
        </div>
        <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-[0.3em] mt-0.5 whitespace-nowrap">
          ESPORTS
        </span>
      </div>
    </Link>
  );
}
