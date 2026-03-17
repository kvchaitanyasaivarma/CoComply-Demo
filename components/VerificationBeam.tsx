"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface VerificationBeamProps {
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
  onComplete?: () => void;
}

export function VerificationBeam({ startX, startY, midX, midY, endX, endY, onComplete }: VerificationBeamProps) {
  const [stage, setStage] = useState(0); // 0: drawing to hub, 1: drawing to root, 2: fading

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 400); // 0.4s draw
    const t2 = setTimeout(() => {
      setStage(2); // fade
      if (onComplete) onComplete();
    }, 700); // 0.4s + 0.3s hold
    
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  if (stage === 2) return null;

  // Path from agent -> hub
  const path1 = `M ${startX} ${startY} L ${midX} ${midY}`;
  // Path from hub -> root
  const path2 = `M ${midX} ${midY} L ${endX} ${endY}`;

  return (
    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 60 }}>
      {/* Inner White Core */}
      <motion.path
        d={stage === 0 ? path1 : `${path1} ${path2}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: stage === 0 ? 0.3 : 0.2 }}
      />
      {/* Outer Glow */}
      <motion.path
        d={stage === 0 ? path1 : `${path1} ${path2}`}
        fill="none"
        stroke="var(--teal)"
        strokeWidth={6}
        strokeOpacity={0.4}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: stage === 0 ? 0.3 : 0.2 }}
        style={{ filter: "drop-shadow(0 0 8px var(--teal))" }}
      />
    </svg>
  );
}
