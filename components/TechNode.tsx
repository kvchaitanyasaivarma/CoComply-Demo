"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

interface TechNodeProps {
  tech: any;
  index: number;
  active: boolean;
  xOffset: string;
  yOffset: string;
}

export function TechNode({ tech, index, active, xOffset, yOffset }: TechNodeProps) {
  // @ts-ignore
  const Icon = LucideIcons[tech.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.Server;
  
  const isConnected = tech.connected;
  const isLarge = isConnected; // Connected are large (80px), unconnected small (52px)
  const sizeClass = isLarge ? "w-[80px] h-[80px]" : "w-[52px] h-[52px]";

  return (
    <motion.div
      id={`tech-${tech.id}`}
      initial={{ opacity: 0.12 }}
      animate={{ opacity: active ? (isConnected ? 1 : 0.4) : 0.12 }}
      transition={{ duration: 0.5 }}
      className={`absolute ${sizeClass} bg-[var(--surface)] border border-[var(--surface-2)] rounded-xl flex flex-col items-center justify-center gap-1.5 z-30 ${
        active && isConnected ? "shadow-[0_0_20px_rgba(0,229,204,0.15)] border-[var(--teal-dim)]" : ""
      }`}
      style={{ right: xOffset, top: yOffset }}
    >
      <Icon className={`${isLarge ? "w-6 h-6" : "w-4 h-4"} ${active && isConnected ? "text-[var(--teal)]" : "text-[var(--muted)]"}`} />
      
      {isLarge && (
        <span className={`text-[9px] text-center font-medium px-1 leading-tight ${active ? "text-white" : "text-[var(--muted)]"}`}>
          {tech.label}
        </span>
      )}
      
      {active && isConnected && (
        <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--green)] rounded-full shadow-[0_0_6px_var(--green)]" />
      )}
    </motion.div>
  );
}
