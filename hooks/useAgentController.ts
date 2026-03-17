import { useState, useEffect } from "react";

export function useAgentController(phase: number) {
  // -1 means no agent is active
  const [activeAgent, setActiveAgent] = useState(-1);

  useEffect(() => {
    if (phase === 6) { // Phase 6: Certification Execution
      // Total execution time is ~25s for 10 agents, firing roughly every 850ms
      // But we space them out across 8.5 seconds (0.85s * 10) leaving the rest for the final hold / progress bar spin
      setActiveAgent(0);
      let agentIndex = 0;
      
      const intervalId = setInterval(() => {
        agentIndex++;
        if (agentIndex < 10) {
          setActiveAgent(agentIndex);
        } else {
          setActiveAgent(10); // Indicates all agents have fired
          clearInterval(intervalId);
        }
      }, 850); // 850ms as specified in the prompt "Each agent fires in sequence, 0.85s apart"

      return () => clearInterval(intervalId);
    } else if (phase === 7) {
       setActiveAgent(10);
    } else {
      setActiveAgent(-1);
    }
  }, [phase]);

  return activeAgent;
}
