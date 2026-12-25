import { useId } from "react";

export function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const progress = (value - min) / (max - min);

  return (
    <div className="relative h-[34px] overflow-hidden rounded-lg border bg-control transition-shadow has-focus-visible:ring-2 has-focus-visible:ring-ring">
      {/* The track stops short of the right edge, leaving room for the value. */}
      <div className="absolute inset-y-0 right-14 left-0">
        <div
          className="absolute inset-y-0 left-0 bg-fill"
          style={{ width: `${progress * 100}%` }}
        />
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-valuetext={`${value}${unit}`}
          onChange={(event) => onChange(Number(event.target.value))}
          className="range-bar absolute inset-0 size-full outline-none"
        />
      </div>
      {/* The text ignores the pointer, so drags reach the input underneath. */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 text-xs">
        <label htmlFor={id} className="text-muted-foreground">
          {label}
        </label>
        <span className="font-mono tabular-nums">
          {value}
          {unit}
        </span>
      </div>
    </div>
  );
}
