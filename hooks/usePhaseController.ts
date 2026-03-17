import { useState, useEffect } from "react";
import { phaseTiming } from "../constants/phaseTiming";

export function usePhaseController() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const runPhase = (currentPhaseIndex: number) => {
      setPhase(currentPhaseIndex);
      
      const currentTiming = phaseTiming.phases[currentPhaseIndex];
      if (!currentTiming) return;

      timeoutId = setTimeout(() => {
        if (currentPhaseIndex < phaseTiming.phases.length - 1) {
          runPhase(currentPhaseIndex + 1);
        } else {
          // Fade and loop logic
          timeoutId = setTimeout(() => {
            runPhase(0);
          }, phaseTiming.fadeDuration);
        }
      }, currentTiming.duration);
    };

    runPhase(0);

    return () => clearTimeout(timeoutId);
  }, []);

  return phase;
}
