"use client";

import { useStudio } from "@/app/store/studio";
import { Section } from "@/components/ui/section";
import { getFrame } from "@/lib/frame";
import { gradientToCss } from "@/lib/gradient";
import { getPointInside, moveWithArrowKey } from "@/lib/position";
import { getSize } from "@/lib/studio-options";
import { cn } from "@/lib/utils";

const PAD_HEIGHT = 144;
const SNAP_DISTANCE = 2.5;

const snapToCentre = (value: number) =>
  Math.abs(value - 50) < SNAP_DISTANCE ? 50 : value;

export function FramePosition({ className }: { className?: string }) {
  const { design, update } = useStudio();
  const { image, frameX, frameY, tiltX, tiltY } = design;
  if (!image) return null;

  const { width, height } = getSize(design.sizeId);
  const frame = getFrame(design, image, width, height);
  const isCentred = frameX === 50 && frameY === 50;

  const moveTo = (event: React.PointerEvent) => {
    const { x, y } = getPointInside(event.currentTarget, event);
    update({ frameX: snapToCentre(x), frameY: snapToCentre(y) });
  };

  return (
    <div className={className}>
      <Section
        title="Position"
        action={
          <button
            onClick={() => update({ frameX: 50, frameY: 50 })}
            className={cn(
              "rounded-md px-2 py-1 text-xs text-muted-foreground outline-none transition-colors hover:bg-fill hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
              isCentred && "invisible",
            )}
          >
            Centre
          </button>
        }
      >
        <div
          data-position-pad
          className="relative mx-auto max-w-full cursor-grab touch-none overflow-hidden rounded-lg shadow-[0_0_0_1px_var(--hairline)] select-none [container-type:size] active:cursor-grabbing"
          style={{
            width: (PAD_HEIGHT * width) / height,
            aspectRatio: `${width} / ${height}`,
            background: gradientToCss(design),
          }}
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            moveTo(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              moveTo(event);
          }}
        >
          <div
            className="absolute rounded-[3px] bg-white bg-cover bg-top opacity-85 shadow-md"
            style={{
              left: `${(frame.x / width) * 100}%`,
              top: `${(frame.y / height) * 100}%`,
              width: `${(frame.width / width) * 100}%`,
              height: `${(frame.height / height) * 100}%`,
              backgroundImage: `url("${image.src}")`,
              transform: `perspective(140cqmax) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
            }}
          />
          {frameX === 50 && (
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ring/70" />
          )}
          {frameY === 50 && (
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ring/70" />
          )}
          <button
            aria-label={`Screenshot position, ${frameX}% across, ${frameY}% down. Arrow keys move it.`}
            className="absolute size-5 -translate-1/2 cursor-[inherit] rounded-full border-2 border-white bg-ring shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_2px_8px_rgb(0_0_0/0.4)] outline-none focus-visible:ring-3 focus-visible:ring-ring"
            style={{ left: `${frameX}%`, top: `${frameY}%` }}
            onKeyDown={(event) => {
              const moved = moveWithArrowKey({ x: frameX, y: frameY }, event);
              if (!moved) return;
              event.preventDefault();
              update({ frameX: moved.x, frameY: moved.y });
            }}
          />
        </div>
      </Section>
    </div>
  );
}
