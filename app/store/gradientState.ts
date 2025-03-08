import { create } from "zustand";

interface GradientProp {
  gradientColors: string[];
  gradientDirection: number;
  openColorPickerIndex: number | null;
  setGradientColors: (e: string[]) => void;
  setGradientDirection: (e: number) => void;
  setOpenColorPickerIndex: (e: number | null) => void;
}

export const useGradientState = create<GradientProp>((set) => ({
  gradientColors: ["#ff0000", "#0000ff"],
  gradientDirection: 90,
  openColorPickerIndex: null,
  setGradientColors: (gradientColors) => set({ gradientColors }),
  setGradientDirection: (gradientDirection) => set({ gradientDirection }),
  setOpenColorPickerIndex: (openColorPickerIndex: number | null) =>
    set({ openColorPickerIndex }),
}));
