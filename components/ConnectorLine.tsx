"use client";

import { motion } from "framer-motion";

interface ConnectorLineProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color?: string;
  strokeWidth?: number;
  animateDash?: boolean;
  reverseDash?: boolean;
}

export function ConnectorLine({
  startX,
  startY,
  endX,
  endY,
  color = "var(--blue)",
  strokeWidth = 1,
  animateDash = true,
  reverseDash = false,
}: ConnectorLineProps) {
  const controlPointX1 = startX + (endX - startX) * 0.5;
  const controlPointY1 = startY;
  const controlPointX2 = startX + (endX - startX) * 0.5;
  const controlPointY2 = endY;

  const path = `M ${startX} ${startY} C ${controlPointX1} ${controlPointY1}, ${controlPointX2} ${controlPointY2}, ${endX} ${endY}`;

  return (
    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 10 }}>
      {/* Background track (optional, usually fully transparent or very faint) */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={0.1}
      />
      
      {/* Animated Path */}
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={0.8}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />

      {/* Dash line moving along the path */}
      {animateDash && (
        <motion.path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth + 0.5}
          strokeLinecap="round"
          strokeDasharray="10 20"
          initial={{ strokeDashoffset: reverseDash ? -100 : 100 }}
          animate={{ strokeDashoffset: reverseDash ? 100 : -100 }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
        />
      )}
    </svg>
  );
}
