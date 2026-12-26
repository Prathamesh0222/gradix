import type { Point } from "./gradient";

const ARROWS: Record<string, Point> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

const toPercent = (value: number) =>
  Math.round(Math.min(100, Math.max(0, value)) * 10) / 10;

export function getPointInside(
  element: Element,
  { clientX, clientY }: { clientX: number; clientY: number },
): Point {
  const area = element.getBoundingClientRect();
  return {
    x: toPercent(((clientX - area.left) / area.width) * 100),
    y: toPercent(((clientY - area.top) / area.height) * 100),
  };
}

export function moveWithArrowKey(
  point: Point,
  { key, shiftKey }: { key: string; shiftKey: boolean },
): Point | null {
  const arrow = ARROWS[key];
  if (!arrow) return null;
  const step = shiftKey ? 10 : 1;
  return {
    x: toPercent(point.x + arrow.x * step),
    y: toPercent(point.y + arrow.y * step),
  };
}
