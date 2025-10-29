"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { useCameraStore } from "@/store/useCameraStore";

const voiceCommands = [
  { key: "Capture", action: "Trigger shutter with AI-guided timing." },
  { key: "Stabilize", action: "Enable cinematic stabilization instantly." },
  { key: "Level", action: "Activate tilt horizon correction overlays." },
  { key: "Pro Tips", action: "Hear contextual scene recommendations." }
];

export function AccessibilityPanel() {
  const {
    voiceControl,
    toggleVoiceControl,
    fontScale,
    setFontScale,
    highContrast,
    toggleHighContrast
  } = useCameraStore();

  const fontDescription = useMemo(() => {
    if (fontScale >= 1.3) return "Large interface text";
    if (fontScale <= 0.9) return "Compact typography";
    return "Balanced readability";
  }, [fontScale]);

  return (
    <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur xl:grid-cols-2 xl:p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/60">
          Accessibility
        </p>
        <h3 className="mt-2 text-xl font-semibold">
          Controls that adapt to every creator
        </h3>
        <p className="mt-3 text-sm text-white/60">
          Voice-first navigation, responsive typography, and contrast-aware
          palettes ensure NovaLens feels natural across every viewing condition.
        </p>

        <div className="mt-6 space-y-4">
          <ToggleRow
            title="Voice Commands"
            active={voiceControl}
            onToggle={toggleVoiceControl}
            description="Hands-free capture, menus, and pro adjustments."
          />
          <ToggleRow
            title="High Contrast"
            active={highContrast}
            onToggle={toggleHighContrast}
            description="Enhanced luminance mapping for sunlight use."
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">
              Font Scale
            </p>
            <span className="text-sm text-white/50">{fontDescription}</span>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={() => setFontScale(Math.max(0.8, fontScale - 0.1))}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70"
            >
              A-
            </button>
            <motion.div
              className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="absolute left-0 top-0 h-full bg-accent"
                initial={false}
                animate={{ width: `${(fontScale - 0.8) / 0.7 * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
              />
            </motion.div>
            <button
              onClick={() => setFontScale(Math.min(1.5, fontScale + 0.1))}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/70"
            >
              A+
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">
            Voice Shortcuts
          </p>
          <div className="mt-4 space-y-3 text-sm text-white/70">
            {voiceCommands.map((command) => (
              <motion.div
                key={command.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
              >
                <span className="font-medium text-white">{command.key}</span>
                <span className="text-right text-white/60">
                  {command.action}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ToggleRow({
  title,
  description,
  active,
  onToggle
}: {
  title: string;
  description: string;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-black/30 px-5 py-4">
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-white/60">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={`relative h-9 w-16 rounded-full border transition ${
          active
            ? "border-accent/60 bg-accent/30"
            : "border-white/15 bg-white/5"
        }`}
      >
        <motion.span
          className="absolute top-1/2 h-7 w-7 -translate-y-1/2 rounded-full bg-white shadow-lg"
          animate={{ x: active ? 44 : 8 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </button>
    </div>
  );
}
