"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AnimatedTextLines } from './AnimatedTextLines';
import { ArtifactChip } from './ArtifactChip';
import { ARTIFACTS } from '@/lib/phases';
import { Eye, Bell, RefreshCw } from 'lucide-react';
import { CertificationBadge } from './CertificationBadge';

interface CenterPanelProps {
  phase: number;
}

export const CenterPanel = ({ phase }: CenterPanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionARef = useRef<HTMLDivElement>(null);
  const sectionBRef = useRef<HTMLDivElement>(null);
  const sectionCRef = useRef<HTMLDivElement>(null);

  const textPhase1 = [
    "Extracting Algorithmic Trading obligations...",
    "SEC 17a-4 & FINRA 3110 requirements mapped ✓",
    "Continuous LLM monitoring enabled ✓"
  ];

  const textPhase2 = [
    "Mapping model risk enterprise controls...",
    "MRM tiering and surveillance controls identified ✓",
    "Aligned to SEC regulatory obligations ✓"
  ];
  
  const textPhase3 = [
    "Initializing Specialized Certification Agents...",
    "7 Trade Surveillance AI Coworkers Active ✓"
  ];

  const textPhase6 = [
    "Executing Model Risk Validation...",
    "Agents verified against 214 trading constraints ✓",
    "MRM Certification checks passed. Generating badge... ✓",
  ];
  
  const getPhaseC_Text = () => {
    if (phase >= 6) return textPhase6;
    return textPhase3;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phase 1
      if (phase >= 1) {
        gsap.to(sectionARef.current, {
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59, 130, 246, 0.05)",
          borderStyle: "solid",
          duration: 0.5
        });
        
        if (phase === 1) {
          gsap.fromTo(".ingested-reg",
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, stagger: 0.1, delay: 0.8, duration: 0.4, ease: "back.out(1.5)" }
          );
          
          gsap.fromTo(".icon-a",
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, stagger: 0.2, delay: 1.5, duration: 0.4, ease: "back.out(2)" }
          );
        } else {
          gsap.set(".ingested-reg", { opacity: 1, scale: 1 });
          gsap.set(".icon-a", { opacity: 1, scale: 1 });
        }
      } else {
        gsap.to(sectionARef.current, {
          borderColor: "#27272a",
          backgroundColor: "transparent",
          borderStyle: "dashed",
          duration: 0.5
        });
      }

      // Phase 2
      if (phase >= 2) {
        gsap.to(sectionBRef.current, {
          borderColor: "#3b82f6",
          backgroundColor: "rgba(59, 130, 246, 0.05)",
          borderStyle: "solid",
          duration: 0.5
        });
        
        if (phase === 2) {
          gsap.fromTo(".path-a-to-b",
            { strokeDashoffset: 50 },
            { strokeDashoffset: 0, duration: 0.5, delay: 0.2 }
          );
          
          gsap.fromTo(".ingested-ent",
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, stagger: 0.1, delay: 0.8, duration: 0.4, ease: "back.out(1.5)" }
          );
        } else {
          gsap.set(".path-a-to-b", { strokeDashoffset: 0 });
          gsap.set(".ingested-ent", { opacity: 1, scale: 1 });
        }
      } else {
        gsap.set(".path-a-to-b", { strokeDashoffset: 50 });
        gsap.to(sectionBRef.current, {
          borderColor: "#27272a",
          backgroundColor: "transparent",
          borderStyle: "dashed",
          duration: 0.5
        });
      }

      // Phase 3
      if (phase >= 3) {
        if (phase === 3) {
          gsap.fromTo(sectionCRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
          );
        } else {
          gsap.set(sectionCRef.current, { opacity: 1, y: 0 });
        }
      } else {
        gsap.set(sectionCRef.current, { opacity: 0, y: 20 });
      }

      // Phase 7
      if (phase === 7) {
        gsap.to(".sections-container", { opacity: 0, scale: 0.95, duration: 0.5, ease: "power2.inOut" });
      } else {
        gsap.to(".sections-container", { opacity: 1, scale: 1, duration: 0.5 });
      }

    }, containerRef);
    return () => ctx.revert();
  }, [phase]);

  const group1 = ARTIFACTS.filter(a => a.type === "Regulatory");
  const group2 = ARTIFACTS.filter(a => a.type === "Enterprise");

  const showBadge = phase === 7;

  return (
    <div ref={containerRef} className="w-full h-full p-6 flex flex-col relative bg-[#09090b] overflow-hidden">
      
      {/* Title */}
      <div className="flex justify-center shrink-0 mb-6 z-10 transition-opacity duration-500" style={{ opacity: phase === 7 ? 0 : 1 }}>
        <h2 className="text-white text-[16px] font-medium tracking-wide">
          CoComply Certification Layer
        </h2>
      </div>

      <div className="flex-1 flex flex-col justify-between relative pb-4 sections-container z-10 w-full max-w-xl mx-auto">
        
        {/* Section A */}
        <div ref={sectionARef} className="flex flex-col p-4 md:p-5 rounded-xl border border-dashed border-[#27272a] bg-transparent min-h-[160px] relative transition-colors flex-1">
          <div className="text-[#3b82f6] font-medium text-[11px] md:text-[13px] mb-3 uppercase tracking-wider flex items-center justify-between">
            Regulatory Intelligence Layer
            <div className="flex gap-2">
              <Eye className="w-4 h-4 icon-a opacity-0" />
              <Bell className="w-4 h-4 icon-a opacity-0" />
              <RefreshCw className="w-4 h-4 icon-a opacity-0" />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-2 min-h-[32px]">
            {phase >= 1 && group1.map(a => (
              <ArtifactChip key={a.id} id={`ingested-${a.id}`} label={a.label} className="ingested-reg opacity-0 scale-90" />
            ))}
          </div>

          <AnimatedTextLines 
            lines={textPhase1} 
            playAnimation={phase >= 1} 
            staggerDelay={0.8}
            className="mt-auto"
          />
        </div>

        {/* Connecting SVG between A and B */}
        <div className="flex justify-center my-[-8px] z-0 h-[24px]">
          <svg width="2" height="40" className="overflow-visible">
            <path className="path-a-to-b" d="M 1 0 L 1 40" stroke="#3b82f6" strokeWidth="2" strokeDasharray="50" strokeDashoffset="50" />
          </svg>
        </div>

        {/* Section B */}
        <div ref={sectionBRef} className="flex flex-col p-4 md:p-5 rounded-xl border border-dashed border-[#27272a] bg-transparent min-h-[160px] relative transition-colors flex-1">
          <div className="text-[#3b82f6] font-medium text-[11px] md:text-[13px] mb-3 uppercase tracking-wider">
            Policy & Control Intelligence Layer
          </div>
          
          <div className="flex flex-wrap gap-2 mb-2 min-h-[32px]">
            {phase >= 2 && group2.map(a => (
              <ArtifactChip key={a.id} id={`ingested-${a.id}`} label={a.label} iconName="FileKey" className="ingested-ent opacity-0 scale-90" />
            ))}
          </div>

          <AnimatedTextLines 
            lines={textPhase2} 
            playAnimation={phase >= 2} 
            staggerDelay={0.8}
            className="mt-auto"
          />
        </div>

        <div className="flex justify-center h-[20px] shrink-0 my-0 z-0">
        </div>

        {/* Section C */}
        <div ref={sectionCRef} className="flex flex-col p-4 md:p-5 rounded-xl border border-[#3b82f6] bg-[rgba(59,130,246,0.05)] min-h-[120px] relative opacity-0 flex-1">
          <div className="text-[#3b82f6] font-medium text-[11px] md:text-[13px] mb-2 md:mb-3 uppercase tracking-wider">
            AI Governance Workforce
          </div>
          
          <AnimatedTextLines 
            key={`phase-c-${phase >= 6 ? '6' : '3'}`} // Force re-render for new lines
            lines={getPhaseC_Text()} 
            playAnimation={phase >= 3} 
            staggerDelay={phase >= 6 ? 0.3 : 0.8}
            className="mt-auto"
          />
        </div>
      </div>

      {/* Phase 7 Badge Override */}
      <div className={`absolute inset-0 flex items-center justify-center pointer-events-none z-50`}>
        <CertificationBadge show={showBadge} />
      </div>

    </div>
  );
};
