"use client";

import React, { useState, useEffect } from "react";
import { NovaVerseIcon } from "./brand/NovaVerseIcon";

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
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
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050806] transition-opacity duration-1000 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="animate-pulse flex flex-col items-center justify-center">
        <NovaVerseIcon className="w-16 h-16 mx-auto mb-4 text-[#9DFF3F]" />
        <div className="font-heading text-3xl sm:text-4xl font-black uppercase tracking-tight flex items-center justify-center whitespace-nowrap">
          <span className="text-[#9DFF3F]">NOVA</span>
          <span className="text-white">VERSE</span>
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
