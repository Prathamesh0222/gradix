"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useStudio } from "@/app/store/studio";
import { gradientToCss } from "@/lib/gradient";
import { getSize, SIZES, type SizeId } from "@/lib/studio-options";
import { MeshPoints } from "./mesh-points";
import { Toolbar } from "./toolbar";

export function Stage({
  artworkRef,
}: {
  artworkRef: React.RefObject<HTMLDivElement | null>;
}) {
  const design = useStudio((state) => state.design);
  const { width, height } = getSize(design.sizeId);
  const { ref, scale } = useFitScale(width, height);
  const [showPoints, setShowPoints] = useState(true);

  return (
    <main className="bg-dots order-1 mx-3 flex h-[44dvh] shrink-0 flex-col items-center gap-3 rounded-2xl border bg-stage p-3 lg:order-none lg:mx-0 lg:mb-3 lg:h-auto lg:min-h-0 lg:gap-5 lg:p-5">
      <SizeSelect />
      <div ref={ref} className="relative min-h-0 w-full flex-1">
        <div
          className="absolute top-1/2 left-1/2 -translate-1/2"
          style={{ width: width * scale, height: height * scale }}
        >
          <div className="size-full overflow-hidden rounded-xl shadow-float">
            <div
              className="origin-top-left"
              style={{ width, height, transform: `scale(${scale})` }}
            >
              <div
                ref={artworkRef}
                data-artwork
                className="grid size-full [container-type:size] place-items-center overflow-hidden"
                style={{ background: gradientToCss(design) }}
              >
                <p
                  className="max-w-[90cqw] text-center leading-tight [overflow-wrap:anywhere] whitespace-pre-wrap"
                  style={{
                    color: design.textColor,
                    fontFamily: design.fontFamily,
                    fontSize: `${design.fontSize}cqmin`,
                    fontWeight: design.fontWeight,
                    opacity: design.textOpacity / 100,
                  }}
                >
                  {design.text}
                </p>
              </div>
            </div>
          </div>
          {design.type === "mesh" && showPoints && <MeshPoints />}
        </div>
      </div>

      <Toolbar
        showPoints={showPoints}
        onTogglePoints={() => setShowPoints((shown) => !shown)}
      />
    </main>
  );
}

function useFitScale(width: number, height: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setBox({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, scale: Math.min(box.width / width, box.height / height) };
}

function SizeSelect() {
  const sizeId = useStudio((state) => state.design.sizeId);
  const update = useStudio((state) => state.update);

  return (
    <div className="relative">
      <select
        aria-label="Artwork size"
        value={sizeId}
        onChange={(event) => update({ sizeId: event.target.value as SizeId })}
        className="h-8 appearance-none rounded-lg border bg-popover pr-8 pl-3 text-xs font-medium shadow-raised outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {["Desktop", "Phone"].map((group) => (
          <optgroup key={group} label={group}>
            {SIZES.filter((size) => size.group === group).map((size) => (
              <option key={size.id} value={size.id} className="bg-popover">
                {size.name} · {size.width} × {size.height}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
