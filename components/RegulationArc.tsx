"use client";

import { RegulationNode } from "./RegulationNode";
import { REGULATIONS } from "../constants/regulations";

interface RegulationArcProps {
  phase: number;
}

export function RegulationArc({ phase }: RegulationArcProps) {
  const active = phase >= 1;

  // Arc calculations: x: 8vw to 14vw, y: 20vh to 80vh
  // further left = higher level framework
  const yPositions = ["20vh", "35vh", "50vh", "65vh", "80vh"];
  const xPositions = ["14vw", "10vw", "8vw", "10vw", "14vw"]; // Gentle arc away from center

  return (
    <>
      {REGULATIONS.map((reg, idx) => (
        <RegulationNode
          key={reg.id}
          reg={reg}
          index={idx}
          active={active}
          xOffset={xPositions[idx]}
          yOffset={yPositions[idx]}
        />
      ))}
    </>
  );
}
