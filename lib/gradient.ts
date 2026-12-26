export type GradientType = "mesh" | "linear" | "radial" | "conic";

export interface Point {
  x: number;
  y: number;
}

export interface GradientSpec {
  type: GradientType;
  angle: number;
  colors: string[];
  points?: Point[];
  spread?: number;
}

export const MIN_COLORS = 2;
export const MAX_COLORS = 8;
export const DEFAULT_SPREAD = 75;

export const DEFAULT_POINTS: Point[] = [
  { x: 15, y: 20 },
  { x: 82, y: 18 },
  { x: 78, y: 82 },
  { x: 20, y: 80 },
  { x: 50, y: 48 },
  { x: 50, y: 8 },
  { x: 95, y: 50 },
  { x: 5, y: 50 },
];

const MESH_FADE = [
  { offset: 0, opacity: 1 },
  { offset: 0.25, opacity: 0.84 },
  { offset: 0.5, opacity: 0.5 },
  { offset: 0.75, opacity: 0.16 },
  { offset: 1, opacity: 0 },
];

export function hexDigits(color: string) {
  const digits = color.slice(1);
  return digits.length === 3 ? digits.replace(/./g, "$&$&") : digits;
}

export const toHexByte = (value: number) =>
  Math.round(value).toString(16).padStart(2, "0");

export function averageColor(colors: string[]) {
  const channel = (start: number) =>
    colors.reduce(
      (sum, color) =>
        sum + parseInt(hexDigits(color).slice(start, start + 2), 16),
      0
    ) / colors.length;
  return `#${[0, 2, 4].map((start) => toHexByte(channel(start))).join("")}`;
}

export function getMesh({ colors, points, spread = DEFAULT_SPREAD }: GradientSpec) {
  return {
    base: averageColor(colors),
    layers: colors.map((color, i) => ({
      ...(points?.[i] ?? DEFAULT_POINTS[i]),
      radius: spread,
      stops: MESH_FADE.map(({ offset, opacity }) => ({
        offset,
        color: `#${hexDigits(color)}${toHexByte(opacity * 255)}`,
      })),
    })),
  };
}

interface MeshColors {
  colors: string[];
  points: Point[];
}

export function addColor(
  { colors, points }: MeshColors,
  color: string,
  point = points[colors.length]
): MeshColors {
  return {
    colors: [...colors, color],
    points: points.with(colors.length, point),
  };
}

export function removeColor(
  { colors, points }: MeshColors,
  index: number
): MeshColors {
  return {
    colors: colors.toSpliced(index, 1),
    points: [...points.toSpliced(index, 1), points[index]],
  };
}

export function randomPoints(): Point[] {
  const nudge = (value: number) =>
    Math.round(Math.min(98, Math.max(2, value + (Math.random() - 0.5) * 30)));
  return DEFAULT_POINTS.map((point) => ({ point, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(({ point }) => ({ x: nudge(point.x), y: nudge(point.y) }));
}

export function gradientToCss(gradient: GradientSpec) {
  const { type, angle, colors } = gradient;
  if (type === "mesh") {
    const { base, layers } = getMesh(gradient);
    const blobs = layers.map(({ x, y, radius, stops }) => {
      const list = stops.map((stop) => `${stop.color} ${stop.offset * 100}%`);
      return `radial-gradient(${radius}% ${radius}% at ${x}% ${y}%, ${list.join(", ")})`;
    });
    return [...blobs, base].join(", ");
  }

  const stops = colors.join(", ");
  if (type === "radial") return `radial-gradient(circle, ${stops})`;
  if (type === "conic")
    return `conic-gradient(from ${angle}deg, ${stops}, ${colors[0]})`;
  return `linear-gradient(${angle}deg, ${stops})`;
}

function hslToHex(h: number, s: number, l: number) {
  const a = s * Math.min(l, 1 - l);
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return toHexByte(value * 255);
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

export function randomPalette(count: number) {
  const hue = Math.random() * 360;
  const spread = 60 + Math.random() * 90;
  return Array.from({ length: count }, (_, i) => {
    const t = count > 1 ? i / (count - 1) : 0;
    return hslToHex((hue + spread * t) % 360, 0.75, 0.28 + 0.46 * t);
  });
}
