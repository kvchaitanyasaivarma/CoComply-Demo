"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

interface PhaseControllerProps {
  currentPhase: number;
  totalPhases: number;
  isAnimating: boolean;
  onNextPhase: () => void;
  onRestart: () => void;
}

export const PhaseController = ({
  currentPhase,
  totalPhases,
  isAnimating,
  onNextPhase,
  onRestart
}: PhaseControllerProps) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <div className="text-xs text-slate-400 font-medium tracking-wide">
        {currentPhase === 0 ? "Initial State" : `Phase ${currentPhase} of ${totalPhases}`}
      </div>
      
      <Button 
        onClick={onNextPhase}
        disabled={isAnimating || currentPhase >= totalPhases}
        className="rounded-full bg-[#3b82f6] text-white hover:bg-[#3b82f6]/80 shadow-[0_0_16px_rgba(59,130,246,0.4)] px-6 h-12 transition-all disabled:opacity-50 disabled:pointer-events-none font-semibold"
      >
        ▶ Next Phase
      </Button>

      <button 
        onClick={onRestart}
        className="flex items-center text-xs text-slate-500 hover:text-slate-300 transition-colors mt-1"
      >
        <RotateCcw className="w-3 h-3 mr-1" />
        Restart
      </button>
    </div>
  );
};
