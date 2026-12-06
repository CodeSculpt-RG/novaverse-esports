"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable on fine pointer devices (non-touch)
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const showCursor = () => setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousemove", showCursor, { once: true });
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousemove", showCursor);
    };
  }, [cursorX, cursorY]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block overflow-hidden">
      {/* Hollow Ring */}
      <motion.div
        className="absolute h-8 w-8 -ml-4 -mt-4 rounded-full border border-brand-primary opacity-60"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />
      {/* Solid Dot */}
      <motion.div
        className="absolute h-2 w-2 -ml-1 -mt-1 rounded-full bg-brand-primary"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
    </div>
  );
}
