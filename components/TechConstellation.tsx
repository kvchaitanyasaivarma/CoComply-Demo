"use client";

import { TechNode } from "./TechNode";
import { TECH_STACK } from "../constants/techStack";

interface TechConstellationProps {
  phase: number;
}

export function TechConstellation({ phase }: TechConstellationProps) {
  const active = phase >= 4;

  const connectedTech = TECH_STACK.filter(t => t.connected);
  const unconnectedTech = TECH_STACK.filter(t => !t.connected);

  // Connected tech tiles: mirrored arc right side
  // Right arc x: 12vw to 24vw from right edge
  const connectedYPos = ["15vh", "22vh", "32vh", "42vh", "52vh", "62vh", "72vh", "82vh", "90vh", "50vh"];
  const connectedXPos = ["24vw", "18vw", "14vw", "12vw", "12vw", "14vw", "18vw", "24vw", "30vw", "20vw"];

  // Unconnected further right
  const unpxYPos = ["20vh", "35vh", "60vh", "75vh", "40vh", "85vh"];
  const unpxXPos = ["8vw", "6vw", "5vw", "8vw", "2vw", "4vw"];

  return (
    <>
      {connectedTech.map((tech, idx) => (
        <TechNode
          key={tech.id}
          tech={tech}
          index={idx}
          active={active}
          xOffset={connectedXPos[idx % connectedXPos.length]}
          yOffset={connectedYPos[idx % connectedYPos.length]}
        />
      ))}
      {unconnectedTech.map((tech, idx) => (
        <TechNode
          key={tech.id}
          tech={tech}
          index={idx + connectedTech.length}
          active={active}
          xOffset={unpxXPos[idx % unpxXPos.length]}
          yOffset={unpxYPos[idx % unpxYPos.length]}
        />
      ))}
    </>
  );
}
