/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from 'react';
import { icons } from 'lucide-react';

interface TechChipProps {
  id: string;
  label: string;
  iconName: string;
  className?: string;
}

export const TechChip = ({ id, label, iconName, className = "" }: TechChipProps) => {
  const LucideIcon = (icons as Record<string, any>)[iconName] || icons.Box;

  return (
    <div id={id} className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-[#18181b] border border-[#27272a] text-slate-400 text-xs whitespace-nowrap shrink-0 transition-colors ${className}`}>
      <LucideIcon className="w-4 h-4 text-slate-500" />
      {label}
    </div>
  );
};
