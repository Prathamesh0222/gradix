"use client";

import { Check, ChevronDown } from "lucide-react";
import { useRef } from "react";
import { useStudio } from "@/app/store/studio";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getSize, SIZES } from "@/lib/studio-options";

const GROUPS = [...new Set(SIZES.map((size) => size.group))];
const SHAPE_SIDE = 16;

export function SizeMenu() {
  const sizeId = useStudio((state) => state.design.sizeId);
  const update = useStudio((state) => state.update);
  const listRef = useRef<HTMLDivElement>(null);
  const current = getSize(sizeId);

  const focusSelected = (event: Event) => {
    event.preventDefault();
    listRef.current
      ?.querySelector<HTMLElement>("[aria-selected=true]")
      ?.focus();
  };

  const moveFocus = (event: React.KeyboardEvent) => {
    const options = [
      ...event.currentTarget.querySelectorAll<HTMLElement>("[role=option]"),
    ];
    const index = options.indexOf(document.activeElement as HTMLElement);
    const last = options.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: Math.min(last, index + 1),
      ArrowUp: Math.max(0, index - 1),
      Home: 0,
      End: last,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    options[targets[event.key]].focus();
  };

  return (
    <Popover>
      <PopoverTrigger
        aria-haspopup="listbox"
        aria-label={`Artwork size: ${current.name}, ${current.width} × ${current.height}`}
        className="group flex h-8 shrink-0 items-center gap-2 rounded-lg border bg-popover pr-2.5 pl-3 text-xs shadow-raised outline-none transition-colors hover:bg-raised focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-raised"
      >
        <span className="font-medium">{current.name}</span>
        <span className="text-muted-foreground tabular-nums">
          {current.width} × {current.height}
        </span>
        <ChevronDown className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
      </PopoverTrigger>

      <PopoverContent
        ref={listRef}
        role="listbox"
        aria-label="Artwork size"
        onOpenAutoFocus={focusSelected}
        onKeyDown={moveFocus}
        className="scrollbar-soft max-h-(--radix-popover-content-available-height) w-64 overflow-y-auto p-1.5"
      >
        {GROUPS.map((group) => (
          <div
            key={group}
            role="group"
            aria-label={group}
            className="not-first:mt-1.5 not-first:border-t not-first:pt-1.5"
          >
            <p aria-hidden className="px-2 py-1 text-[11px] text-muted-foreground">
              {group}
            </p>
            {SIZES.filter((size) => size.group === group).map((size) => (
              <PopoverClose
                key={size.id}
                role="option"
                aria-selected={size.id === sizeId}
                tabIndex={size.id === sizeId ? 0 : -1}
                onClick={() => update({ sizeId: size.id })}
                className="group/option flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-xs outline-none transition-colors hover:bg-fill focus-visible:bg-fill focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-selected:font-medium"
              >
                <Shape width={size.width} height={size.height} />
                <span className="flex-1 text-left">{size.name}</span>
                <span className="font-normal text-muted-foreground tabular-nums">
                  {size.width} × {size.height}
                </span>
                <Check className="invisible size-3.5 text-ring group-aria-selected/option:visible" />
              </PopoverClose>
            ))}
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
}

function Shape({ width, height }: { width: number; height: number }) {
  const scale = SHAPE_SIDE / Math.max(width, height);
  return (
    <span aria-hidden className="grid size-4 shrink-0 place-items-center">
      <span
        className="rounded-[2px] border border-muted-foreground group-aria-selected/option:border-ring group-aria-selected/option:bg-ring/25"
        style={{ width: width * scale, height: height * scale }}
      />
    </span>
  );
}
