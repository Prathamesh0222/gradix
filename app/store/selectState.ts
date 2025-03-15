import { create } from "zustand";

interface ContentTypes {
  type: "Gradient" | "Text" | "Export";
  setSelectType: (type: "Gradient" | "Text" | "Export") => void;
}

export const useSelectState = create<ContentTypes>((set) => ({
  type: "Text",
  setSelectType: (type) => set({ type }),
}));
