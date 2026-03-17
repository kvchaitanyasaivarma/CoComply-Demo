"use client";

import { AgentNode } from "./AgentNode";
import { AGENTS } from "../constants/agents";

interface AgentConstellationProps {
  phase: number;
  activeAgentIndex: number;
}

export function AgentConstellation({ phase, activeAgentIndex }: AgentConstellationProps) {
  return (
    <>
      {AGENTS.map((agent, idx) => (
        <AgentNode
          key={agent.id}
          agent={agent}
          index={idx}
          phase={phase}
          activeAgentIndex={activeAgentIndex}
        />
      ))}
    </>
  );
}
