import React from 'react';

export const TopBar = () => {
  return (
    <header className="flex w-full h-[56px] items-center justify-between px-6 border-b border-[#27272a] shrink-0 bg-[#09090b]">
      <div className="flex items-baseline gap-3">
        <h1 className="text-[20px] font-bold text-[#3b82f6]">CoComply</h1>
        <span className="text-[13px] text-slate-400">The Certification Layer for Data & AI</span>
      </div>
      <div>
        <div className="px-3 py-1 rounded-full border border-[#3b82f6]/50 text-xs text-white bg-transparent shadow-[0_0_8px_rgba(59,130,246,0.15)] inline-flex items-center">
          Main Street Bank · Global Markets Division
        </div>
      </div>
    </header>
  );
};
