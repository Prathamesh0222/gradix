import Image from "next/image";
import type { Design } from "@/app/store/studio";
import {
  BAR_COLORS,
  getBarDots,
  getFrame,
  shadowColor,
  type FrameImage,
} from "@/lib/frame";

export function ScreenshotFrame({
  design,
  image,
  artworkWidth,
  artworkHeight,
}: {
  design: Design;
  image: FrameImage;
  artworkWidth: number;
  artworkHeight: number;
}) {
  const frame = getFrame(design, image, artworkWidth, artworkHeight);
  const { frameBar, tiltX, tiltY } = design;

  return (
    <div
      data-frame
      className="pointer-events-none absolute overflow-hidden"
      style={{
        left: frame.x,
        top: frame.y,
        width: frame.width,
        height: frame.height,
        borderRadius: frame.radius,
        boxShadow: frame.shadows
          .map(({ y, blur, opacity }) => `0 ${y}px ${blur}px ${shadowColor(opacity)}`)
          .join(", "),
        transform:
          tiltX || tiltY
            ? `perspective(${frame.perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
            : undefined,
      }}
    >
      {frameBar !== "none" && (
        <div
          className="relative"
          style={{
            height: frame.barHeight,
            backgroundColor: BAR_COLORS[frameBar],
          }}
        >
          {getBarDots(frame.barHeight).map((dot) => (
            <span
              key={dot.color}
              className="absolute -translate-1/2 rounded-full"
              style={{
                left: dot.x,
                top: dot.y,
                width: dot.radius * 2,
                height: dot.radius * 2,
                backgroundColor: dot.color,
              }}
            />
          ))}
        </div>
      )}
      <Image
        unoptimized
        loading="eager"
        src={image.src}
        alt={image.name}
        width={image.width}
        height={image.height}
        className="block max-w-none"
        style={{ width: frame.width, height: frame.height - frame.barHeight }}
      />
    </div>
  );
}
