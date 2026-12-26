"use client";

import {
  ArrowLeftRight,
  Eraser,
  Eye,
  EyeOff,
  Move,
  Redo2,
  Shuffle,
  Undo2,
} from "lucide-react";
import { DEFAULT_DESIGN, useStudio } from "@/app/store/studio";
import { Button } from "@/components/ui/button";
import { randomPalette, randomPoints } from "@/lib/gradient";

export function Toolbar({
  showPoints,
  onTogglePoints,
}: {
  showPoints: boolean;
  onTogglePoints: () => void;
}) {
  const { design, past, future, tab, update, undo, redo } = useStudio();

  return (
    <div
      role="toolbar"
      aria-label="Artwork actions"
      className="flex items-center gap-1 rounded-xl border bg-popover p-1 shadow-float"
    >
      <ToolButton label="Undo" onClick={undo} disabled={past.length === 0}>
        <Undo2 />
      </ToolButton>
      <ToolButton label="Redo" onClick={redo} disabled={future.length === 0}>
        <Redo2 />
      </ToolButton>
      <div className="mx-1 h-4 w-px bg-border" />
      <ToolButton
        label="New colours"
        onClick={() => update({ colors: randomPalette(design.colors.length) })}
      >
        <Shuffle />
      </ToolButton>
      <ToolButton
        label="Reverse colours"
        onClick={() => update({ colors: design.colors.toReversed() })}
      >
        <ArrowLeftRight />
      </ToolButton>
      {design.type === "mesh" && (
        <>
          <ToolButton
            label="New layout"
            onClick={() => update({ points: randomPoints() })}
          >
            <Move />
          </ToolButton>
        </>
      )}
      {design.type === "mesh" && tab === "gradient" && (
        <>
          <div className="mx-1 h-4 w-px bg-border" />
          <ToolButton
            label={showPoints ? "Hide points" : "Show points"}
            onClick={onTogglePoints}
          >
            {showPoints ? <Eye /> : <EyeOff />}
          </ToolButton>
        </>
      )}
      <div className="mx-1 h-4 w-px bg-border" />
      <ToolButton label="Start over" onClick={() => update(DEFAULT_DESIGN)}>
        <Eraser />
      </ToolButton>
    </div>
  );
}

function ToolButton({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof Button>) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      className="size-8 rounded-lg text-muted-foreground"
      {...props}
    />
  );
}
