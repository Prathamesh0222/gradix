import { averageColor, hexDigits } from "./gradient";
import { loadImage } from "./load-image";
import { oklchToHex, rgbToOklch, type Oklch } from "./oklch";

export interface MatchedPalette {
  name: string;
  colors: string[];
}

const SAMPLE_SIZE = 128;
const BIN_DEGREES = 10;
const BIN_COUNT = 360 / BIN_DEGREES;
const MIN_CHROMA = 0.05;
const MIN_COLORFUL_SHARE = 0.004;
const MIN_PEAK_STRENGTH = 0.08;
const MIN_HUE_GAP = 35;
const MAX_ACCENTS = 3;

export async function matchPalettes(src: string) {
  const image = await loadImage(src);
  const scale = Math.min(
    1,
    SAMPLE_SIZE / Math.max(image.naturalWidth, image.naturalHeight),
  );
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const ctx = new OffscreenCanvas(width, height).getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, width, height);
  return createPalettes(
    findAccents(ctx.getImageData(0, 0, width, height).data),
  );
}

const hueDistance = (a: number, b: number) =>
  Math.abs(((a - b + 540) % 360) - 180);

function findAccents(pixels: Uint8ClampedArray): Oklch[] {
  const colorful: Oklch[] = [];
  const bins = new Array<number>(BIN_COUNT).fill(0);
  let visible = 0;

  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    visible += 1;
    const color = rgbToOklch(pixels[i], pixels[i + 1], pixels[i + 2]);
    if (color.c < MIN_CHROMA) continue;
    colorful.push(color);
    bins[Math.floor(color.h / BIN_DEGREES) % BIN_COUNT] += color.c;
  }
  if (colorful.length < visible * MIN_COLORFUL_SHARE || visible === 0)
    return [];

  const peaks = bins
    .map((value, i) => ({
      hue: (i + 0.5) * BIN_DEGREES,
      strength:
        value * 2 +
        bins[(i + 1) % BIN_COUNT] +
        bins[(i + BIN_COUNT - 1) % BIN_COUNT],
    }))
    .sort((a, b) => b.strength - a.strength);

  const hues: number[] = [];
  for (const { hue, strength } of peaks) {
    const isStrong = strength >= peaks[0].strength * MIN_PEAK_STRENGTH;
    const isDistinct = hues.every((h) => hueDistance(h, hue) >= MIN_HUE_GAP);
    if (isStrong && isDistinct) hues.push(hue);
    if (hues.length === MAX_ACCENTS) break;
  }
  return hues.map((hue) =>
    averageAround(
      colorful.filter(({ h }) => hueDistance(h, hue) <= BIN_DEGREES * 1.5),
    ),
  );
}

function averageAround(colors: Oklch[]): Oklch {
  let weight = 0;
  let l = 0;
  let c = 0;
  let x = 0;
  let y = 0;
  for (const color of colors) {
    const radians = (color.h * Math.PI) / 180;
    weight += color.c;
    l += color.l * color.c;
    c += color.c * color.c;
    x += Math.cos(radians) * color.c;
    y += Math.sin(radians) * color.c;
  }
  const degrees = (Math.atan2(y, x) * 180) / Math.PI;
  return { l: l / weight, c: c / weight, h: (degrees + 360) % 360 };
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function createPalettes(accents: Oklch[]): MatchedPalette[] {
  const isGrey = accents.length === 0;
  const first = accents[0] ?? { l: 0.6, c: 0.015, h: 264 };
  const second = accents[1] ?? { ...first, h: first.h + 28 };
  const third = accents[2] ?? { ...first, h: first.h - 28 };
  const slots = [first, second, third, first, second];

  const build = (
    name: string,
    recipe: (color: Oklch, slot: number) => { l: number; c: number },
  ): MatchedPalette => ({
    name,
    colors: slots.map((color, slot) => {
      const { l, c } = recipe(color, slot);
      return oklchToHex({ l, c: isGrey ? first.c : c, h: (color.h + 360) % 360 });
    }),
  });

  const vividShift = [0, 0, 0, -0.2, 0.1];
  const softLightness = [0.92, 0.87, 0.9, 0.83, 0.95];
  const deepLightness = [0.34, 0.4, 0.28, 0.2, 0.46];

  return [
    build("Vivid", ({ l, c }, slot) => ({
      l: clamp(l, 0.5, 0.8) + vividShift[slot],
      c: clamp(c, 0.1, 0.24),
    })),
    build("Soft", ({ c }, slot) => ({
      l: softLightness[slot],
      c: clamp(c * 0.45, 0.04, 0.09),
    })),
    build("Deep", ({ c }, slot) => ({
      l: deepLightness[slot],
      c: clamp(c * 0.7, 0.06, 0.14),
    })),
  ];
}

function luminance(color: string) {
  const digits = hexDigits(color);
  const [r, g, b] = [0, 2, 4].map((start) => {
    const value = parseInt(digits.slice(start, start + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const MIN_TEXT_CONTRAST = 3;
const DARK_TEXT = "#16181d";
const LIGHT_TEXT = "#ffffff";

export function getReadableTextColor(current: string, colors: string[]) {
  const background = averageColor(colors);
  if (contrast(current, background) >= MIN_TEXT_CONTRAST) return current;
  return contrast(LIGHT_TEXT, background) >= MIN_TEXT_CONTRAST
    ? LIGHT_TEXT
    : DARK_TEXT;
}
