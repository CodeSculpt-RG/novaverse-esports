import React from "react";

interface SectionHeadingProps {
  tagline?: string;
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
}

export function SectionHeading({ tagline, title, subtitle, alignment = "center" }: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${alignment === "center" ? "text-center" : "text-left"}`}>
      {tagline && (
        <span className="inline-block text-brand-primary font-bold uppercase tracking-[0.2em] text-xs mb-3">
          {tagline}
        </span>
      )}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black uppercase tracking-tight text-white mb-6 leading-none">
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/70 max-w-2xl mx-auto text-lg md:text-xl font-light">
          {subtitle}
        </p>
      )}
      <div className={`h-[2px] w-24 bg-gradient-to-r from-brand-primary to-transparent mt-8 ${alignment === "center" ? "mx-auto" : ""}`}></div>
    </div>
  );
}
