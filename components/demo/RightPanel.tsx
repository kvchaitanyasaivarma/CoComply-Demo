/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useRef } from 'react';
import { AgentCard } from './AgentCard';
import { AssetGraph } from './AssetGraph';
import { AGENTS } from '@/lib/phases';
import gsap from 'gsap';
import { AgentState } from '@/lib/types';

interface RightPanelProps {
  phase: number;
}

export const RightPanel = ({ phase }: RightPanelProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Phase 7 Dimming
      if (phase === 7) {
        gsap.to(containerRef.current, { opacity: 0.4, duration: 1.0 });
      } else {
        gsap.to(containerRef.current, { opacity: 1, duration: 0.5 });
      }
    }, containerRef);
    return () => ctx.revert();
  }, [phase]);

  const getAgentState = (idx: number): AgentState => {
    if (phase >= 6) return "verified";
    if (phase >= 3) return "active";
    return "dormant";
  };

  return (
    <div ref={containerRef} className="w-full h-full p-6 border-l border-[#27272a] flex flex-col gap-6 bg-[#09090b] overflow-hidden">
      <div className="flex flex-col gap-1 shrink-0">
        <div className="text-white font-medium text-[16px]">AI Governance Co-Workers</div>
      </div>
      
      {/* Top half: Agent Grid */}
      <div className="grid grid-cols-2 gap-2 mb-0 shrink-0">
        {AGENTS.map((agent, i) => (
          <AgentCard 
            key={agent.id}
            id={agent.id}
            name={agent.name}
            iconName={agent.iconName}
            state={getAgentState(i)}
          />
        ))}
      </div>
      
      <div className="h-px w-full bg-[#27272a] shrink-0 my-2" />
      
      {/* Bottom half: Asset Graph */}
      <div className="flex flex-col flex-1 relative min-h-[220px]">
        {(phase >= 4) && (
          <div className="text-white font-medium text-[16px] shrink-0 opacity-0 fade-in-fast z-10">
            Asset Graph
          </div>
        )}
        <div className="absolute inset-0 top-8">
          <AssetGraph show={phase >= 5} phase={phase} />
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .fade-in-fast { animation: fadeIn 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};
