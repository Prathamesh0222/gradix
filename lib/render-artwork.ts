import type { Design } from "@/app/store/studio";
import { getFrame } from "./frame";
import { getMesh, type GradientSpec } from "./gradient";
import { drawGrain } from "./grain";
import { loadImage } from "./load-image";
import { drawFrame } from "./render-frame";

export async function renderArtwork(
  preview: HTMLElement,
  design: Design,
  width: number,
  height: number,
): Promise<Blob> {
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  if (design.type === "mesh") {
    drawMesh(ctx, design, width, height);
  } else {
    ctx.fillStyle = createGradient(ctx, design, width, height);
    ctx.fillRect(0, 0, width, height);
  }

  if (design.grain > 0) drawGrain(ctx, design.grain, width, height);

  if (design.image) {
    const image = await loadImage(design.image.src);
    const frame = getFrame(design, design.image, width, height);
    drawFrame(ctx, image, frame, design);
  }

  const textElement = preview.querySelector("p");
  if (textElement && design.text.trim()) {
    const { fontFamily, fontSize, fontWeight } = getComputedStyle(textElement);
    const font = `${fontWeight} ${fontSize} ${fontFamily}`;
    await document.fonts.load(font, design.text);

    ctx.font = font;
    ctx.fillStyle = design.textColor;
    ctx.globalAlpha = design.textOpacity / 100;
    const ascent = ctx.measureText(design.text).fontBoundingBoxAscent;
    for (const line of readLines(textElement, preview, width)) {
      ctx.fillText(line.text, line.left, line.top + ascent);
    }
  }

  return canvas.convertToBlob();
}

function drawMesh(
  ctx: OffscreenCanvasRenderingContext2D,
  gradient: GradientSpec,
  width: number,
  height: number
) {
  const { base, layers } = getMesh(gradient);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  for (const { x, y, radius, stops } of layers.toReversed()) {
    const circle = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    stops.forEach(({ offset, color }) => circle.addColorStop(offset, color));

    ctx.save();
    ctx.translate((x / 100) * width, (y / 100) * height);
    ctx.scale((radius / 100) * width, (radius / 100) * height);
    ctx.fillStyle = circle;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
}

function createGradient(
  ctx: OffscreenCanvasRenderingContext2D,
  { type, angle, colors }: GradientSpec,
  width: number,
  height: number,
) {
  const x = width / 2;
  const y = height / 2;
  const radians = (angle * Math.PI) / 180;
  let gradient: CanvasGradient;
  let stops = colors;

  if (type === "radial") {
    gradient = ctx.createRadialGradient(x, y, 0, x, y, Math.hypot(x, y));
  } else if (type === "conic") {
    gradient = ctx.createConicGradient(radians - Math.PI / 2, x, y);
    stops = [...colors, colors[0]];
  } else {
    const half =
      (Math.abs(width * Math.sin(radians)) +
        Math.abs(height * Math.cos(radians))) /
      2;
    const dx = Math.sin(radians) * half;
    const dy = -Math.cos(radians) * half;
    gradient = ctx.createLinearGradient(x - dx, y - dy, x + dx, y + dy);
  }

  stops.forEach((color, i) =>
    gradient.addColorStop(i / (stops.length - 1), color),
  );
  return gradient;
}

function readLines(
  textElement: HTMLElement,
  preview: HTMLElement,
  width: number,
) {
  const lines: { text: string; left: number; top: number }[] = [];
  const node = textElement.firstChild;
  if (!node) return lines;

  const frame = preview.getBoundingClientRect();
  const scale = width / frame.width;
  const range = document.createRange();
  let offset = 0;

  for (const char of node.textContent ?? "") {
    range.setStart(node, offset);
    offset += char.length;
    range.setEnd(node, offset);
    if (char === "\n") continue;

    const rect = range.getBoundingClientRect();
    if (rect.height === 0) continue;
    const left = (rect.left - frame.left) * scale;
    const top = (rect.top - frame.top) * scale;
    const line = lines.at(-1);

    if (line && Math.abs(line.top - top) < (rect.height * scale) / 2) {
      line.text += char;
      line.left = Math.min(line.left, left);
    } else {
      lines.push({ text: char, left, top });
    }
  }
  return lines;
}
