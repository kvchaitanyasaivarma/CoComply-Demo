"use client";

import React, { useEffect, useRef } from 'react';
import { Award, Check } from 'lucide-react';
import gsap from 'gsap';

interface CertificationBadgeProps {
  show: boolean;
}

export const CertificationBadge = ({ show }: CertificationBadgeProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!show || !containerRef.current) return;
    
    const ctx = gsap.context(() => {
      // 1. Badge scales in
      gsap.fromTo(containerRef.current,
        { scale: 0.5, opacity: 0 },
        { scale: 1.0, opacity: 1, duration: 1.0, ease: "back.out(1.7)" }
      );
      
      // 2. Inner elements animate sequentially
      const tl = gsap.timeline({ delay: 0.5 });
      tl.from(".badge-title", { opacity: 0, y: 10, duration: 0.4 })
        .from(".badge-divider", { width: 0, opacity: 0, duration: 0.4 }, "-=0.2")
        .from(".badge-asset", { opacity: 0, y: 10, duration: 0.4 }, "-=0.2")
        .from(".badge-score", { opacity: 0, scale: 0.8, duration: 0.5 }, "-=0.2")
        .from(".badge-check", { opacity: 0, x: -10, duration: 0.3, stagger: 0.15 }, "-=0.1");
        
      // 3. Gold shimmer animation loops on badge border
      gsap.fromTo(".badge-shimmer",
        { x: "-100%" },
        { x: "100%", duration: 2.5, repeat: -1, ease: "none" }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, [show]);

  if (!show) return null;

  return (
    <div 
      ref={containerRef}
      className="relative flex flex-col items-center justify-center p-8 rounded-2xl border-[3px] border-[#F5C842] bg-[#09090b] shadow-[0_0_40px_rgba(245,200,66,0.3)] overflow-hidden w-[400px] z-50"
    >
      {/* Shimmer effect */}
      <div className="badge-shimmer absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#F5C842]/20 to-transparent skew-x-12 pointer-events-none" />
      
      <Award className="w-12 h-12 text-[#F5C842] mb-4 relative z-10" />
      
      <h2 className="badge-title text-[28px] font-bold text-[#F5C842] tracking-widest text-center mb-4 relative z-10">
        COCOMPLY CERTIFIED
      </h2>
      
      <div className="badge-divider h-[2px] bg-[#F5C842]/50 w-[40%] mb-4 relative z-10" />
      
      <div className="badge-asset text-slate-300 text-[16px] mb-6 relative z-10 text-center">
        GenAI Trade Surveillance Copilot
      </div>
      
      <div className="badge-score text-[#3b82f6] text-[22px] font-bold mb-6 relative z-10">
        Model Risk Score: 98%
      </div>
      
      <div className="flex flex-col gap-3 w-full px-6 relative z-10">
        {[
          "SEC 17a-4 Alignment",
          "FINRA 3110 Compliance",
          "Data Provenance Verified",
          "Algo Trading Policy Met"
        ].map((item, idx) => (
          <div key={idx} className="badge-check flex items-center gap-3">
            <Check className="w-5 h-5 text-[#10b981]" strokeWidth={3} />
            <span className="text-white font-medium">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
