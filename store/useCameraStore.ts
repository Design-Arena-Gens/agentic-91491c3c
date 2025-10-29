'use client';

import { create } from 'zustand';

export type CompositionOverlay = 'rule_of_thirds' | 'golden_ratio';

export type SceneType =
  | 'landscape'
  | 'portrait'
  | 'macro'
  | 'night'
  | 'action'
  | 'food';

export type FilterType = 'neutral' | 'tealOrange' | 'noir' | 'vibrant' | 'film';

export type AspectRatio = '16:9' | '2.39:1' | '1:1';

export type ButtonLayout = 'classic' | 'pro' | 'minimal';

interface CameraState {
  overlay: CompositionOverlay;
  setOverlay: (overlay: CompositionOverlay) => void;
  hapticsEnabled: boolean;
  toggleHaptics: () => void;
  lastHapticPulse: number;
  triggerHapticPulse: () => void;
  detectedScene: SceneType;
  setDetectedScene: (scene: SceneType) => void;
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (ratio: AspectRatio) => void;
  buttonLayout: ButtonLayout;
  setButtonLayout: (layout: ButtonLayout) => void;
  fontScale: number;
  setFontScale: (scale: number) => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  voiceControl: boolean;
  toggleVoiceControl: () => void;
  stabilization: 'standard' | 'cinematic' | 'off';
  setStabilization: (mode: 'standard' | 'cinematic' | 'off') => void;
}

export const useCameraStore = create<CameraState>((set) => ({
  overlay: 'rule_of_thirds',
  setOverlay: (overlay) => set({ overlay }),
  hapticsEnabled: true,
  toggleHaptics: () =>
    set((state) => ({ hapticsEnabled: !state.hapticsEnabled })),
  lastHapticPulse: Date.now(),
  triggerHapticPulse: () => set({ lastHapticPulse: Date.now() }),
  detectedScene: 'landscape',
  setDetectedScene: (detectedScene) => set({ detectedScene }),
  filter: 'neutral',
  setFilter: (filter) => set({ filter }),
  aspectRatio: '16:9',
  setAspectRatio: (aspectRatio) => set({ aspectRatio }),
  buttonLayout: 'classic',
  setButtonLayout: (buttonLayout) => set({ buttonLayout }),
  fontScale: 1,
  setFontScale: (fontScale) => set({ fontScale }),
  highContrast: false,
  toggleHighContrast: () =>
    set((state) => ({ highContrast: !state.highContrast })),
  voiceControl: false,
  toggleVoiceControl: () =>
    set((state) => ({ voiceControl: !state.voiceControl })),
  stabilization: 'cinematic',
  setStabilization: (stabilization) => set({ stabilization })
}));
