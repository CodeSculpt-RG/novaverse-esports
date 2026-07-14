import React from "react";
import Link from "next/link";


export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link 
      href="/" 
      onClick={onClick}
      className="flex items-center gap-3 transition-opacity hover:opacity-80 w-max"
    >
      <div 
        className="w-8 h-8 md:w-10 md:h-10 bg-[#9DFF3F]"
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
        <div className="font-sans text-xl sm:text-2xl md:text-3xl font-black uppercase leading-none tracking-tight whitespace-nowrap flex items-center">
          <span className="text-white">NOVA</span>
          <span className="text-[#9DFF3F]">VERSE</span>
        </div>
        <span className="text-[9px] sm:text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-[0.3em] mt-0.5 whitespace-nowrap">
          ESPORTS
        </span>
      </div>
    </Link>
  );
}
