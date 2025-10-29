"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { filterPresets, aspectRatios } from "@/lib/filters";
import { useCameraStore } from "@/store/useCameraStore";
import type { AspectRatio, FilterType } from "@/store/useCameraStore";

const previewImage =
  "https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?auto=format&fit=crop&w=1200&q=80";

export function EditSuite() {
  const { filter, setFilter, aspectRatio, setAspectRatio } = useCameraStore();

  const selectedFilter = filterPresets[filter];
  const ratio = aspectRatios[aspectRatio];

  return (
    <section className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur xl:grid-cols-[1fr,320px] xl:p-8">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/60">
          Cinematic Auto-Editing
        </p>
        <h3 className="mt-2 text-xl font-semibold">
          Craft cinematic stories instantly
        </h3>
        <p className="mt-3 text-sm text-white/60">
          Generate cohesive edits with AI-assisted filters, color grading
          profiles, and precise aspect control. Preview your look before export
          with smooth transitions.
        </p>

        <div className="relative mt-6 flex justify-center">
          <motion.div
            layout
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/40 p-4"
            style={{
              width: aspectRatio === "2.39:1" ? "100%" : "85%"
            }}
          >
            <div
              className="relative mx-auto overflow-hidden rounded-2xl shadow-glow transition-all"
              style={{
                aspectRatio: aspectRatio === "2.39:1" ? 2.39 : 16 / 9
              }}
            >
              <Image
                src={previewImage}
                alt="Cinematic preview"
                fill
                className="object-cover"
                style={selectedFilter.css}
                priority
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 0.45 }}
              />
              <motion.div
                className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60 backdrop-blur"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                {aspectRatio}
              </motion.div>
              <motion.div
                className="absolute bottom-6 left-1/2 inline-flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs text-white/70 backdrop-blur"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                Filter: {selectedFilter.name}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Card title="Filters">
          <div className="flex flex-col gap-3">
            {(Object.keys(filterPresets) as FilterType[]).map((key) => {
              const preset = filterPresets[key];
              return (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`flex flex-col rounded-2xl border px-4 py-3 text-left transition ${
                    filter === key
                      ? "border-accent/70 bg-accent/15 text-white"
                      : "border-white/15 bg-white/5 text-white/70 hover:border-white/40"
                  }`}
                >
                  <span className="text-sm font-semibold">{preset.name}</span>
                  <span className="text-xs text-white/50">
                    {preset.description}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card title="Aspect Ratio">
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(aspectRatios) as AspectRatio[]).map((ratioKey) => (
              <button
                key={ratioKey}
                onClick={() => setAspectRatio(ratioKey)}
                className={`rounded-2xl border px-3 py-2 text-sm transition ${
                  aspectRatio === ratioKey
                    ? "border-accent/70 bg-accent/15 text-white"
                    : "border-white/15 bg-white/5 text-white/60 hover:border-white/40"
                }`}
              >
                {ratioKey}
              </button>
            ))}
          </div>
        </Card>

        <Card title="Color Grading Presets">
          <div className="flex flex-col gap-2 text-sm text-white/60">
            <PresetRow title="Highlight roll-off" value="Organic" />
            <PresetRow title="Skin tone mapping" value="Cinematic Warmth" />
            <PresetRow title="Dynamic contrast" value="+8 Intelligent" />
            <PresetRow title="Shadow recovery" value="Adaptive HDR" />
          </div>
        </Card>
      </div>
    </section>
  );
}

function Card({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">
        {title}
      </p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function PresetRow({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <span>{title}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
