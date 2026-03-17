"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface StatusStreamProps {
  phase: number;
  activeAgent: number;
}

export function StatusStream({ phase, activeAgent }: StatusStreamProps) {
  const [logs, setLogs] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    // Generate IDs for logs
    const addLogs = (newLogs: string[]) => {
      setLogs((prev) => {
        const appended = [...prev, ...newLogs.map((text, i) => ({ id: `${Date.now()}-${i}-${text}`, text }))];
        return appended.slice(-4); // keep max 4 lines
      });
    };

    if (phase === 0) {
      addLogs(["CoComply Certification Engine · Initializing..."]);
    } else if (phase === 1) {
      addLogs([
        "Ingesting OCC regulatory framework...",
        "FDIC · Federal Reserve · BSA/AML · CFPB loaded",
        "214 regulatory obligations extracted",
        "Continuous monitoring enabled · Next scan: 24h"
      ]);
    } else if (phase === 2) {
      addLogs([
        "Loading policy library · 6 domains · 47 policies",
        "Mapping policies to 214 regulatory obligations...",
        "Coverage: 96.2% · 8 gaps flagged",
        "62 controls identified and classified"
      ]);
    } else if (phase === 3) {
      addLogs([
        "Initializing AI Governance Workforce...",
        "10 agents deployed · Regulatory + Enterprise context loaded",
        "Agents calibrated to Main Street Bank environment",
        "Workforce standing by · Awaiting asset selection"
      ]);
    } else if (phase === 4) {
      addLogs([
        "Scanning bank technology environment...",
        "16 systems discovered · 10 connected",
        "Databricks Unity Catalog · Snowflake · Collibra integrated",
        "Asset discovery complete · Mapping pipelines"
      ]);
    } else if (phase === 5) {
      addLogs([
        "Asset selected: AML Transaction Monitoring Dataset",
        "Classification: CRITICAL DATA ELEMENT",
        "5 upstream sources · 3 downstream consumers mapped",
        "Dependency graph complete · Dispatching certification workforce"
      ]);
    } else if (phase === 7) {
      addLogs(["CERTIFICATION ISSUED · CC-2026-AML-00471"]);
    }
  }, [phase]);

  // Handle phase 6 sequence separately
  useEffect(() => {
    if (phase === 6 && activeAgent >= 0 && activeAgent < 10) {
      const messages = [
        "✓ Regulatory Monitor · 214 obligations verified · 1.1s",
        "✓ Policy Mapper · 96.2% coverage · 8 gaps noted · 1.4s",
        "✓ Compliance Tracker · Posture: 91.4% · MRAs: 2 · 0.9s",
        "✓ Control Validator · 58/62 effective · 93.5% · 1.8s",
        "✓ Risk Assessor · Residual: MODERATE · In appetite · 1.2s",
        "✓ Data Quality Analyst · Score: 98.4% · All dims pass · 2.1s",
        "✓ Lineage Verifier · 7 hops traced · 0 breakpoints · 1.7s",
        "✓ Schema Guardian · 0 drift · 12 PII fields classified · 0.8s",
        "✓ Evidence Auditor · 31/31 artifacts verified · 2.4s",
        "✓ Certification Authority · Score: 96% · APPROVED · 0.6s"
      ];
      setLogs((prev) => {
        const appended = [...prev, { id: `agent-${activeAgent}`, text: messages[activeAgent] }];
        return appended.slice(-4);
      });
    }
  }, [phase, activeAgent]);

  return (
    <div className="absolute top-[8vh] left-[30vw] w-[40vw] flex flex-col items-center z-40 bg-[var(--navy-glass)] border-t border-[var(--teal-dim)] backdrop-blur-sm p-4 rounded-b-xl overflow-hidden shadow-2xl">
      <AnimatePresence>
        {logs.map((log) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.3 }}
            className="font-mono text-[11px] text-[var(--teal)] w-full text-center leading-relaxed h-[1.2rem]"
          >
            {log.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
