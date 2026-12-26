"use client";

import { useEffect, useRef, useState } from "react";
import { useStudio } from "@/app/store/studio";
import { gradientToCss } from "@/lib/gradient";
import { getGrainStyle } from "@/lib/grain";
import { getSize } from "@/lib/studio-options";
import { MeshPoints } from "./mesh-points";
import { ScreenshotFrame } from "./screenshot-frame";
import { SizeMenu } from "./size-menu";
import { Toolbar } from "./toolbar";

export function Stage({
  artworkRef,
  isDragging,
}: {
  artworkRef: React.RefObject<HTMLDivElement | null>;
  isDragging: boolean;
}) {
  const design = useStudio((state) => state.design);
  const tab = useStudio((state) => state.tab);
  const { width, height } = getSize(design.sizeId);
  const { ref, scale } = useFitScale(width, height);
  const [showPoints, setShowPoints] = useState(true);
  const pointsVisible =
    scale > 0 && showPoints && design.type === "mesh" && tab === "gradient";

  return (
    <main className="bg-dots relative order-1 mx-3 flex h-[44dvh] shrink-0 flex-col items-center gap-3 rounded-2xl border bg-stage p-3 lg:order-none lg:mx-0 lg:mb-3 lg:h-auto lg:min-h-0 lg:gap-5 lg:p-5">
      <SizeMenu />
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
                className="relative size-full overflow-hidden [container-type:size]"
                style={{ background: gradientToCss(design) }}
              >
                {design.grain > 0 && (
                  <div
                    data-grain
                    className="absolute inset-0"
                    style={getGrainStyle(design.grain, width, height)}
                  />
                )}
                {design.image && (
                  <ScreenshotFrame
                    design={design}
                    image={design.image}
                    artworkWidth={width}
                    artworkHeight={height}
                  />
                )}
                <p
                  className="absolute left-1/2 w-max max-w-[90cqw] -translate-1/2 text-center leading-tight [overflow-wrap:anywhere] whitespace-pre-wrap"
                  style={{
                    color: design.textColor,
                    fontFamily: design.fontFamily,
                    fontSize: `${design.fontSize}cqmin`,
                    fontWeight: design.fontWeight,
                    opacity: design.textOpacity / 100,
                    top: `${design.textY}%`,
                  }}
                >
                  {design.text}
                </p>
              </div>
            </div>
          </div>
          {pointsVisible && (
            <MeshPoints />
          )}
        </div>
      </div>

      <Toolbar
        showPoints={showPoints}
        onTogglePoints={() => setShowPoints((shown) => !shown)}
      />

      <Notice />
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center rounded-2xl border-2 border-dashed border-ring bg-background/70 text-sm font-medium backdrop-blur-sm">
          Drop your screenshot
        </div>
      )}
    </main>
  );
}

function Notice() {
  const notice = useStudio((state) => state.notice);
  const setNotice = useStudio((state) => state.setNotice);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 6000);
    return () => clearTimeout(timer);
  }, [notice, setNotice]);

  return (
    <p
      role="status"
      className="absolute bottom-20 z-10 max-w-[90%] rounded-lg border bg-popover px-3 py-2 text-xs shadow-float empty:hidden"
    >
      {notice}
    </p>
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
