"use client";

import { Plus } from "lucide-react";
import { useStudio } from "@/app/store/studio";
import { ColorField } from "@/components/ui/color-field";
import { Section } from "@/components/ui/section";
import { SliderField } from "@/components/ui/slider-field";
import {
  addColor,
  gradientToCss,
  MAX_COLORS,
  MIN_COLORS,
  randomPalette,
  removeColor,
  type GradientType,
} from "@/lib/gradient";

const STYLES: { value: GradientType; label: string }[] = [
  { value: "mesh", label: "Mesh" },
  { value: "linear", label: "Linear" },
  { value: "radial", label: "Radial" },
  { value: "conic", label: "Conic" },
];

export function GradientPanel() {
  const { design, update } = useStudio();
  const { type, angle, colors, spread, grain } = design;

  return (
    <>
      <Section title="Style">
        <div className="grid grid-cols-4 gap-2.5">
          {STYLES.map((style) => (
            <button
              key={style.value}
              aria-pressed={type === style.value}
              onClick={() => update({ type: style.value })}
              className="group outline-none"
            >
              <span
                style={{
                  background: gradientToCss({ ...design, type: style.value }),
                }}
                className="block aspect-[3/2] rounded-lg shadow-[inset_0_0_0_1px_var(--hairline)] ring-offset-2 ring-offset-background transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground/80"
              />
              <span className="mt-1.5 block text-xs text-muted-foreground group-aria-pressed:text-foreground">
                {style.label}
              </span>
            </button>
          ))}
        </div>
      </Section>

      <Section
        title="Colours"
        action={
          <span className="font-mono text-xs text-muted-foreground">
            {colors.length}/{MAX_COLORS}
          </span>
        }
      >
        <div className="flex flex-wrap gap-2">
          {colors.map((color, index) => (
            <ColorField
              key={index}
              label={`Colour ${index + 1}`}
              color={color}
              onChange={(next) => update({ colors: colors.with(index, next) })}
              onRemove={
                colors.length > MIN_COLORS
                  ? () => update(removeColor(design, index))
                  : undefined
              }
            />
          ))}
          {colors.length < MAX_COLORS && (
            <button
              aria-label="Add a colour"
              title="Add a colour"
              onClick={() => update(addColor(design, randomPalette(3)[1]))}
              className="grid size-8 place-items-center rounded-lg border border-dashed text-muted-foreground outline-none transition-colors hover:bg-control hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Plus className="size-3.5" />
            </button>
          )}
        </div>
      </Section>

      {type === "mesh" && (
        <Section title="Shape">
          <SliderField
            label="Spread"
            value={spread}
            min={30}
            max={120}
            unit="%"
            onChange={(next) => update({ spread: next })}
          />
          <p className="text-xs leading-relaxed text-muted-foreground">
            Drag the points on the artwork. Click one to change its colour, or
            double-click an empty spot to add one.
          </p>
        </Section>
      )}

      {(type === "linear" || type === "conic") && (
        <Section title="Direction">
          <SliderField
            label="Angle"
            value={angle}
            min={0}
            max={360}
            unit="°"
            onChange={(next) => update({ angle: next })}
          />
        </Section>
      )}

      <Section title="Texture">
        <SliderField
          label="Grain"
          value={grain}
          min={0}
          max={100}
          unit="%"
          onChange={(next) => update({ grain: next })}
        />
      </Section>
    </>
  );
}
