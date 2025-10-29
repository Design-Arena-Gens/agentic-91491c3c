"use client";

import { motion } from "framer-motion";
import {
  type ButtonLayout,
  useCameraStore
} from "@/store/useCameraStore";

const layouts: Array<{
  id: ButtonLayout;
  name: string;
  description: string;
  badges: string[];
}> = [
  {
    id: "classic",
    name: "Classic Grid",
    description: "Familiar placement with enhanced reachability.",
    badges: ["Balanced", "Default"]
  },
  {
    id: "pro",
    name: "Pro Operator",
    description: "Dedicated rails with quick access toggles.",
    badges: ["Advanced", "Multi-camera"]
  },
  {
    id: "minimal",
    name: "Minimal Focus",
    description: "Decluttered UI that emphasizes composition.",
    badges: ["Zen", "Battery saver"]
  }
];

export function LayoutCustomizer() {
  const { buttonLayout, setButtonLayout } = useCameraStore();

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur lg:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">
            Customizable Controls
          </p>
          <h3 className="mt-2 text-xl font-semibold">Adapt layouts to your grip</h3>
          <p className="mt-3 text-sm text-white/60">
            Rearrange capture controls, exposure wheels, and guidance panels for
            thumb reach and preferred handedness. NovaLens syncs your layout
            profiles across devices.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/30 p-4 text-xs text-white/60">
          Saved presets • Handoff ready
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {layouts.map((layout) => (
          <button
            key={layout.id}
            onClick={() => setButtonLayout(layout.id)}
            className={`relative overflow-hidden rounded-3xl border p-6 text-left transition ${
              buttonLayout === layout.id
                ? "border-accent/70 bg-accent/15 text-white shadow-glow"
                : "border-white/15 bg-white/5 text-white/70 hover:border-white/40"
            }`}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">{layout.name}</span>
                {buttonLayout === layout.id && (
                  <motion.span
                    layoutId="layoutIndicator"
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em]"
                  >
                    Active
                  </motion.span>
                )}
              </div>
              <p className="text-sm">{layout.description}</p>
              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.3em]">
                {layout.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <motion.div
              className="absolute inset-x-4 bottom-4 flex h-10 items-center justify-between rounded-full border border-white/10 bg-black/20 px-4 text-xs uppercase tracking-[0.3em]"
              initial={{ opacity: 0.4 }}
              animate={{ opacity: buttonLayout === layout.id ? 1 : 0.65 }}
            >
              <span>Capture</span>
              <span>Stabilize</span>
              <span>Focus</span>
            </motion.div>
          </button>
        ))}
      </div>
    </section>
  );
}
