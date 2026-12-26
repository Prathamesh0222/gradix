"use client";

import { useStudio } from "@/app/store/studio";
import { ColorField } from "@/components/ui/color-field";
import { Section } from "@/components/ui/section";
import { SliderField } from "@/components/ui/slider-field";
import { FONTS, TEXT_COLORS } from "@/lib/studio-options";

export function TextPanel() {
  const { design, update } = useStudio();

  return (
    <>
      <Section title="Content">
        <textarea
          aria-label="Text on the artwork"
          value={design.text}
          onChange={(event) => update({ text: event.target.value })}
          placeholder="Leave empty for no text"
          rows={3}
          className="block w-full resize-none rounded-lg border bg-control px-3 py-2 text-[13px] outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
        />
      </Section>

      <Section title="Font">
        <div className="grid grid-cols-3 gap-2">
          {FONTS.map((font) => (
            <button
              key={font.name}
              aria-pressed={design.fontFamily === font.value}
              onClick={() => update({ fontFamily: font.value })}
              style={{ fontFamily: font.value }}
              className="h-9 rounded-lg border bg-control text-xs text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-raised aria-pressed:text-foreground aria-pressed:shadow-raised"
            >
              {font.name}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Colour">
        <div className="flex items-center gap-3">
          <ColorField
            label="Text colour"
            color={design.textColor}
            onChange={(textColor) => update({ textColor })}
          />
          <div className="h-5 w-px bg-border" />
          <div className="flex gap-2">
            {TEXT_COLORS.map((preset) => (
              <button
                key={preset.value}
                aria-label={preset.name}
                title={preset.name}
                aria-pressed={design.textColor.toLowerCase() === preset.value}
                onClick={() => update({ textColor: preset.value })}
                style={{ backgroundColor: preset.value }}
                className="size-6 rounded-full shadow-[inset_0_0_0_1px_var(--hairline)] outline-none ring-offset-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground/80"
              />
            ))}
          </div>
        </div>
      </Section>

      <Section title="Type">
        <div className="space-y-2">
          <SliderField
            label="Size"
            value={design.fontSize}
            min={2}
            max={50}
            unit="%"
            onChange={(fontSize) => update({ fontSize })}
          />
          <SliderField
            label="Weight"
            value={design.fontWeight}
            min={300}
            max={900}
            step={100}
            onChange={(fontWeight) => update({ fontWeight })}
          />
          <SliderField
            label="Height"
            value={design.textY}
            min={0}
            max={100}
            unit="%"
            onChange={(textY) => update({ textY })}
          />
          <SliderField
            label="Opacity"
            value={design.textOpacity}
            min={0}
            max={100}
            unit="%"
            onChange={(textOpacity) => update({ textOpacity })}
          />
        </div>
      </Section>
    </>
  );
}
