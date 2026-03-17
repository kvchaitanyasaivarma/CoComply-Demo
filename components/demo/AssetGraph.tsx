"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface AssetGraphProps {
  show: boolean;
  phase: number;
}

export const AssetGraph = ({ show, phase }: AssetGraphProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!show || !containerRef.current) return;
    
    const ctx = gsap.context(() => {
      // Wait a tick for SVG path length measuring or just set approx
      gsap.set(".graph-edge", { strokeDasharray: "200", strokeDashoffset: "200" });
      
      if (phase >= 5) {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.5 });
        
        if (phase === 5) {
          gsap.fromTo(containerRef.current,
            { scale: 0.8 },
            { scale: 1.0, duration: 0.8, ease: "power2.out" }
          );
          
          gsap.fromTo(".node-center", 
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" }
          );
          
          gsap.to(".graph-edge", { strokeDashoffset: "0", duration: 1, stagger: 0.3, delay: 0.4, ease: "power1.inOut" });
          
          gsap.fromTo(".node-child",
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.2, delay: 0.8, ease: "back.out(1.5)" }
          );
        } else {
          // If we enter directly at phase > 5
          gsap.set(".node-center, .node-child", { opacity: 1, scale: 1 });
          gsap.set(".graph-edge", { strokeDashoffset: "0" });
        }
      }
      
      if (phase >= 6) {
        gsap.to(".graph-edge", {
          stroke: "#10b981",
          duration: 1
        });
        
        gsap.to(".graph-pulse", {
          strokeDashoffset: -20,
          repeat: -1,
          ease: "none",
          duration: 1
        });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, [show, phase]);

  return (
    <div 
      ref={containerRef} 
      className={`relative justify-center w-full h-[220px] flex flex-col items-center opacity-0 mt-8 ${!show ? "hidden" : ""}`}
    >
      <div className="absolute top-[-25px] left-0 text-[11px] text-slate-400 font-medium">
        Asset selected: GenAI Trade Surveillance Copilot
      </div>

      <div className="w-[300px] h-[180px] relative">
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 180" preserveAspectRatio="xMidYMid meet">
          <path className="graph-edge" d="M 150 20 L 50 140" stroke="#3b82f6" strokeWidth="2" fill="none" />
          <path className="graph-edge" d="M 150 20 L 150 140" stroke="#3b82f6" strokeWidth="2" fill="none" />
          <path className="graph-edge" d="M 150 20 L 250 140" stroke="#3b82f6" strokeWidth="2" fill="none" />
          {phase >= 6 && (
            <>
              <path className="graph-pulse" d="M 150 20 L 50 140" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="4 10" />
              <path className="graph-pulse" d="M 150 20 L 150 140" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="4 10" />
              <path className="graph-pulse" d="M 150 20 L 250 140" stroke="#10b981" strokeWidth="3" fill="none" strokeDasharray="4 10" />
            </>
          )}
        </svg>

        {/* Central Node */}
        <div className="node-center absolute top-[20px] left-[150px] -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 border border-[#3b82f6] bg-[#18181b] rounded-md text-white text-[10px] sm:text-[11px] whitespace-nowrap shadow-[0_0_10px_rgba(59,130,246,0.2)] z-10">
          GenAI Trade Surveillance Copilot
        </div>
        
        {/* Child Nodes */}
        <div className="node-child absolute top-[140px] left-[50px] -translate-x-1/2 -translate-y-1/2 px-2 py-1.5 border border-[#27272a] bg-[#18181b] rounded-[4px] text-slate-300 text-[9px] whitespace-nowrap z-10">
          Order Book Feed
        </div>
        
        <div className="node-child absolute top-[140px] left-[150px] -translate-x-1/2 -translate-y-1/2 px-2 py-1.5 border border-[#27272a] bg-[#18181b] rounded-[4px] text-slate-300 text-[9px] whitespace-nowrap z-10">
          Trader Comm Logs
        </div>
        
        <div className="node-child absolute top-[140px] left-[250px] -translate-x-1/2 -translate-y-1/2 px-2 py-1.5 border border-[#27272a] bg-[#18181b] rounded-[4px] text-slate-300 text-[9px] whitespace-nowrap z-10">
          LLM Sentiment Analysis
        </div>
      </div>
    </div>
  );
};
