"use client";

import { motion } from "framer-motion";

interface TopBarProps {
  phase: number;
}

const PHASE_NAMES = [
  "System Initialization",
  "Regulatory Context",
  "Policy Mapping",
  "Agent Constellation",
  "Technology Assessment",
  "Asset Dependency Graph",
  "Certification Execution",
  "Certification Issued"
];

export function TopBar({ phase }: TopBarProps) {
  return (
    <div className="fixed top-0 left-0 w-full h-12 flex items-center justify-between px-6 z-50">
      <div className="text-white font-medium text-lg tracking-wide select-none">
        CoComply
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          className="text-white text-sm font-medium tracking-widest uppercase opacity-80"
        >
          {PHASE_NAMES[phase]}
        </motion.div>
      </div>

      <div className="flex gap-2 items-center">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((p) => (
          <div
            key={p}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              phase === p
                ? "bg-[var(--gold)] scale-125 shadow-[0_0_8px_var(--gold)]"
                : phase > p
                ? "bg-[var(--teal)] opacity-60"
                : "bg-white opacity-20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
