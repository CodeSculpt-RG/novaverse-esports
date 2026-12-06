"use client";

import React, { useState, useEffect } from "react";


export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    if (!isVisible) return;
    // Prevent scrolling while loading
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "unset";
    };
  }, [isVisible]);

  return (
    <div 
      aria-hidden="true"
      className={`site-loading-screen fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050806] transition-opacity duration-1000 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="animate-pulse flex flex-col items-center justify-center">
        <div 
          className="w-16 h-16 mx-auto mb-4 bg-[#9DFF3F]"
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
        <div className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-tight flex items-center justify-center whitespace-nowrap">
          <span className="text-white">NOVA</span>
          <span className="text-[#9DFF3F]">VERSE</span>
        </div>
        <div className="text-center mt-2">
          <span className="text-xs text-gray-400 font-bold uppercase tracking-[0.4em] whitespace-nowrap">
            ESPORTS
          </span>
        </div>
      </div>
    </div>
  );
}
