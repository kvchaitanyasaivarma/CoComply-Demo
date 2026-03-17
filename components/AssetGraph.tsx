"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { ASSET_GRAPH } from "../constants/assetGraph";

interface AssetGraphProps {
  phase: number;
}

export function AssetGraph({ phase }: AssetGraphProps) {
  const active = phase >= 5;
  const hideRoot = phase === 7; // Phase 7 morphs into fullscreen badge

  // @ts-ignore
  const RootIcon = LucideIcons[ASSET_GRAPH.root.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.Database;

  const yPositionsDown = ["88vh", "65vh", "88vh"];
  const xPositionsDown = ["65vw", "60vw", "35vw"];

  const yPositionsUp = ["60vh", "70vh", "70vh", "85vh", "85vh"];
  const xPositionsUp = ["35vw", "30vw", "70vw", "40vw", "60vw"];

  return (
    <>
      {/* Root Node */}
      {!hideRoot && (
        <motion.div
          id="aml-asset-node"
          layoutId={ASSET_GRAPH.root.layoutId}
          initial={{ scale: 0, opacity: 0 }}
          animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className={`absolute w-[180px] h-[80px] bg-[var(--surface-2)] border-2 border-[var(--gold)] rounded-xl flex items-center justify-center p-3 gap-3 z-40 ${
            phase === 6 ? "shadow-[0_0_40px_rgba(255,184,48,0.5)] scale-110" : "shadow-[0_0_15px_rgba(255,184,48,0.3)]"
          }`}
          style={{ left: "calc(50vw - 90px)", top: "calc(78vh - 40px)" }}
        >
          <RootIcon className="w-8 h-8 text-[var(--gold)]" />
          <div className="flex flex-col flex-1">
            <span className="text-[12px] font-bold text-white leading-tight">
              {ASSET_GRAPH.root.label}
            </span>
            <span className="text-[9px] text-[var(--muted)] mt-1 whitespace-nowrap">
              {ASSET_GRAPH.root.classification}
            </span>
          </div>
        </motion.div>
      )}

      {/* Upstream Nodes */}
      {ASSET_GRAPH.upstreamNodes.map((node, idx) => {
        // @ts-ignore
        const Icon = LucideIcons[node.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.Box;
        return (
          <motion.div
            key={node.id}
            id={`asset-${node.id}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={active ? { scale: 1, opacity: 0.8 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", delay: 0.1 * (idx + 1) }}
            className="absolute rounded-lg border border-[var(--surface-2)] bg-[var(--surface)] p-2 z-30 flex items-center gap-2"
            style={{ left: xPositionsUp[idx], top: yPositionsUp[idx] }}
          >
             <Icon className="w-4 h-4" style={{ color: `var(${node.color})` }} />
             <div className="flex flex-col">
               <span className="text-[10px] text-white font-medium">{node.label}</span>
               <span className="text-[8px] text-[var(--muted)]">{node.source}</span>
             </div>
          </motion.div>
        );
      })}

      {/* Downstream Nodes */}
      {ASSET_GRAPH.downstreamNodes.map((node, idx) => {
        // @ts-ignore
        const Icon = LucideIcons[node.icon.replace(/-./g, (x: string) => x[1].toUpperCase())] || LucideIcons.Box;
        return (
          <motion.div
            key={node.id}
            id={`asset-down-${node.id}`}
            initial={{ scale: 0, opacity: 0 }}
            animate={active ? { scale: 1, opacity: 0.6 } : { scale: 0, opacity: 0 }}
            transition={{ type: "spring", delay: 0.1 * (idx + 2) }}
            className="absolute rounded-lg border border-dashed border-[var(--surface-2)] bg-[var(--surface)] p-2 z-30 flex items-center gap-2"
            style={{ left: xPositionsDown[idx], top: yPositionsDown[idx] }}
          >
             <Icon className="w-4 h-4 text-[var(--teal)]" />
             <div className="flex flex-col">
               <span className="text-[10px] text-[var(--muted)]">{node.label}</span>
             </div>
          </motion.div>
        );
      })}
    </>
  );
}
