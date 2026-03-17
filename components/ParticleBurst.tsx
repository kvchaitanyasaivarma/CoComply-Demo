"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ParticleBurstProps {
  count?: number;
}

export function ParticleBurst({ count = 60 }: ParticleBurstProps) {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate static particle data once on mount
    const p = Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 160; // 80 to 240px
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const duration = 1.0 + Math.random();
      const delay = Math.random() * 0.2;
      const isGold = Math.random() > 0.5;

      return { id: i, x, y, duration, delay, isGold };
    });
    setParticles(p);
  }, [count]);

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
          className={`absolute w-1.5 h-1.5 rounded-full ${
            p.isGold ? "bg-[var(--gold)] shadow-[0_0_8px_var(--gold)]" : "bg-[var(--teal)] shadow-[0_0_8px_var(--teal)]"
          }`}
          style={{ left: "-3px", top: "-3px" }}
        />
      ))}
    </div>
  );
}
