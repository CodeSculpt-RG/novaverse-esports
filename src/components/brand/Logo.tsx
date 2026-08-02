import React from "react";
import Link from "next/link";


export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="group flex w-max items-center gap-3 transition-opacity hover:opacity-90"
    >
      <div 
        className="h-8 w-8 bg-[#9DFF3F] drop-shadow-[0_0_14px_rgba(157,255,63,.18)] transition-transform duration-300 group-hover:scale-105 md:h-9 md:w-9"
        style={{
          maskImage: 'url(/novaverse-logo.png)',
          maskSize: 'contain',
          maskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskImage: 'url(/novaverse-logo.png)',
          WebkitMaskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
        }}
        aria-label="NovaVerse"
        role="img"
      />
      <div className="flex flex-col items-start justify-center">
        <div className="flex items-center whitespace-nowrap font-sans text-[19px] font-black uppercase leading-none tracking-[-.035em] sm:text-[21px] md:text-[22px]">
          <span className="text-white">NOVA</span>
          <span className="text-[#9DFF3F]">VERSE</span>
        </div>
        <span className="mt-1 whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.32em] text-white/45 sm:text-[9px]">
          ESPORTS
        </span>
      </div>
    </Link>
  );
}
