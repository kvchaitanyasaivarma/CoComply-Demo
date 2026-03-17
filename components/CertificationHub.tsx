"use client";

import { motion } from "framer-motion";

interface CertificationHubProps {
  phase: number;
}

export function CertificationHub({ phase }: CertificationHubProps) {
  // Phase 7 overrides
  const isCertified = phase === 7;
  const borderColor = isCertified ? "border-[var(--gold)]" : "border-[var(--teal)]";
  const glow = isCertified 
    ? "shadow-[0_0_60px_rgba(255,184,48,0.4)]" 
    : "shadow-[0_0_60px_rgba(0,229,204,0.3)]";
  const innerColor = isCertified ? "border-[var(--gold)]" : "border-[var(--teal)]";

  return (
    <motion.div 
      initial={{ opacity: 0.12 }}
      animate={{ opacity: phase > 0 ? (phase === 7 ? 0.3 : 1) : 0.12 }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
      transition={{ duration: 1 }}
    >
      {/* Outer Rotating Ring */}
      <div 
        className={`w-[240px] h-[240px] rounded-full border-2 ${borderColor} animate-spin-slow flex items-center justify-center transition-colors duration-1000 ${glow}`}
        style={{ background: isCertified ? 'radial-gradient(circle, rgba(255,184,48,0.1) 0%, transparent 60%)' : 'radial-gradient(circle, rgba(0,229,204,0.1) 0%, transparent 60%)' }}
      >
        {/* Inner Counter-Rotating Ring */}
        <div 
          className={`w-[200px] h-[200px] rounded-full border border-dashed ${innerColor} opacity-30 animate-spin-reverse-slow transition-colors duration-1000`}
        />
      </div>

      {/* Center Fixed Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-full">
        {isCertified ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-[var(--gold)] font-bold text-lg tracking-widest drop-shadow-md"
          >
            CERTIFIED
          </motion.div>
        ) : (
          <>
            <div className="text-[var(--muted)] font-medium text-[12px] tracking-widest">
              CoComply
            </div>
            <div className="text-[var(--muted-2)] text-[10px] tracking-widest uppercase mt-1">
              Certification Engine
            </div>
          </>
        )}
      </div>

      {/* Progress Arc for Phase 6 */}
      {phase === 6 && (
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none -rotate-90">
          <motion.circle
            cx="120"
            cy="120"
            r="118"
            stroke="var(--teal)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="741" // 2 * pi * 118
            initial={{ strokeDashoffset: 741 }}
            animate={{ strokeDashoffset: 0, stroke: ["var(--teal)", "var(--gold)"] }}
            transition={{ duration: 24, ease: "linear", stroke: { delay: 23, duration: 1 } }}
          />
        </svg>
      )}
    </motion.div>
  );
}
