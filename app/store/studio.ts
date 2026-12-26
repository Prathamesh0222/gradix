import { create } from "zustand";
import { DEFAULT_FRAME, type FrameSettings } from "@/lib/frame";
import {
  DEFAULT_POINTS,
  DEFAULT_SPREAD,
  type GradientSpec,
  type Point,
} from "@/lib/gradient";
import { FONTS, PRESET_GROUPS, type SizeId } from "@/lib/studio-options";

export type Tab = "gradient" | "frame" | "text";

export interface Design extends GradientSpec, FrameSettings {
  points: Point[];
  spread: number;
  grain: number;
  sizeId: SizeId;
  text: string;
  textColor: string;
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
  textOpacity: number;
  textX: number;
  textY: number;
}

interface StudioState {
  design: Design;
  past: Design[];
  future: Design[];
  tab: Tab;
  notice: string;
  isReady: boolean;
  setTab: (tab: Tab) => void;
  setNotice: (notice: string) => void;
  restore: (saved: Design | null) => void;
  update: (patch: Partial<Design>) => void;
  beginGesture: () => void;
  endGesture: () => void;
  undo: () => void;
  redo: () => void;
}

const HISTORY_LIMIT = 100;
const MERGE_WINDOW_MS = 600;

let lastFields = "";
let lastUpdateAt = 0;
let isGesturing = false;

const {
  type,
  angle,
  colors,
  points = DEFAULT_POINTS,
  spread = DEFAULT_SPREAD,
} = PRESET_GROUPS[0].presets[0];

export const DEFAULT_DESIGN: Design = {
  type,
  angle,
  colors,
  points,
  spread,
  grain: 0,
  sizeId: "1080p",
  text: "Gradix",
  textColor: "#ffffff",
  fontSize: 14,
  fontWeight: 500,
  fontFamily: FONTS[0].value,
  textOpacity: 90,
  textX: 50,
  textY: 50,
  ...DEFAULT_FRAME,
};

export const useStudio = create<StudioState>((set) => ({
  design: DEFAULT_DESIGN,
  past: [],
  future: [],
  tab: "gradient",
  notice: "",
  isReady: false,

  setTab: (tab) => set({ tab }),
  setNotice: (notice) => set({ notice }),

  restore: (saved) =>
    set(({ past }) =>
      saved && past.length === 0
        ? { design: saved, isReady: true }
        : { isReady: true },
    ),

  update: (patch) => {
    const fields = Object.keys(patch).sort().join();
    const now = Date.now();
    const merge =
      fields === lastFields &&
      (isGesturing || now - lastUpdateAt < MERGE_WINDOW_MS);
    lastFields = fields;
    lastUpdateAt = now;

    set(({ design, past }) => ({
      design: { ...design, ...patch },
      past: merge ? past : [...past, design].slice(-HISTORY_LIMIT),
      future: [],
    }));
  },

  beginGesture: () => {
    isGesturing = true;
    lastFields = "";
  },

  endGesture: () => {
    isGesturing = false;
    lastFields = "";
  },

  undo: () => {
    lastFields = "";
    set(({ design, past, future }) =>
      past.length === 0
        ? {}
        : {
            design: past[past.length - 1],
            past: past.slice(0, -1),
            future: [design, ...future],
          },
    );
  },

  redo: () => {
    lastFields = "";
    set(({ design, past, future }) =>
      future.length === 0
        ? {}
        : {
            design: future[0],
            past: [...past, design],
            future: future.slice(1),
          },
    );
  },
}));
