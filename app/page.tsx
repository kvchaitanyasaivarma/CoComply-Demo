"use client";

import { usePhaseController } from "@/hooks/usePhaseController";
import { useAgentController } from "@/hooks/useAgentController";
import { TopBar } from "@/components/TopBar";
import { StatusStream } from "@/components/StatusStream";
import { CertificationHub } from "@/components/CertificationHub";
import { RegulationArc } from "@/components/RegulationArc";
import { PolicyArc } from "@/components/PolicyArc";
import { TechConstellation } from "@/components/TechConstellation";
import { AgentConstellation } from "@/components/AgentConstellation";
import { AssetGraph } from "@/components/AssetGraph";
import { CertificationBadge } from "@/components/CertificationBadge";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ConnectorLine } from "@/components/ConnectorLine";
import { REGULATIONS } from "@/constants/regulations";
import { POLICY_DOMAINS } from "@/constants/policies";
import { TECH_STACK } from "@/constants/techStack";
import { AGENTS } from "@/constants/agents";
import { useBoundingRect } from "@/hooks/useBoundingRect";
import { VerificationBeam } from "@/components/VerificationBeam";

export default function Home() {
  const phase = usePhaseController();
  const activeAgent = useAgentController(phase);

  // Quick helper to easily get screen center coords
  const [center, setCenter] = useState({ x: 0, y: 0 });
  useEffect(() => {
    setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    const handleResize = () => setCenter({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[var(--space)] text-white">
      <TopBar phase={phase} />
      <StatusStream phase={phase} activeAgent={activeAgent} />
      
      {/* Background Elements */}
      <RegulationArc phase={phase} />
      <PolicyArc phase={phase} />
      <TechConstellation phase={phase} />
      <AgentConstellation phase={phase} activeAgentIndex={activeAgent} />
      
      <AnimatePresence>
        <AssetGraph phase={phase} />
      </AnimatePresence>

      <CertificationHub phase={phase} />

      {/* SVG Connectors Overlay */}
      <SVGContextOverlay phase={phase} center={center} activeAgent={activeAgent} />

      <AnimatePresence>
        {phase === 7 && <CertificationBadge />}
      </AnimatePresence>
    </main>
  );
}

// Separate component to handle the massive amount of rect polling cleanly
function SVGContextOverlay({ phase, center, activeAgent }: { phase: number, center: {x:number, y:number}, activeAgent: number }) {
  // We use fixed coordinate logic to simplify the tree of lines, 
  // relying on DOM positions.
  const [lines, setLines] = useState<any[]>([]);

  useEffect(() => {
    // Only recalc lines periodically or when phase changes
    const interval = setInterval(() => {
      const newLines: any[] = [];
      
      // Phase 1: Reg to Hub
      if (phase >= 1) {
        REGULATIONS.forEach(reg => {
          const el = document.getElementById(`reg-${reg.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            newLines.push({
              key: `reg-hub-${reg.id}`,
              startX: rect.right, startY: rect.top + rect.height/2,
              endX: center.x, endY: center.y,
              color: "var(--blue)", strokeWidth: 1, animateDash: true
            });
          }
        });
      }

      // Phase 2: Reg to Policy to Hub
      if (phase >= 2) {
        POLICY_DOMAINS.forEach(poly => {
          const el = document.getElementById(`poly-${poly.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            newLines.push({
              key: `poly-hub-${poly.id}`,
              startX: rect.left + rect.width, startY: rect.top + rect.height/2,
              endX: center.x, endY: center.y,
              color: "var(--teal)", strokeWidth: 1.5, animateDash: true
            });
            
            // Randomly connect some regulations to policies (visual flair)
            const randomReg = REGULATIONS[Math.floor(Math.random() * REGULATIONS.length)];
            const rEl = document.getElementById(`reg-${randomReg.id}`);
            if (rEl) {
              const rRect = rEl.getBoundingClientRect();
              newLines.push({
                key: `reg-poly-${poly.id}`,
                startX: rRect.right, startY: rRect.top + rRect.height/2,
                endX: rect.left, endY: rect.top + rect.height/2,
                color: "var(--muted)", strokeWidth: 1, animateDash: false
              });
            }
          }
        });
      }

      // Phase 3: Hub to Agents
      if (phase >= 3) {
        AGENTS.forEach((agent, i) => {
          const el = document.getElementById(`agent-${agent.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            const ax = rect.left + rect.width/2;
            const ay = rect.top + rect.height/2;

            // Draw line from Hub edge to Agent
            newLines.push({
              key: `hub-agent-${agent.id}`,
              startX: center.x, startY: center.y,
              endX: ax, endY: ay,
              color: "var(--teal-dim)", strokeWidth: 1, animateDash: false
            });
          }
        });
      }

      // Phase 4: Connected Tech to Hub
      if (phase >= 4) {
        TECH_STACK.filter(t => t.connected).forEach(tech => {
          const el = document.getElementById(`tech-${tech.id}`);
          if (el) {
            const rect = el.getBoundingClientRect();
            newLines.push({
              key: `tech-hub-${tech.id}`,
              startX: rect.left, startY: rect.top + rect.height/2,
              endX: center.x, endY: center.y,
              color: "var(--teal)", strokeWidth: 1, animateDash: true, reverseDash: true
            });
          }
        });
      }

      // Phase 5: Root Asset to Hub
      if (phase >= 5 && phase < 7) {
        const rootEl = document.getElementById("aml-asset-node");
        if (rootEl) {
          const rect = rootEl.getBoundingClientRect();
          newLines.push({
            key: `root-hub`,
            startX: rect.left + rect.width/2, startY: rect.top,
            endX: center.x, endY: center.y,
            color: "var(--gold)", strokeWidth: 2, animateDash: true, reverseDash: true
          });
        }
      }

      setLines(newLines);
    }, 200);

    return () => clearInterval(interval);
  }, [phase, center.x, center.y]);

  return (
    <>
      {lines.map(line => (
         <ConnectorLine key={line.key} {...line} />
      ))}
      
      {/* Verification Beams in Phase 6 */}
      {phase === 6 && activeAgent >= 0 && activeAgent < 10 && (
         <BeamLauncher activeAgent={activeAgent} center={center} />
      )}
    </>
  );
}

function BeamLauncher({ activeAgent, center }: { activeAgent: number, center: {x:number, y:number} }) {
  const [beam, setBeam] = useState<any>(null);

  useEffect(() => {
    const agent = AGENTS[activeAgent];
    if (!agent) return;
    
    // We need to wait a tiny bit for the UI state to settle before firing the beam
    const timeout = setTimeout(() => {
      const agentEl = document.getElementById(`agent-${agent.id}`);
      const rootEl = document.getElementById("aml-asset-node");
      
      if (agentEl && rootEl) {
        const aRect = agentEl.getBoundingClientRect();
        const rRect = rootEl.getBoundingClientRect();
        setBeam({
          startX: aRect.left + aRect.width/2,
          startY: aRect.top + aRect.height/2,
          midX: center.x,
          midY: center.y,
          endX: rRect.left + rRect.width/2,
          endY: rRect.top + rRect.height/2
        });
      }
    }, 100);
    
    return () => clearTimeout(timeout);
  }, [activeAgent, center.x, center.y]);

  if (!beam) return null;

  return (
    <VerificationBeam
      key={`beam-${activeAgent}`} // Force unmount/remount on agent change
      startX={beam.startX}
      startY={beam.startY}
      midX={beam.midX}
      midY={beam.midY}
      endX={beam.endX}
      endY={beam.endY}
    />
  );
}
