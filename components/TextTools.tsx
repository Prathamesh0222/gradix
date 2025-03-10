import { HexColorPicker } from "react-colorful";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useEffect, useRef, useState } from "react";
import { useTextStore } from "@/app/store/textState";

export const TextTools = () => {
  const {
    text,
    setText,
    textColor,
    setTextColor,
    fontSize,
    setFontSize,
    fontWeight,
    setFontWeight,
    textOpacity,
    setTextOpacity,
  } = useTextStore();
  const textColorPickupRef = useRef<HTMLDivElement>(null);
  const [isTextColorPickerOpen, setIsTextColorPickerOpen] =
    useState<boolean>(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        textColorPickupRef.current &&
        !textColorPickupRef.current.contains(event.target as Node)
      ) {
        setIsTextColorPickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mt-5 space-y-6">
        <div className="bg-background/50 p-4 rounded-lg border border-border">
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Text Content
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-24 p-3 bg-background rounded-lg border focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none transition-all"
            placeholder="Enter your text..."
          />
        </div>

        <div
          className="bg-background/50 p-4 rounded-lg border border-border relative"
          ref={textColorPickupRef}
        >
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Text Color
          </label>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsTextColorPickerOpen((prev) => !prev)}
              style={{ backgroundColor: textColor }}
              className="w-9 h-9 rounded-full cursor-pointer border-2 border-background shadow-sm hover:scale-105 transition-transform"
            />
            {isTextColorPickerOpen && (
              <div
                className="absolute top-22 left-4 z-10 bg-background p-4 rounded-lg shadow-lg border"
                onMouseDown={(e) => e.preventDefault()}
              >
                <HexColorPicker
                  color={textColor}
                  onChange={setTextColor}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
            <Input
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="bg-background rounded-lg border focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        <div className="bg-background/50 p-4 rounded-lg border border-border">
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Font Size
          </label>
          <div className="space-y-2">
            <Input
              type="range"
              min="8"
              max="72"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full bg-background rounded-full appearance-none cursor-pointer"
            />
            <p className="text-sm text-foreground/80">{`${fontSize}px`}</p>
          </div>
        </div>

        <div className="bg-background/50 p-4 rounded-lg border border-border">
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Font Weight
          </label>
          <div className="space-y-2">
            <Input
              type="range"
              min="100"
              max="900"
              step="100"
              value={fontWeight}
              onChange={(e) => setFontWeight(Number(e.target.value))}
              className="w-full bg-background rounded-full appearance-none cursor-pointer"
            />
            <p className="text-sm text-foreground/80">{`${fontWeight}`}</p>
          </div>
        </div>

        <div className="bg-background/50 p-4 rounded-lg border border-border">
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Text Opacity
          </label>
          <div className="space-y-2">
            <Input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={parseFloat(textOpacity) / 100}
              onChange={(e) =>
                setTextOpacity(`${Math.round(Number(e.target.value) * 100)}%`)
              }
              className="w-full bg-background rounded-full appearance-none cursor-pointer"
            />
            <p className="text-sm text-foreground/80">{`${textOpacity}`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
