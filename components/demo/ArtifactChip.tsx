/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React from 'react';
import { icons } from 'lucide-react';

interface ArtifactChipProps {
  id: string;
  label: string;
  iconName?: string;
  className?: string;
}

export const ArtifactChip = ({ id, label, iconName = "FileText", className = "" }: ArtifactChipProps) => {
  const LucideIcon = (icons as Record<string, any>)[iconName] || icons.FileText;
  
  return (
    <div id={id} className={`flex items-center gap-2 px-3 py-[6px] rounded-full bg-[#18181b] border-y border-r border-[#27272a] border-l-2 border-l-[#3b82f6] text-white text-xs whitespace-nowrap shadow-[0_2px_4px_rgba(0,0,0,0.2)] w-fit ${className}`}>
      <LucideIcon className="w-[14px] h-[14px] text-slate-400" />
      {label}
    </div>
  );
};
