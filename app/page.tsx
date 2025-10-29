'use client';

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useCameraStore } from "@/store/useCameraStore";
import { Header } from "@/components/Header";
import { CameraPreview } from "@/components/CameraPreview";
import { ProModePanel } from "@/components/ProModePanel";
import { EditSuite } from "@/components/EditSuite";
import { AccessibilityPanel } from "@/components/AccessibilityPanel";
import { VideoControls } from "@/components/VideoControls";
import { LayoutCustomizer } from "@/components/LayoutCustomizer";

export default function Page() {
  const { fontScale, highContrast } = useCameraStore((state) => ({
    fontScale: state.fontScale,
    highContrast: state.highContrast
  }));

  useEffect(() => {
    document.body.style.setProperty("--font-scale", fontScale.toString());
  }, [fontScale]);

  useEffect(() => {
    document.body.classList.toggle("high-contrast", highContrast);
  }, [highContrast]);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <BackgroundOrbs />
      <section className="relative z-10 mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 md:gap-20 md:px-10 lg:px-0">
        <Header />
        <div className="flex flex-col gap-12 lg:flex-row">
          <CameraPreview />
          <div className="flex flex-1 flex-col gap-8">
            <ProModePanel />
            <LayoutCustomizer />
          </div>
        </div>
        <EditSuite />
        <VideoControls />
        <AccessibilityPanel />
        <footer className="mt-10 flex flex-col gap-2 text-center text-xs text-white/50">
          <span>NovaLens Studio • Guided by real-time AI for mobile creators.</span>
          <span>Designed for deploy on web, ready for integration with native camera APIs.</span>
        </footer>
      </section>
    </main>
  );
}

function BackgroundOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-accent/20 blur-[140px]"
        animate={{
          y: [0, 40, 0],
          opacity: [0.45, 0.7, 0.45]
        }}
        transition={{ duration: 18, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-0 top-40 h-[420px] w-[420px] rounded-full bg-[#6c5ce7]/20 blur-[140px]"
        animate={{
          y: [0, -30, 0],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{ duration: 20, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#34d399]/10 blur-[140px]"
        animate={{
          y: [0, 20, 0],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 16, repeat: Infinity }}
      />
    </div>
  );
}
