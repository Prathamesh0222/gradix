"use client";

import { HexColorInput, HexColorPicker } from "react-colorful";
import { Button } from "./button";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "./popover";

/** A swatch that opens a picker. HexColorInput only ever reports valid colours. */
export function ColorField({
  label,
  color,
  onChange,
  onRemove,
}: {
  label: string;
  color: string;
  onChange: (color: string) => void;
  onRemove?: () => void;
}) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`${label}, ${color}`}
        title={color}
        style={{ backgroundColor: color }}
        className="size-8 shrink-0 rounded-lg shadow-[inset_0_0_0_1px_var(--hairline)] outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:ring-2 data-[state=open]:ring-foreground data-[state=open]:ring-offset-2 data-[state=open]:ring-offset-background"
      />
      <PopoverContent className="w-56 space-y-3" aria-label={label}>
        <HexColorPicker
          color={color}
          onChange={onChange}
          style={{ width: "100%", height: 160 }}
        />
        <div className="flex gap-2">
          <HexColorInput
            prefixed
            color={color}
            onChange={onChange}
            aria-label={`${label} hex value`}
            className="h-8 w-full min-w-0 rounded-lg border bg-control px-2.5 font-mono text-xs uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {onRemove && (
            <PopoverClose asChild>
              <Button
                variant="ghost"
                size="sm"
                onClick={onRemove}
                className="text-xs text-destructive hover:text-destructive"
              >
                Remove
              </Button>
            </PopoverClose>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
