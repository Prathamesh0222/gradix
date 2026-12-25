import { create } from "zustand";
import {
  DEFAULT_POINTS,
  DEFAULT_SPREAD,
  type GradientSpec,
  type Point,
} from "@/lib/gradient";
import { FONTS, PRESET_GROUPS, type SizeId } from "@/lib/studio-options";

export interface Design extends GradientSpec {
  points: Point[];
  spread: number;
  sizeId: SizeId;
  text: string;
  textColor: string;
  fontSize: number;
  fontWeight: number;
  fontFamily: string;
  textOpacity: number;
}

interface StudioState {
  design: Design;
  past: Design[];
  future: Design[];
  update: (patch: Partial<Design>) => void;
  undo: () => void;
  redo: () => void;
}

const HISTORY_LIMIT = 100;
const MERGE_WINDOW_MS = 600;

let lastFields = "";
let lastUpdateAt = 0;

const {
  type,
  angle,
  colors,
  points = DEFAULT_POINTS,
  spread = DEFAULT_SPREAD,
} = PRESET_GROUPS[0].presets[0];

export const useStudio = create<StudioState>((set) => ({
  design: {
    type,
    angle,
    colors,
    points,
    spread,
    sizeId: "1080p",
    text: "Gradix",
    textColor: "#ffffff",
    fontSize: 14,
    fontWeight: 500,
    fontFamily: FONTS[0].value,
    textOpacity: 90,
  },
  past: [],
  future: [],

  update: (patch) => {
    const fields = Object.keys(patch).sort().join();
    const now = Date.now();
    const merge = fields === lastFields && now - lastUpdateAt < MERGE_WINDOW_MS;
    lastFields = fields;
    lastUpdateAt = now;

    set(({ design, past }) => ({
      design: { ...design, ...patch },
      past: merge ? past : [...past, design].slice(-HISTORY_LIMIT),
      future: [],
    }));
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
