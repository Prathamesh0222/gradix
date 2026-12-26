import type { Design } from "@/app/store/studio";

export function ArtworkText({ design }: { design: Design }) {
  return (
    <p
      className="absolute w-max max-w-[90cqw] -translate-1/2 text-center leading-tight [overflow-wrap:anywhere] whitespace-pre-wrap"
      style={{
        color: design.textColor,
        fontFamily: design.fontFamily,
        fontSize: `${design.fontSize}cqmin`,
        fontWeight: design.fontWeight,
        opacity: design.textOpacity / 100,
        left: `${design.textX}%`,
        top: `${design.textY}%`,
      }}
    >
      {design.text}
    </p>
  );
}
