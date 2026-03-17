"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";

interface RegulationNodeProps {
  reg: any;
  index: number;
  active: boolean;
  xOffset: string;
  yOffset: string;
}

export function RegulationNode({ reg, index, active, xOffset, yOffset }: RegulationNodeProps) {
  // @ts-ignore
  const Icon = LucideIcons[reg.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.FileText;

  return (
    <motion.div
      id={`reg-${reg.id}`}
      initial={{ opacity: 0.12 }}
      animate={{ opacity: active ? 1 : 0.12 }}
      transition={{ duration: 0.5 }}
      className={`absolute w-[120px] h-[64px] bg-[var(--surface)] border border-[var(--surface-2)] rounded-lg flex items-center px-3 gap-3 z-30 transition-shadow ${
        active ? "shadow-[0_0_15px_rgba(59,130,246,0.3)] border-l-4 border-l-[var(--blue)]" : ""
      }`}
      style={{ left: xOffset, top: yOffset }}
    >
      <Icon className={`w-5 h-5 ${active ? "text-[var(--blue)]" : "text-[var(--muted)]"}`} />
      <div className="flex flex-col">
        <span className={`text-[11px] font-bold ${active ? "text-white" : "text-[var(--muted)]"}`}>
          {reg.label}
        </span>
        <span className="text-[9px] text-[var(--muted)]">{reg.obligations} rules</span>
      </div>
    </motion.div>
  );
}
