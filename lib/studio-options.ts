import { DEFAULT_POINTS, DEFAULT_SPREAD, type GradientSpec } from "./gradient";

export const SIZES = [
  { id: "480p", name: "SD", width: 854, height: 480, group: "Desktop" },
  { id: "720p", name: "HD", width: 1280, height: 720, group: "Desktop" },
  { id: "1080p", name: "Full HD", width: 1920, height: 1080, group: "Desktop" },
  { id: "2k", name: "Quad HD", width: 2560, height: 1440, group: "Desktop" },
  { id: "4k", name: "4K UHD", width: 3840, height: 2160, group: "Desktop" },
  { id: "8k", name: "8K UHD", width: 7680, height: 4320, group: "Desktop" },
  { id: "square", name: "Square", width: 1080, height: 1080, group: "Social" },
  { id: "4x3", name: "Shot 4:3", width: 1600, height: 1200, group: "Social" },
  { id: "link", name: "Link preview", width: 1200, height: 630, group: "Social" },
  { id: "iphone12", name: "iPhone 12", width: 1170, height: 2532, group: "Phone" },
  { id: "iphone14", name: "iPhone 14 Pro", width: 1179, height: 2556, group: "Phone" },
  { id: "iphone15", name: "iPhone 15", width: 1179, height: 2556, group: "Phone" },
] as const;

export type SizeId = (typeof SIZES)[number]["id"];

export const getSize = (id: SizeId) =>
  SIZES.find((size) => size.id === id) ?? SIZES[2];

export const FONTS = [
  { name: "Geist", value: "var(--font-geist-sans)" },
  { name: "Inter", value: "var(--font-inter)" },
  { name: "Onest", value: "var(--font-onest)" },
  { name: "Poppins", value: "var(--font-poppins)" },
  { name: "Roboto", value: "var(--font-roboto)" },
  { name: "Verdana", value: "Verdana, sans-serif" },
];

export const TEXT_COLORS = [
  { name: "White", value: "#ffffff" },
  { name: "Black", value: "#000000" },
  { name: "Blue", value: "#0077cc" },
  { name: "Orange", value: "#ff5733" },
  { name: "Green", value: "#2ecc71" },
  { name: "Purple", value: "#9b59b6" },
];

export interface Preset extends GradientSpec {
  name: string;
}

function mesh(name: string, blobs: [string, number, number][]): Preset {
  return {
    name,
    type: "mesh",
    angle: 0,
    colors: blobs.map(([color]) => color),
    points: [
      ...blobs.map(([, x, y]) => ({ x, y })),
      ...DEFAULT_POINTS.slice(blobs.length),
    ],
    spread: DEFAULT_SPREAD,
  };
}

export const PRESET_GROUPS: { name: string; presets: Preset[] }[] = [
  {
    name: "Mesh",
    presets: [
      mesh("Aurora", [["#5ff0c0", 22, 18], ["#3b5bfd", 78, 22], ["#8a3ffc", 82, 84], ["#0b1b4d", 16, 82], ["#20a4c9", 48, 46]]),
      mesh("Sorbet", [["#ffd9b8", 16, 16], ["#ff8fa3", 80, 20], ["#ffb35c", 84, 82], ["#f4649c", 20, 84], ["#fff0dc", 50, 50]]),
      mesh("Nightfall", [["#0a0c22", 14, 16], ["#3a2f9c", 80, 14], ["#b0478f", 86, 80], ["#101538", 22, 84], ["#5a3fd6", 56, 56]]),
      mesh("Grove", [["#dff2a0", 80, 14], ["#4fae72", 24, 22], ["#0f4a43", 14, 84], ["#a9d86e", 58, 52], ["#1f7f6c", 86, 84]]),
      mesh("Coral", [["#ff7a59", 24, 24], ["#ffc48a", 82, 16], ["#c2347a", 80, 82], ["#4a1259", 14, 86], ["#ff5f6d", 54, 50]]),
      mesh("Mist", [["#f3f5f9", 20, 16], ["#c3cfe6", 82, 24], ["#dfd3ee", 78, 84], ["#a9b8d4", 18, 82], ["#f9efe9", 50, 50]]),
    ],
  },
  {
    name: "Linear",
    presets: [
      { name: "Dusk", type: "linear", angle: 135, colors: ["#241a4f", "#8a3f8f", "#f08a6c", "#fbd3a2"] },
      { name: "Fjord", type: "linear", angle: 160, colors: ["#0b2f3f", "#1f7a83", "#a8dcc9"] },
      { name: "Apricot", type: "linear", angle: 120, colors: ["#ffe6cf", "#ffb48f", "#ee7f86"] },
      { name: "Indigo", type: "linear", angle: 145, colors: ["#0c0f2c", "#3437a8", "#9aa2ff"] },
      { name: "Meadow", type: "linear", angle: 135, colors: ["#17452f", "#66a857", "#ecf0a3"] },
      { name: "Slate", type: "linear", angle: 135, colors: ["#16181d", "#4a505c", "#b9bec8"] },
    ],
  },
  {
    name: "Radial",
    presets: [
      { name: "Halo", type: "radial", angle: 0, colors: ["#fff1cf", "#ff9a5a", "#a92a4e", "#260f2b"] },
      { name: "Lagoon", type: "radial", angle: 0, colors: ["#d6fbef", "#35b5a6", "#0c3d56"] },
      { name: "Bloom", type: "radial", angle: 0, colors: ["#ffe3ef", "#e779b1", "#5a2a83"] },
      { name: "Eclipse", type: "radial", angle: 0, colors: ["#0b0b12", "#2b2350", "#d98f5c"] },
    ],
  },
  {
    name: "Conic",
    presets: [
      { name: "Prism", type: "conic", angle: 210, colors: ["#5b7cfa", "#b06bf0", "#f47aa5", "#f9c270"] },
      { name: "Vinyl", type: "conic", angle: 45, colors: ["#15161a", "#5b606b", "#1f2126", "#8a909c"] },
      { name: "Tide", type: "conic", angle: 180, colors: ["#0e3a5b", "#2aa7b8", "#d3f3e6"] },
      { name: "Ember", type: "conic", angle: 300, colors: ["#2b0d18", "#c43a31", "#ffb052"] },
    ],
  },
];
