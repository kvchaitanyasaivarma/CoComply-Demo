"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedProgressBarProps {
  value: number; // 0 to 100
  color?: string; // CSS var string, default var(--teal)
  isGradient?: boolean;
  className?: string;
}

export function AnimatedProgressBar({ value, color = "--teal", isGradient, className = "h-4" }: AnimatedProgressBarProps) {
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const intervalTime = 20;
    const steps = duration / intervalTime;
    const increment = value / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCurrentValue(value);
        clearInterval(timer);
      } else {
        setCurrentValue(Math.round(current));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [value]);

  const backgroundStyle = isGradient
    ? `linear-gradient(90deg, var(--teal) auto, var(--gold) ${value}%)`
    : `var(${color})`;

  return (
    <div className={`relative w-full bg-[#1A3050] rounded-full overflow-hidden ${className}`}>
      <motion.div
        className="absolute top-0 left-0 h-full"
        initial={{ width: "0%" }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          background: isGradient ? 'linear-gradient(90deg, var(--teal) 0%, var(--gold) 100%)' : `var(${color})`
        }}
      />
      {isGradient && (
        <span className="absolute inset-y-0 right-2 flex items-center text-[10px] font-bold text-[var(--space)] opacity-80 z-10">
          {currentValue}%
        </span>
      )}
    </div>
  );
}
