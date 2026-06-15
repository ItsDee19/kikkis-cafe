import { create } from "zustand";

/**
 * Shared scroll-fill progress for the 3D hero, in [0, 1].
 *
 * The hero's pinned ScrollTrigger writes `progress` every scroll frame.
 * The R3F scene reads it transiently inside `useFrame` via
 * `useHeroProgress.getState().progress` (NO hook subscription → no React
 * re-render per frame). The 2D overlay subscribes with boolean selectors
 * (e.g. `s => s.progress >= 0.4`) so it only re-renders at threshold crossings.
 */
interface HeroProgressState {
  progress: number;
  setProgress: (p: number) => void;
}

export const useHeroProgress = create<HeroProgressState>((set) => ({
  progress: 0,
  setProgress: (p) => set({ progress: p }),
}));
