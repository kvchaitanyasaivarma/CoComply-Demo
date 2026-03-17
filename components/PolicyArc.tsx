"use client";

import { PolicyNode } from "./PolicyNode";
import { POLICY_DOMAINS } from "../constants/policies";

interface PolicyArcProps {
  phase: number;
}

export function PolicyArc({ phase }: PolicyArcProps) {
  const active = phase >= 2;

  // Arc calculations: x: 18vw to 24vw
  // Positioned vertically with slight inward curve
  const yPositions = ["15vh", "29vh", "43vh", "57vh", "71vh", "85vh"];
  const xPositions = ["24vw", "20vw", "18vw", "18vw", "20vw", "24vw"]; 

  return (
    <>
      {POLICY_DOMAINS.map((policy, idx) => (
        <PolicyNode
          key={policy.id}
          policy={policy}
          index={idx}
          active={active}
          xOffset={xPositions[idx]}
          yOffset={yPositions[idx]}
        />
      ))}
    </>
  );
}
