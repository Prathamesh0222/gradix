import { create } from "zustand";

interface TextState {
  text: string;
  textOpacity: string;
  textColor: string;
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
  setText: (text: string) => void;
  setTextOpacity: (opacity: string) => void;
  setTextColor: (color: string) => void;
  setFontSize: (size: number) => void;
  setFontWeight: (weight: number) => void;
  setFontFamily: (family: string) => void;
}

export const useTextStore = create<TextState>((set) => ({
  text: "Player",
  textOpacity: "90%",
  textColor: "#ffffff",
  fontSize: 40,
  fontWeight: 400,
  fontFamily: "",
  setText: (text) => set({ text }),
  setTextColor: (textColor) => set({ textColor }),
  setFontSize: (fontSize) => set({ fontSize }),
  setFontWeight: (fontWeight) => set({ fontWeight }),
  setTextOpacity: (textOpacity) => set({ textOpacity }),
  setFontFamily: (fontFamily) => set({ fontFamily }),
}));
