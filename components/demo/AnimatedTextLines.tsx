"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AnimatedTextLinesProps {
  lines: string[];
  playAnimation: boolean;
  staggerDelay?: number;
  className?: string;
}

export const AnimatedTextLines = ({ lines, playAnimation, staggerDelay = 0.5, className = "" }: AnimatedTextLinesProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!playAnimation) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".animated-line",
        { opacity: 0, y: 10 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: staggerDelay,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [playAnimation, staggerDelay]);

  return (
    <div ref={containerRef} className={`flex flex-col gap-2 ${className}`}>
      {lines.map((line, idx) => {
        const hasCheck = line.includes("✓");
        const cleanLine = line.replace("✓", "").trim();
        return (
          <div key={idx} className="animated-line opacity-0 flex items-center text-[13px] text-slate-300">
            <span className="mr-2 text-[#3b82f6] opacity-70">▹</span>
            {cleanLine}
            {hasCheck && <span className="text-[#10b981] ml-2 font-bold font-mono">✓</span>}
          </div>
        );
      })}
    </div>
  );
};
