"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

interface PolicyNodeProps {
  policy: any;
  index: number;
  active: boolean;
  xOffset: string;
  yOffset: string;
}

export function PolicyNode({ policy, index, active, xOffset, yOffset }: PolicyNodeProps) {
  // @ts-ignore
  const Icon = LucideIcons[policy.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.FileText;

  return (
    <motion.div
      id={`poly-${policy.id}`}
      initial={{ opacity: 0.12 }}
      animate={{ opacity: active ? 1 : 0.12 }}
      transition={{ duration: 0.5 }}
      className={`absolute w-[100px] h-[56px] bg-[var(--surface)] border border-[var(--surface-2)] rounded-lg flex flex-col items-center justify-center gap-1 z-30 ${
        active ? `shadow-[0_0_12px_${policy.color.replace('var(', '').replace(')', '')}_glow]` : ""
      }`}
      style={{ left: xOffset, top: yOffset }}
    >
      <div className="flex items-center gap-1.5 w-full px-2">
        <Icon className={`w-3.5 h-3.5 text-[${policy.color}]`} style={{ color: active ? `var(${policy.color})` : 'var(--muted)' }} />
        <span className={`text-[8.5px] leading-tight text-center font-medium ${active ? "text-white" : "text-[var(--muted)]"}`}>
          {policy.label}
        </span>
      </div>
      {active && (
        <div className="absolute -top-2 -right-2 bg-[var(--teal)] text-[var(--space)] text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
          <AnimatedCounter from={0} to={policy.count} />
        </div>
      )}
    </motion.div>
  );
}
