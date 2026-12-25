"use client";

import { Check, Copy, Download, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useStudio } from "@/app/store/studio";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { gradientToCss } from "@/lib/gradient";
import { renderArtwork } from "@/lib/render-artwork";
import { getSize } from "@/lib/studio-options";

export function ExportMenu({
  artworkRef,
}: {
  artworkRef: React.RefObject<HTMLDivElement | null>;
}) {
  const design = useStudio((state) => state.design);
  const { id, name, width, height } = getSize(design.sizeId);
  const css = `background: ${gradientToCss(design)};`;

  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const downloadPng = async () => {
    if (!artworkRef.current) return;
    setExporting(true);
    setError("");
    try {
      const blob = await renderArtwork(artworkRef.current, design, width, height);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `gradix-${id}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (cause) {
      console.error("Export failed", cause);
      setError("The image could not be created. Try a smaller size.");
    } finally {
      setExporting(false);
    }
  };

  const copyCss = async () => {
    setError("");
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("The browser blocked copying. Select the code instead.");
    }
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="sm" className="rounded-lg text-xs">
          <Download className="size-3.5" />
          Export
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="flex w-80 flex-col gap-4 p-4" aria-label="Export">
        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between text-xs">
            <h2 className="text-[13px] font-medium">Image</h2>
            <span className="text-muted-foreground">
              {name} · {width} × {height}
            </span>
          </div>
          <Button
            onClick={downloadPng}
            disabled={exporting}
            className="w-full rounded-lg text-xs"
          >
            {exporting ? <LoaderCircle className="animate-spin" /> : <Download />}
            {exporting ? "Creating image" : "Download PNG"}
          </Button>
        </div>

        <div className="space-y-2.5">
          <h2 className="text-[13px] font-medium">Background CSS</h2>
          <code className="scrollbar-soft block max-h-40 overflow-y-auto rounded-lg border bg-control p-3 font-mono text-[11px] leading-relaxed break-words">
            {css}
          </code>
          <Button
            variant="secondary"
            onClick={copyCss}
            className="w-full rounded-lg border text-xs"
          >
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy CSS"}
          </Button>
        </div>

        <p role="status" className="text-xs text-destructive empty:hidden">
          {error}
        </p>
      </PopoverContent>
    </Popover>
  );
}
