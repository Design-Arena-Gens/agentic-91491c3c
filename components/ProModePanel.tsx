"use client";

import { useCameraStore } from "@/store/useCameraStore";
import { scenePresets } from "@/lib/scenePresets";
import { motion } from "framer-motion";

export function ProModePanel() {
  const { detectedScene, setDetectedScene } = useCameraStore();
  const preset = scenePresets[detectedScene];

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">
            Pro Mode
          </p>
          <h3 className="mt-2 text-xl font-semibold">
            Intelligent setting suggestions
          </h3>
        </div>
        <select
          value={detectedScene}
          onChange={(event) => setDetectedScene(event.target.value as any)}
          className="rounded-full border border-white/15 bg-surface/80 px-4 py-2 text-sm text-white/70"
        >
          {Object.keys(scenePresets).map((key) => (
            <option key={key} value={key} className="bg-surface text-white">
              {key}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-4 text-sm text-white/60">{preset.description}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ProMetric label="ISO" value={preset.iso} />
        <ProMetric label="Aperture" value={preset.aperture} />
        <ProMetric label="Shutter" value={preset.shutter} />
        <ProMetric label="White Balance" value={preset.whiteBalance} />
      </div>

      <div className="mt-6 space-y-3">
        {preset.tips.map((tip) => (
          <motion.div
            key={tip}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            {tip}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ProMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 px-4 py-5">
      <p className="text-xs uppercase tracking-[0.35em] text-white/60">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}
