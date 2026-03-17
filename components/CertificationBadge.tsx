"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { CERT_BADGE } from "../constants/certBadge";
import { AnimatedProgressBar } from "./AnimatedProgressBar";
import { ParticleBurst } from "./ParticleBurst";

interface CertificationBadgeProps { }

export function CertificationBadge() {
  return (
    <motion.div
      layoutId="aml-asset-node"
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] bg-[var(--navy-glass)] border-2 border-[rgba(255,184,48,0.4)] backdrop-blur-[20px] rounded-2xl shadow-[0_0_60px_rgba(255,184,48,0.25)] flex flex-col p-8 z-50 overflow-hidden"
    >
      <ParticleBurst count={60} />
      
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        >
          <LucideIcons.ShieldCheck className="w-[80px] h-[80px] text-[var(--gold)] drop-shadow-[0_0_15px_var(--gold)]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-[var(--gold)] mt-4 tracking-widest"
        >
          {CERT_BADGE.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col items-center mt-2 space-y-1 text-center"
        >
          <p className="text-xl text-white font-medium">{CERT_BADGE.asset}</p>
          <p className="text-[var(--teal)] text-sm">{CERT_BADGE.bank}</p>
          <p className="font-mono text-[var(--muted)] text-xs mt-2">{CERT_BADGE.date} · ID: {CERT_BADGE.certId}</p>
        </motion.div>

        {/* Confidence Score Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="w-full mt-8"
        >
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[var(--muted)]">Confidence Score</span>
          </div>
          <AnimatedProgressBar value={CERT_BADGE.confidence} className="h-4" isGradient />
        </motion.div>

        {/* Dimension Scorecard */}
        <div className="w-full grid grid-cols-2 gap-x-8 gap-y-4 mt-8">
          {CERT_BADGE.dimensionScores.map((dim, idx) => (
            <motion.div
              key={dim.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + idx * 0.1 }}
              className="flex items-center justify-between"
            >
              <span className="text-xs text-[var(--muted)] w-2/3">{dim.label}</span>
              <div className="w-1/3">
                <AnimatedProgressBar value={dim.score} color={dim.color} className="h-1.5" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Verifications Checklist */}
        <div className="w-full mt-8 border-t border-[var(--surface-2)] pt-6 grid grid-cols-2 gap-x-4 gap-y-2">
          {CERT_BADGE.verifications.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0 + idx * 0.1 }}
              className="flex items-center gap-2 text-[10px] text-[var(--muted)]"
            >
              <LucideIcons.CheckCircle2 className="w-3 h-3 text-[var(--teal)] shrink-0" />
              <span className="truncate">{item}</span>
            </motion.div>
          ))}
        </div>

        {/* Footer info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="w-full mt-8 flex justify-between text-[10px] text-[var(--muted-2)] font-mono border-t border-[var(--surface-2)] pt-4"
        >
          <span>Valid for {CERT_BADGE.validity}</span>
          <span>Next review: {CERT_BADGE.nextReview}</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
