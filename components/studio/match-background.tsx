"use client";

import { useEffect, useState } from "react";
import { useStudio } from "@/app/store/studio";
import { Section } from "@/components/ui/section";
import type { FrameImage } from "@/lib/frame";
import { gradientToCss } from "@/lib/gradient";
import {
  getReadableTextColor,
  matchPalettes,
  type MatchedPalette,
} from "@/lib/match-palette";

export function MatchBackground({ image }: { image: FrameImage }) {
  const { design, update } = useStudio();
  const palettes = useMatchedPalettes(image.src);

  return (
    <Section title="Match background">
      <div className="grid grid-cols-3 gap-2.5">
        {palettes.map(({ name, colors }) => (
          <button
            key={name}
            aria-pressed={colors.join() === design.colors.join()}
            onClick={() =>
              update({
                colors,
                textColor: getReadableTextColor(design.textColor, colors),
              })
            }
            className="group outline-none"
          >
            <span
              style={{ background: gradientToCss({ ...design, colors }) }}
              className="block aspect-[3/2] rounded-lg shadow-[inset_0_0_0_1px_var(--hairline)] ring-offset-2 ring-offset-background transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground/80"
            />
            <span className="mt-1.5 block text-xs text-muted-foreground group-aria-pressed:text-foreground">
              {name}
            </span>
          </button>
        ))}
      </div>
    </Section>
  );
}

function useMatchedPalettes(src: string) {
  const [palettes, setPalettes] = useState<MatchedPalette[]>([]);

  useEffect(() => {
    let isCurrent = true;
    matchPalettes(src).then(
      (matched) => {
        if (isCurrent) setPalettes(matched);
      },
      () => {
        if (isCurrent) setPalettes([]);
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [src]);

  return palettes;
}
