"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCameraStore } from "@/store/useCameraStore";

const stabilizationMap = {
  off: "Pure handheld motion, no stabilization.",
  standard: "Balanced handheld capture with horizon leveling.",
  cinematic: "Gimbal-like smoothing with subject lock."
} as const;

export function VideoControls() {
  const { stabilization, setStabilization, buttonLayout } = useCameraStore();
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [audioLevels, setAudioLevels] = useState<number[]>(() =>
    Array.from({ length: 16 }, () => 0.15)
  );

  useEffect(() => {
    if (!isRecording) return;

    const timerInterval = setInterval(() => {
      setTimer((previous) => previous + 1);
    }, 1000);

    const audioInterval = setInterval(() => {
      setAudioLevels((prev) =>
        prev.map(() => Math.random() * 0.8 + Math.random() * 0.2)
      );
    }, 120);

    return () => {
      clearInterval(timerInterval);
      clearInterval(audioInterval);
    };
  }, [isRecording]);

  useEffect(() => {
    if (!isRecording) {
      setTimer(0);
      setAudioLevels((prev) => prev.map(() => 0.15));
    }
  }, [isRecording]);

  const layoutPreset = useMemo(() => {
    switch (buttonLayout) {
      case "minimal":
        return ["Capture", "Modes"];
      case "pro":
        return ["Capture", "Stabilize", "Focus", "Waveform"];
      default:
        return ["Capture", "Filter", "Modes", "Focus"];
    }
  }, [buttonLayout]);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-white/60">
            Video Engine
          </p>
          <h3 className="mt-2 text-xl font-semibold">
            Seamless recording and stabilization
          </h3>
          <p className="mt-3 max-w-xl text-sm text-white/60">
            Monitor audio levels in real time, toggle cinematic stabilization,
            and access the controls you need through customizable layouts.
          </p>
        </div>
        <div className="flex gap-3 text-xs text-white/60">
          <ControlBadge label="4K/60" />
          <ControlBadge label="10-bit Log" />
          <ControlBadge label="Dual Mic" />
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr),minmax(0,1fr)]">
        <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-black/30 p-6">
          <div className="flex items-center justify-between">
            <RecordingStatus isRecording={isRecording} timer={timer} />
            <button
              onClick={() => setIsRecording((prev) => !prev)}
              className={`relative flex h-16 w-16 items-center justify-center rounded-full transition ${
                isRecording
                  ? "bg-red-500 shadow-[0_0_25px_rgba(248,113,113,0.45)]"
                  : "border border-white/20 bg-white/10"
              }`}
            >
              <span
                className={`block rounded-lg bg-white transition ${
                  isRecording ? "h-6 w-6" : "h-14 w-14 rounded-full"
                }`}
              />
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
              <p className="text-xs uppercase tracking-[0.35em] text-white/50">
                Stabilization
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-sm">
                {(["off", "standard", "cinematic"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setStabilization(mode)}
                    className={`rounded-full border px-3 py-2 capitalize transition ${
                      stabilization === mode
                        ? "border-accent/70 bg-accent/20 text-white"
                        : "border-white/15 bg-white/5 text-white/60 hover:border-white/40"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/50">
                {stabilizationMap[stabilization]}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/60">
              <p className="text-xs uppercase tracking-[0.35em] text-white/50">
                Layout
              </p>
              <div className="mt-3 inline-flex gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/50">
                {layoutPreset.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <p className="mt-3 text-xs text-white/50">
                Buttons reposition to suit your ergonomics.
              </p>
            </div>
          </div>
          <AudioVisualizer levels={audioLevels} />
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
          <p className="text-xs uppercase tracking-[0.35em] text-white/50">
            Layout Preview
          </p>
          <div className="mt-4 grid gap-3 text-sm text-white/60">
            <LayoutRow label="Capture button" value="Bottom center" />
            <LayoutRow label="Secondary controls" value="Floating right rail" />
            <LayoutRow label="Exposure dial" value="Adaptive slider" />
            <LayoutRow label="Audio meters" value="Horizontal waveform" />
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/50">
            Seamlessly switch layouts during shoots. NovaLens stores personal
            ergonomics profiles and syncs them across devices.
          </div>

          <AnimatePresence>
            {isRecording && (
              <motion.div
                className="mt-5 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                Cinematic stabilization engaged — expect up to 1.5 stops of roll
                compensation.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function RecordingStatus({
  isRecording,
  timer
}: {
  isRecording: boolean;
  timer: number;
}) {
  const minutes = Math.floor(timer / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timer % 60).toString().padStart(2, "0");

  return (
    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/40 px-5 py-2 text-sm text-white/70">
      <span
        className={`h-2 w-2 rounded-full ${
          isRecording ? "bg-red-400 animate-ping" : "bg-white/40"
        }`}
      />
      <span className="font-semibold tracking-[0.25em] text-white">
        {minutes}:{seconds}
      </span>
      <span>ProRes 422 HQ</span>
    </div>
  );
}

function AudioVisualizer({ levels }: { levels: number[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.35em] text-white/50">
        Audio Levels
      </p>
      <div className="mt-4 flex h-24 items-end gap-[3px] rounded-xl bg-black/40 p-3">
        {levels.map((level, index) => (
          <motion.span
            key={index}
            className="w-[8px] rounded-full bg-gradient-to-t from-[#34d399] via-[#4fb7ff] to-[#a855f7]"
            animate={{ height: `${Math.min(level * 100, 100)}%` }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 12,
              mass: 0.4
            }}
          />
        ))}
      </div>
    </div>
  );
}

function ControlBadge({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1">
      {label}
    </span>
  );
}

function LayoutRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs">
      <span className="text-white/60">{label}</span>
      <span className="text-white">{value}</span>
    </div>
  );
}
