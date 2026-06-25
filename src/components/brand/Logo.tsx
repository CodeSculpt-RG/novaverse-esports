import React from "react";
import Link from "next/link";

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="flex flex-col justify-center items-start group w-max max-w-[240px]"
    >
      <div className="flex items-center gap-1.5 font-heading font-black text-[20px] md:text-[22px] lg:text-[28px] tracking-[0.16em] leading-none">
        <span className="text-[#810100]">NOVA</span>
        <span className="text-[#FFFFFF]">VERSE</span>
      </div>
      <span className="text-[#FDEBDE] text-[7px] lg:text-[9px] font-bold uppercase tracking-[0.25em] lg:tracking-[0.3em] mt-1.5 ml-0.5 opacity-80 leading-none">
        ESPORTS
      </span>
    </Link>
  );
}
