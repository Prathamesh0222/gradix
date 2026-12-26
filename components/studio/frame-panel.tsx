"use client";

import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { useStudio } from "@/app/store/studio";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { Segmented } from "@/components/ui/segmented";
import { SliderField } from "@/components/ui/slider-field";
import type { FrameImage } from "@/lib/frame";
import { addImageFile, removeImage } from "./add-image";
import { MatchBackground } from "./match-background";

const ANGLES = [
  { name: "Flat", tiltX: 0, tiltY: 0 },
  { name: "Left", tiltX: 6, tiltY: 18 },
  { name: "Right", tiltX: 6, tiltY: -18 },
  { name: "Back", tiltX: 22, tiltY: 0 },
];

export function FramePanel() {
  const { design, update } = useStudio();
  const { image } = design;

  return (
    <>
      <Section title="Screenshot">
        {image ? <CurrentImage image={image} /> : <ImagePicker />}
      </Section>

      {image && (
        <>
          <MatchBackground image={image} />

          <Section title="Window bar">
            <Segmented
              label="Window bar"
              value={design.frameBar}
              onChange={(frameBar) => update({ frameBar })}
              options={[
                { value: "none", label: "None" },
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
              ]}
            />
          </Section>

          <Section title="Layout">
            <div className="space-y-2">
              <SliderField
                label="Size"
                value={design.frameSize}
                min={20}
                max={120}
                unit="%"
                onChange={(frameSize) => update({ frameSize })}
              />
              <SliderField
                label="Radius"
                value={design.frameRadius}
                min={0}
                max={10}
                step={0.5}
                unit="%"
                onChange={(frameRadius) => update({ frameRadius })}
              />
              <SliderField
                label="Shadow"
                value={design.frameShadow}
                min={0}
                max={100}
                unit="%"
                onChange={(frameShadow) => update({ frameShadow })}
              />
            </div>
          </Section>

          <Section title="Tilt">
            <div className="grid grid-cols-4 gap-2.5">
              {ANGLES.map(({ name, tiltX, tiltY }) => (
                <button
                  key={name}
                  aria-pressed={
                    design.tiltX === tiltX && design.tiltY === tiltY
                  }
                  onClick={() => update({ tiltX, tiltY })}
                  className="group outline-none"
                >
                  <span className="grid aspect-[3/2] place-items-center rounded-lg border bg-control ring-offset-2 ring-offset-background transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground/80">
                    <span
                      className="h-1/2 w-3/5 rounded-[3px] bg-muted-foreground"
                      style={{
                        transform: `perspective(60px) rotateX(${tiltX * 1.6}deg) rotateY(${tiltY * 1.6}deg)`,
                      }}
                    />
                  </span>
                  <span className="mt-1.5 block text-xs text-muted-foreground group-aria-pressed:text-foreground">
                    {name}
                  </span>
                </button>
              ))}
            </div>
            <div className="space-y-2">
              <SliderField
                label="Turn"
                value={design.tiltY}
                min={-35}
                max={35}
                unit="°"
                onChange={(tiltY) => update({ tiltY })}
              />
              <SliderField
                label="Lean"
                value={design.tiltX}
                min={-35}
                max={35}
                unit="°"
                onChange={(tiltX) => update({ tiltX })}
              />
            </div>
          </Section>
        </>
      )}
    </>
  );
}

function ImagePicker() {
  return (
    <label className="grid cursor-pointer place-items-center gap-1 rounded-xl border border-dashed bg-control px-4 py-8 text-center transition-colors hover:bg-raised has-focus-visible:ring-2 has-focus-visible:ring-ring">
      <FileInput />
      <ImagePlus aria-hidden className="mb-1.5 size-5 text-muted-foreground" />
      <span className="text-[13px] font-medium">Choose a screenshot</span>
      <span className="text-xs text-muted-foreground">
        or drop or paste it anywhere
      </span>
    </label>
  );
}

function CurrentImage({ image }: { image: FrameImage }) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-3 rounded-lg border bg-control p-2">
        <Image
          unoptimized
          src={image.src}
          alt=""
          width={56}
          height={40}
          className="h-10 w-14 rounded-md object-cover"
        />
        <div className="min-w-0 text-xs">
          <p className="truncate font-medium" title={image.name}>
            {image.name}
          </p>
          <p className="mt-0.5 text-muted-foreground">
            {image.width} × {image.height}
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          asChild
          variant="secondary"
          size="sm"
          className="flex-1 rounded-lg border text-xs has-focus-visible:ring-2 has-focus-visible:ring-ring"
        >
          <label className="cursor-pointer">
            <FileInput />
            Replace
          </label>
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={removeImage}
          className="flex-1 rounded-lg border text-xs"
        >
          Remove
        </Button>
      </div>
    </div>
  );
}

function FileInput() {
  return (
    <input
      type="file"
      accept="image/*"
      aria-label="Screenshot file"
      className="sr-only"
      onChange={(event) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) void addImageFile(file);
      }}
    />
  );
}
