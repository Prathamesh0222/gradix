const TILE_SIZE = 256;
const STRENGTH = 0.22;
const REFERENCE_SIDE = 1080;
const SEED = 7;

let tile: HTMLCanvasElement | undefined;
let tileUrl: string | undefined;

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 2 ** 32;
  };
}

function getTile() {
  if (tile) return tile;
  const canvas = document.createElement("canvas");
  canvas.width = TILE_SIZE;
  canvas.height = TILE_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  const random = createRandom(SEED);
  const pixels = ctx.createImageData(TILE_SIZE, TILE_SIZE);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const noise =
      Math.sqrt(-2 * Math.log(1 - random())) *
      Math.cos(2 * Math.PI * random());
    pixels.data.fill(noise > 0 ? 255 : 0, i, i + 3);
    pixels.data[i + 3] = Math.abs(noise) * STRENGTH * 255;
  }
  ctx.putImageData(pixels, 0, 0);
  tile = canvas;
  return canvas;
}

const getGrainScale = (width: number, height: number) =>
  Math.max(1, Math.round(Math.min(width, height) / REFERENCE_SIDE));

export function getGrainStyle(grain: number, width: number, height: number) {
  tileUrl ??= getTile().toDataURL();
  return {
    backgroundImage: `url(${tileUrl})`,
    backgroundSize: TILE_SIZE * getGrainScale(width, height),
    opacity: grain / 100,
  };
}

export function drawGrain(
  ctx: OffscreenCanvasRenderingContext2D,
  grain: number,
  width: number,
  height: number,
) {
  const pattern = ctx.createPattern(getTile(), "repeat");
  if (!pattern) throw new Error("Grain could not be drawn");
  const scale = getGrainScale(width, height);
  ctx.save();
  ctx.globalAlpha = grain / 100;
  ctx.fillStyle = pattern;
  ctx.scale(scale, scale);
  ctx.fillRect(0, 0, width / scale, height / scale);
  ctx.restore();
}
