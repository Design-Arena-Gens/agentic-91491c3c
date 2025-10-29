"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useCameraStore,
  type CompositionOverlay
} from "@/store/useCameraStore";
import { CameraIcon } from "./icons/CameraIcon";
import { SparklesIcon } from "./icons/SparklesIcon";

const overlayLabels: Record<CompositionOverlay, string> = {
  rule_of_thirds: "Rule of Thirds",
  golden_ratio: "Golden Ratio"
};

export function CameraPreview() {
  const {
    overlay,
    setOverlay,
    hapticsEnabled,
    toggleHaptics,
    triggerHapticPulse,
    detectedScene,
    setDetectedScene,
    aspectRatio
  } = useCameraStore();

  const [showHapticPulse, setShowHapticPulse] = useState(false);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait"
  );

  useEffect(() => {
    if (!hapticsEnabled) return;
    const timeout = setTimeout(() => {
      triggerHapticPulse();
      setShowHapticPulse(true);
      const pulseTimeout = setTimeout(() => setShowHapticPulse(false), 280);
      return () => clearTimeout(pulseTimeout);
    }, 4500);

    return () => clearTimeout(timeout);
  }, [hapticsEnabled, triggerHapticPulse, overlay]);

  const overlayLines = useMemo(() => {
    if (overlay === "rule_of_thirds") {
      return (
        <>
          <div className="absolute inset-x-0 top-1/3 h-px bg-white/40" />
          <div className="absolute inset-x-0 bottom-1/3 h-px bg-white/40" />
          <div className="absolute inset-y-0 left-1/3 w-px bg-white/40" />
          <div className="absolute inset-y-0 right-1/3 w-px bg-white/40" />
        </>
      );
    }

    return (
      <>
        <div className="absolute inset-[-15%] border-2 border-white/20 rounded-[45%]" />
        <div className="absolute inset-0">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,61.8 C38.2,61.8 38.2,0 100,0"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.25"
              fill="none"
            />
            <path
              d="M0,100 C38.2,100 38.2,38.2 100,38.2"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.25"
              fill="none"
            />
          </svg>
        </div>
      </>
    );
  }, [overlay]);

  const orientationStyles =
    orientation === "portrait" ? "h-[520px] w-[260px]" : "h-[360px] w-[640px]";

  return (
    <section className="flex flex-col gap-6 lg:w-3/5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-white/60">
            Live Composition
          </p>
          <h2 className="mt-2 text-2xl font-semibold">Adaptive Framing Grid</h2>
          <p className="mt-2 max-w-xl text-sm text-white/60">
            NovaLens tracks horizon lines, faces, and subjects to guide your
            framing in real time. Intelligent overlays adapt with subtle haptic
            pulses whenever alignment is ideal.
          </p>
        </div>
        <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs uppercase tracking-[0.24em] text-white/50 lg:flex lg:flex-col lg:items-center lg:gap-1">
          <SparklesIcon className="h-4 w-4 text-accent" />
          AI Scene
          <span className="font-semibold tracking-[0.15em] text-white">
            {detectedScene}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-white/70">
        {(["rule_of_thirds", "golden_ratio"] as CompositionOverlay[]).map(
          (mode) => (
            <button
              key={mode}
              onClick={() => {
                setOverlay(mode);
                triggerHapticPulse();
                setShowHapticPulse(true);
                setTimeout(() => setShowHapticPulse(false), 240);
              }}
              className={`rounded-full border px-4 py-2 transition ${
                overlay === mode
                  ? "border-accent/70 bg-accent/20 text-white shadow-glow"
                  : "border-white/15 bg-white/5 hover:border-white/40"
              }`}
            >
              {overlayLabels[mode]}
            </button>
          )
        )}
        <button
          onClick={() =>
            setOrientation((prev) =>
              prev === "portrait" ? "landscape" : "portrait"
            )
          }
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 hover:border-white/40"
        >
          Rotate Layout
        </button>
        <button
          onClick={() => toggleHaptics()}
          className={`rounded-full border px-4 py-2 transition ${
            hapticsEnabled
              ? "border-accent/70 bg-accent/20 text-white"
              : "border-white/15 bg-white/5 text-white/60"
          }`}
        >
          Haptics {hapticsEnabled ? "On" : "Off"}
        </button>
        <select
          value={detectedScene}
          onChange={(event) => setDetectedScene(event.target.value as any)}
          className="rounded-full border border-white/15 bg-surface/80 px-4 py-2 text-white/70"
        >
          <option value="landscape">Landscape</option>
          <option value="portrait">Portrait</option>
          <option value="macro">Macro</option>
          <option value="night">Night</option>
          <option value="action">Action</option>
          <option value="food">Food</option>
        </select>
      </div>

      <div className="relative flex justify-center py-4">
        <motion.div
          layout
          className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#101318] via-[#161b22] to-[#0d1014] p-6 shadow-2xl ${orientationStyles}`}
        >
          <div className="absolute left-6 top-6 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/60">
            <CameraIcon className="h-4 w-4" />
            {orientation.toUpperCase()} • {aspectRatio}
          </div>
          <motion.div
            className="relative flex h-full items-center justify-center rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-[#1e2533] via-[#0f1218] to-[#080b10]"
            layout
          >
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "radial-gradient(120% 120% at 80% 20%, rgba(96,199,255,0.18), transparent), radial-gradient(120% 120% at 10% 80%, rgba(142,103,255,0.2), transparent)",
                  "radial-gradient(120% 120% at 70% 30%, rgba(96,199,255,0.12), transparent), radial-gradient(120% 120% at 20% 75%, rgba(142,103,255,0.28), transparent)"
                ]
              }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
            />
            <div className="pointer-events-none absolute inset-0">{overlayLines}</div>
            <motion.div
              className="relative z-10 flex h-[55%] w-[55%] flex-col justify-end rounded-3xl bg-gradient-to-br from-[#4fb7ff]/60 via-[#6c5ce7]/50 to-[#111827] shadow-glow"
              initial={{ scale: 0.95, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="rounded-3xl bg-gradient-to-t from-[#06080c] via-transparent to-transparent p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                  Focus target
                </p>
                <p className="text-2xl font-semibold">Aurora Ridge</p>
              </div>
            </motion.div>
            <motion.div
              className="absolute right-6 top-1/3 flex flex-col gap-3 text-right"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <OverlayChip label="Horizon lock" active />
              <OverlayChip label="Subject tracked" active />
              <OverlayChip label="Light balance" />
            </motion.div>
            <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/40 px-6 py-3 text-sm uppercase tracking-[0.4em] text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Capture ready
            </div>
            <AnimatePresence>
              {showHapticPulse && (
                <motion.div
                  className="absolute inset-0 rounded-[1.75rem] border border-accent/40"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 0.9, scale: 1.05 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function OverlayChip({
  label,
  active
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.35em] ${
        active
          ? "border-accent/80 bg-accent/20 text-white shadow-glow"
          : "border-white/15 bg-white/5 text-white/50"
      }`}
    >
      {label}
    </div>
  );
}
