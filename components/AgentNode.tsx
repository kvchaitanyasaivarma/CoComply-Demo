"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

interface AgentNodeProps {
  agent: any;
  index: number;
  phase: number;
  activeAgentIndex: number; // from useAgentController
}

export function AgentNode({ agent, index, phase, activeAgentIndex }: AgentNodeProps) {
  // @ts-ignore
  const Icon = LucideIcons[agent.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.Cpu;

  const isActiveInPhase3 = phase >= 3;
  const isFiring = phase === 6 && activeAgentIndex === index;
  const isCompleted = phase === 6 ? activeAgentIndex > index : phase >= 7;

  // Degrees to radians
  const angleDeg = {
    "top-left": 330, "top-center": 0, "top-right": 30,
    "right-top": 90, "right-bottom": 120, "bottom-right": 180,
    "bottom-center": 210, "bottom-left": 240, "left-bottom": 270,
    "left-top": 300
  }[agent.orbitPosition as string] || 0;

  const angleRad = (angleDeg * Math.PI) / 180;
  
  // Ellipse dimensions
  const rx = 280;
  const ry = 200;

  const xPos = rx * Math.sin(angleRad);
  const yPos = -ry * Math.cos(angleRad);

  return (
    <motion.div
      id={`agent-${agent.id}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={isActiveInPhase3 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className={`absolute w-[64px] h-[64px] flex flex-col items-center justify-center z-40 transition-shadow ${
        isFiring ? "shadow-[0_0_30px_var(--teal)] scale-110 z-50" : ""
      }`}
      style={{
        left: `calc(50vw + ${xPos}px - 32px)`,
        top: `calc(50vh + ${yPos}px - 32px)`,
        clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        backgroundColor: "var(--surface-2)",
        border: `2px solid ${isFiring || isCompleted ? 'var(--teal)' : 'var(--muted-2)'}`
      }}
    >
      <div 
        className="absolute inset-0 z-0"
        style={{
          boxShadow: isFiring ? 'inset 0 0 20px var(--teal)' : isCompleted ? 'inset 0 0 10px rgba(0,229,204,0.3)' : 'none',
          transition: 'box-shadow 0.3s'
        }}
      />
      <Icon className={`w-5 h-5 relative z-10 ${isFiring || isCompleted ? "text-[var(--teal)]" : "text-[var(--muted)]"}`} />
      
      {/* Status Dot */}
      <div className={`absolute bottom-2 right-2 w-2 h-2 rounded-full z-10 ${
        isCompleted ? "bg-[var(--green)]" : isFiring ? "bg-[var(--teal)] animate-pulse" : "bg-[var(--amber)]"
      }`} />
    </motion.div>
  );
}
