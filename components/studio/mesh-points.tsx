"use client";

import { useRef } from "react";
import { useStudio } from "@/app/store/studio";
import { ColorPopover } from "@/components/ui/color-field";
import {
  addColor,
  MAX_COLORS,
  MIN_COLORS,
  randomPalette,
  removeColor,
  type Point,
} from "@/lib/gradient";

const DRAG_THRESHOLD_PX = 3;

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const toPercent = (value: number) =>
  Math.round(Math.min(100, Math.max(0, value)) * 10) / 10;
export function MeshPoints() {
  const { design, update } = useStudio();
  const { colors, points } = design;
  const areaRef = useRef<HTMLDivElement>(null);

  const pointFromEvent = (event: React.MouseEvent): Point => {
    const area = areaRef.current!.getBoundingClientRect();
    return {
      x: toPercent(((event.clientX - area.left) / area.width) * 100),
      y: toPercent(((event.clientY - area.top) / area.height) * 100),
    };
  };

  return (
    <div
      ref={areaRef}
      className="absolute inset-0"
      onDoubleClick={(event) => {
        const onEmptySpot = event.target === event.currentTarget;
        if (!onEmptySpot || colors.length >= MAX_COLORS) return;
        update(addColor(design, randomPalette(3)[1], pointFromEvent(event)));
      }}
    >
      {colors.map((color, index) => (
        <MeshPoint
          key={index}
          label={`Point ${index + 1}`}
          color={color}
          point={points[index]}
          pointFromEvent={pointFromEvent}
          onMove={(point) => update({ points: points.with(index, point) })}
          onRecolor={(next) => update({ colors: colors.with(index, next) })}
          onRemove={
            colors.length > MIN_COLORS
              ? () => update(removeColor(design, index))
              : undefined
          }
        />
      ))}
    </div>
  );
}

function MeshPoint({
  label,
  color,
  point,
  pointFromEvent,
  onMove,
  onRecolor,
  onRemove,
}: {
  label: string;
  color: string;
  point: Point;
  pointFromEvent: (event: React.MouseEvent) => Point;
  onMove: (point: Point) => void;
  onRecolor: (color: string) => void;
  onRemove?: () => void;
}) {
  const pressedAt = useRef<Point | null>(null);
  const dragged = useRef(false);

  return (
    <ColorPopover
      label={label}
      color={color}
      onChange={onRecolor}
      onRemove={onRemove}
    >
      <button
        aria-label={`${label}, ${color}, ${point.x}% across, ${point.y}% down. Arrow keys move it.`}
        style={{
          left: `${point.x}%`,
          top: `${point.y}%`,
          backgroundColor: color,
        }}
        className="absolute size-5 -translate-1/2 cursor-grab touch-none rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_2px_8px_rgb(0_0_0/0.35)] outline-none transition-[scale] after:absolute after:-inset-2.5 hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring active:cursor-grabbing data-[state=open]:scale-125"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          pressedAt.current = { x: event.clientX, y: event.clientY };
          dragged.current = false;
        }}
        onPointerMove={(event) => {
          const start = pressedAt.current;
          if (!start) return;
          const distance = Math.hypot(
            event.clientX - start.x,
            event.clientY - start.y
          );
          if (distance > DRAG_THRESHOLD_PX) dragged.current = true;
          if (dragged.current) onMove(pointFromEvent(event));
        }}
        onLostPointerCapture={() => {
          pressedAt.current = null;
        }}
        onClick={(event) => {
          if (dragged.current) event.preventDefault();
          dragged.current = false;
        }}
        onKeyDown={(event) => {
          const arrow = ARROWS[event.key];
          if (!arrow) return;
          event.preventDefault();
          const step = event.shiftKey ? 10 : 1;
          onMove({
            x: toPercent(point.x + arrow[0] * step),
            y: toPercent(point.y + arrow[1] * step),
          });
        }}
      />
    </ColorPopover>
  );
}
