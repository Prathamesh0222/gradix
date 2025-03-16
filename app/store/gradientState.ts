import { create } from "zustand";

interface GradientProp {
  gradientColors: string[];
  gradientDirection: number;
  gradientType: "linear" | "radial";
  openColorPickerIndex: number | null;
  setGradientColors: (e: string[]) => void;
  setGradientDirection: (e: number) => void;
  setGradientType: (e: "linear" | "radial") => void;
  setOpenColorPickerIndex: (e: number | null) => void;
}

export const useGradientState = create<GradientProp>((set) => ({
  gradientColors: ["#ff0000", "#0000ff"],
  gradientDirection: 90,
  gradientType: "linear",
  openColorPickerIndex: null,
  setGradientColors: (gradientColors) => set({ gradientColors }),
  setGradientDirection: (gradientDirection) => set({ gradientDirection }),
  setGradientType: (gradientType) => set({ gradientType }),
  setOpenColorPickerIndex: (openColorPickerIndex: number | null) =>
    set({ openColorPickerIndex }),
}));
