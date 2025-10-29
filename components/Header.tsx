"use client";

import { motion } from "framer-motion";
import { SparklesIcon } from "./icons/SparklesIcon";

export function Header() {
  return (
    <header className="flex flex-col gap-6 text-center md:text-left md:flex-row md:items-center md:justify-between">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/70">
          <SparklesIcon className="h-4 w-4 text-accent" />
          AI-Optimized Capture
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
          NovaLens Studio — mobile cinematography reinvented
        </h1>
        <p className="mt-4 text-base text-white/70 md:text-lg">
          Intelligent composition guides, pro-grade controls, and cinematic
          editing in a single, fluid interface. Designed for creators who expect
          more from their camera.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-row items-center gap-4"
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-left shadow-glow">
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">
            Real-time feedback
          </p>
          <p className="mt-2 text-3xl font-semibold text-accent">
            24ms latency
          </p>
          <p className="mt-2 text-sm text-white/60">
            AI scene detection and guidance without stutter.
          </p>
        </div>
      </motion.div>
    </header>
  );
}
