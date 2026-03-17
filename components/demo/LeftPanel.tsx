"use client";

import React, { useEffect, useRef } from 'react';
import { ArtifactChip } from './ArtifactChip';
import { ARTIFACTS } from '@/lib/phases';
import gsap from 'gsap';

interface LeftPanelProps {
  phase: number;
}

export const LeftPanel = ({ phase }: LeftPanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phase 1: Group 1 flies toward center and disappears
      if (phase === 1) {
        gsap.to(".chip-group-1", {
          x: 200, 
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.in"
        });
      } else if (phase === 0) {
        gsap.set(".chip-group-1", { x: 0, y: 0, opacity: 1 });
      }
      
      // Phase 2: Group 2 flies toward center and disappears
      if (phase === 2) {
        gsap.to(".chip-group-2", {
          x: 200, 
          y: -50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.in"
        });
      } else if (phase === 0) {
        gsap.set(".chip-group-2", { x: 0, y: 0, opacity: 1 });
      }
      
      // Phase 7 Dimming
      if (phase === 7) {
        gsap.to(containerRef.current, { opacity: 0.4, duration: 1.0 });
      } else {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.5 });
      }
      
    }, containerRef);
    return () => ctx.revert();
  }, [phase]);

  const group1 = ARTIFACTS.filter(a => a.type === "Regulatory");
  const group2 = ARTIFACTS.filter(a => a.type === "Enterprise");

  return (
    <div ref={containerRef} className="w-full h-full p-6 border-r border-[#27272a] flex flex-col gap-6 bg-[#09090b] overflow-y-auto overflow-x-hidden relative">
      <div className="flex flex-col gap-1 shrink-0">
        <h2 className="text-[#3b82f6] text-[11px] font-bold uppercase tracking-widest">Main Street Bank</h2>
        <div className="text-white font-medium text-lg leading-tight mt-1">
          Governance Artifacts
          <div className="text-[#94a3b8] font-normal text-xs mt-1">Focus: GenAI Trade Surveillance Copilot</div>
        </div>
      </div>
      
      <div className="flex flex-col gap-3 mt-2 shrink-0">
        <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Regulatory Frameworks</div>
        <div className="flex flex-wrap gap-2 relative">
          {group1.map(a => (
            <div key={a.id} className="chip-group-1">
              <ArtifactChip id={a.id} label={a.label} iconName="FileText" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex flex-col gap-3 mt-4 shrink-0">
        <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Enterprise Governance</div>
        <div className="flex flex-wrap gap-2 relative">
          {group2.map(a => (
            <div key={a.id} className="chip-group-2">
              <ArtifactChip id={a.id} label={a.label} iconName="FileKey" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
