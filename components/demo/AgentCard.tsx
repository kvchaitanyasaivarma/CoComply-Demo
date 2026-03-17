/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useRef } from 'react';
import { icons, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { AgentState } from '@/lib/types';

interface AgentCardProps {
  id: string;
  name: string;
  iconName: string;
  state: AgentState;
}

export const AgentCard = ({ id, name, iconName, state }: AgentCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const LucideIcon = (icons as Record<string, any>)[iconName] || icons.User;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Manage animations based on state
      if (state === "active") {
        gsap.to(cardRef.current, {
          backgroundColor: "rgba(59, 130, 246, 0.15)",
          color: "#FFFFFF",
          borderColor: "rgba(59, 130, 246, 0.3)",
          duration: 0.5
        });
        
        // Start glow pulse
        gsap.to(glowRef.current, {
          boxShadow: "0 0 16px rgba(59, 130, 246, 0.4)",
          opacity: 1,
          repeat: -1,
          yoyo: true,
          duration: 1
        });
      } else if (state === "verified") {
        gsap.to(cardRef.current, {
          backgroundColor: "rgba(16, 185, 129, 0.1)",
          color: "#FFFFFF",
          borderColor: "rgba(16, 185, 129, 0.3)",
          duration: 0.5
        });
        
        // Change pulse to green
        gsap.to(glowRef.current, {
          boxShadow: "0 0 16px rgba(16, 185, 129, 0.4)",
          opacity: 1,
          repeat: -1,
          yoyo: true,
          duration: 1
        });
      } else {
        // dormant
        gsap.killTweensOf(glowRef.current);
        gsap.set(glowRef.current, { boxShadow: "none", opacity: 0 });
        gsap.to(cardRef.current, {
          backgroundColor: "#18181b",
          color: "#94A3B8",
          borderColor: "#27272a",
          duration: 0.5
        });
      }
    }, cardRef);

    return () => ctx.revert();
  }, [state]);

  const showVerifiedIcon = state === "verified";
  
  return (
    <div 
      ref={cardRef}
      id={id}
      className={`agent-card relative flex flex-col items-center justify-center p-3 rounded-xl border border-[#27272a] bg-[#18181b] text-slate-400 gap-2 h-full w-full`}
    >
      <div 
        ref={glowRef}
        className="absolute inset-0 rounded-xl pointer-events-none opacity-0"
      />
      
      {showVerifiedIcon ? (
        <CheckCircle2 className="w-6 h-6 text-[#10b981]" />
      ) : (
        <LucideIcon className={`w-6 h-6 ${state === "active" ? "text-[#3b82f6]" : "text-slate-500"}`} />
      )}
      <span className="text-[11px] text-center leading-tight font-medium max-w-[90%]">
        {name}
      </span>
    </div>
  );
};
