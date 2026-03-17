"use client";

import React, { useEffect, useRef } from 'react';
import { TechChip } from './TechChip';
import { TECHNOLOGIES } from '@/lib/phases';
import gsap from 'gsap';
import { AnimatedTextLines } from './AnimatedTextLines';

interface BottomPanelProps {
  phase: number;
}

export const BottomPanel = ({ phase }: BottomPanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textPhase4 = [
    "Discovering assets across environment...",
    "Scanning pipelines...",
    "Identifying critical datasets ✓"
  ];
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (phase === 4) {
        // Highlight chips sequentially
        gsap.to(".tech-chip", {
          borderColor: "#3b82f6",
          boxShadow: "0 0 12px rgba(59,130,246,0.5)",
          duration: 0.4,
          stagger: 0.15,
          yoyo: true,
          repeat: 1
        });
        
        // Lines animating up
        gsap.fromTo(".tech-uplink",
          { strokeDasharray: "150", strokeDashoffset: "150" },
          { strokeDashoffset: "0", duration: 0.8, stagger: 0.15, ease: "power1.inOut" }
        );
      } else if (phase < 4) {
        gsap.set(".tech-uplink", { strokeDashoffset: "150" });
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

  const categories = Array.from(new Set(TECHNOLOGIES.map(t => t.category)));

  return (
    <div ref={containerRef} className="w-full h-full p-6 border-t border-[#27272a] flex flex-col bg-[#09090b] relative overflow-visible">
      <div className="flex justify-between items-end mb-2 shrink-0">
        <h2 className="text-[#3b82f6] text-[13px] font-bold uppercase tracking-widest shrink-0">
          Bank Technology Environment <span className="text-slate-500 font-normal normal-case ml-2 tracking-normal">— Main Street Bank</span>
        </h2>
        
        {/* Texts for Phase 4 */}
        <div className="absolute right-[240px] top-4 w-[300px] text-right flex flex-col items-end z-10">
          <AnimatedTextLines 
            lines={textPhase4} 
            playAnimation={phase >= 4 && phase < 7} 
            staggerDelay={0.8}
            className="items-end text-right"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar flex-1 relative mt-2 shrink-0 pt-8">
        {categories.map((cat, idx) => (
          <React.Fragment key={cat}>
            <div className="flex flex-col gap-2 shrink-0 relative mt-2">
              <div className="text-slate-400 text-[10px] uppercase font-semibold mb-0 pl-1">{cat}</div>
              <div className="flex gap-2">
                {TECHNOLOGIES.filter(t => t.category === cat).map(t => (
                  <div key={t.id} className="relative tech-container">
                    {/* SVG Uplink Line - drawn up 100px. Center panel is directly above. */}
                    <svg className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-2 h-[120px] pointer-events-none overflow-visible z-0" style={{ opacity: phase >= 4 ? 1 : 0 }}>
                      <path 
                        className="tech-uplink"
                        d="M 4 120 L 4 0" 
                        stroke="#3b82f6" 
                        strokeWidth="2" 
                        fill="none" 
                      />
                      {/* Pulse on phase 6 */}
                      {phase === 6 && (
                        <path 
                          className="graph-pulse"
                          d="M 4 120 L 4 0" 
                          stroke="#10b981" 
                          strokeWidth="2" 
                          fill="none" 
                          strokeDasharray="4 10" 
                          style={{ animation: 'dashMove 1s linear infinite' }}
                        />
                      )}
                    </svg>
                    <TechChip id={t.id} label={t.name} iconName={t.iconName} className="tech-chip relative z-10" />
                  </div>
                ))}
              </div>
            </div>
            {idx < categories.length - 1 && (
              <div className="w-px h-12 bg-[#27272a] shrink-0 mt-8" />
            )}
          </React.Fragment>
        ))}
      </div>
      <style jsx>{`
        @keyframes dashMove {
          to { stroke-dashoffset: -20; }
        }
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #09090b; 
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #27272a; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #2A4A7F; 
        }
      `}</style>
    </div>
  );
};
