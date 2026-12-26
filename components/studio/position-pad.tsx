"use client";

import { useStudio, type Design } from "@/app/store/studio";
import { Section } from "@/components/ui/section";
import { getFrame, type FrameImage } from "@/lib/frame";
import { gradientToCss, type Point } from "@/lib/gradient";
import { getPointInside, moveWithArrowKey } from "@/lib/position";
import { getSize } from "@/lib/studio-options";
import { cn } from "@/lib/utils";
import { ArtworkText } from "./artwork-text";

const PAD_HEIGHT = 144;
const SNAP_DISTANCE = 2.5;

const snapToCentre = (value: number) =>
  Math.abs(value - 50) < SNAP_DISTANCE ? 50 : value;

export function PositionPad({ className }: { className?: string }) {
  const { design, tab, update } = useStudio();
  const { image } = design;
  const movesText = tab === "text" && design.text.trim() !== "";
  if (!movesText && !image) return null;

  const { width, height } = getSize(design.sizeId);
  const title = movesText ? "Text position" : "Screenshot position";
  const { x, y } = movesText
    ? { x: design.textX, y: design.textY }
    : { x: design.frameX, y: design.frameY };

  const moveTo = (point: Point) =>
    update(
      movesText
        ? { textX: point.x, textY: point.y }
        : { frameX: point.x, frameY: point.y },
    );

  const followPointer = (event: React.PointerEvent) => {
    const point = getPointInside(event.currentTarget, event);
    moveTo({ x: snapToCentre(point.x), y: snapToCentre(point.y) });
  };

  return (
    <div className={className}>
      <Section
        title={title}
        action={
          <button
            onClick={() => moveTo({ x: 50, y: 50 })}
            className={cn(
              "rounded-md px-2 py-1 text-xs text-muted-foreground outline-none transition-colors hover:bg-fill hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
              x === 50 && y === 50 && "invisible",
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
            followPointer(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId))
              followPointer(event);
          }}
        >
          <div aria-hidden>
            {image && (
              <MiniFrame
                design={design}
                image={image}
                width={width}
                height={height}
              />
            )}
            <ArtworkText design={design} />
          </div>
          {x === 50 && (
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ring/70" />
          )}
          {y === 50 && (
            <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ring/70" />
          )}
          <button
            aria-label={`${title}, ${x}% across, ${y}% down. Arrow keys move it.`}
            className="absolute size-5 -translate-1/2 cursor-[inherit] rounded-full border-2 border-white bg-ring shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_2px_8px_rgb(0_0_0/0.4)] outline-none focus-visible:ring-3 focus-visible:ring-ring"
            style={{ left: `${x}%`, top: `${y}%` }}
            onKeyDown={(event) => {
              const moved = moveWithArrowKey({ x, y }, event);
              if (!moved) return;
              event.preventDefault();
              moveTo(moved);
            }}
          />
        </div>
      </Section>
    </div>
  );
}

function MiniFrame({
  design,
  image,
  width,
  height,
}: {
  design: Design;
  image: FrameImage;
  width: number;
  height: number;
}) {
  const frame = getFrame(design, image, width, height);
  return (
    <div
      className="absolute rounded-[3px] bg-white bg-cover bg-top opacity-85 shadow-md"
      style={{
        left: `${(frame.x / width) * 100}%`,
        top: `${(frame.y / height) * 100}%`,
        width: `${(frame.width / width) * 100}%`,
        height: `${(frame.height / height) * 100}%`,
        backgroundImage: `url("${image.src}")`,
        transform: `perspective(140cqmax) rotateX(${design.tiltX}deg) rotateY(${design.tiltY}deg)`,
      }}
    />
  );
}
