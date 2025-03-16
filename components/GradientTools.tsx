"use client";

import { useGradientState } from "@/app/store/gradientState";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { HexColorPicker } from "react-colorful";
import { Plus, X, Circle, MoveHorizontal } from "lucide-react";
import { useEffect, useRef } from "react";

export const GradientTools = () => {
  const {
    gradientColors,
    openColorPickerIndex,
    gradientDirection,
    gradientType,
    setGradientDirection,
    setGradientColors,
    setOpenColorPickerIndex,
    setGradientType,
  } = useGradientState();

  const gradientRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openColorPickerIndex !== null) {
        const currentRef = gradientRef.current[openColorPickerIndex];
        if (currentRef && !currentRef.contains(event.target as Node)) {
          setOpenColorPickerIndex(null);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openColorPickerIndex, setOpenColorPickerIndex]);

  return (
    <div className="space-y-6 w-full">
      {gradientType === "linear" && (
        <div className="bg-background/50 p-4 rounded-lg border">
          <label className="text-sm font-medium text-foreground/80 mb-2 block">
            Gradient Direction
          </label>
          <div className="flex items-center gap-4">
            <Input
              type="range"
              min="0"
              max="360"
              value={gradientDirection}
              onChange={(e) => setGradientDirection(Number(e.target.value))}
              className="w-full bg-background rounded-full appearance-none cursor-pointer"
            />
            <div className="w-16 px-3 py-1.5 bg-background rounded-md text-sm text-foreground/80 border">
              {gradientDirection}°
            </div>
          </div>
        </div>
      )}

      <div className="bg-background/50 p-4 rounded-lg border">
        <label className="text-sm font-medium text-foreground/80 mb-2 block">
          Gradient Type
        </label>
        <div className="flex gap-2">
          <Button
            onClick={() => setGradientType("linear")}
            variant={gradientType === "linear" ? "default" : "secondary"}
            className="flex-1"
          >
            <MoveHorizontal className="w-4 h-4 mr-2" />
            Linear
          </Button>
          <Button
            onClick={() => setGradientType("radial")}
            variant={gradientType === "radial" ? "default" : "secondary"}
            className="flex-1"
          >
            <Circle className="w-4 h-4 mr-2" />
            Radial
          </Button>
        </div>
      </div>

      <div className="bg-background/50 p-4 rounded-lg border">
        <label className="text-sm font-medium text-foreground/80 mb-2 block">
          Gradient Colors
        </label>
        <div className="space-y-3">
          {gradientColors.map((color, index) => {
            return (
              <div
                ref={(el) => {
                  gradientRef.current[index] = el;
                }}
                key={index}
                className="flex items-center gap-3 relative"
              >
                <Button
                  onClick={() => setOpenColorPickerIndex(index)}
                  style={{ backgroundColor: color }}
                  className="w-9 h-9 rounded-full cursor-pointer border-2 border-background shadow-sm hover:scale-105 transition-transform"
                />
                <Input
                  type="text"
                  value={color}
                  onChange={(e) => {
                    const newColors = [...gradientColors];
                    newColors[index] = e.target.value;
                    setGradientColors(newColors);
                  }}
                  className="px-2 py-1.5 text-sm bg-background rounded-md border"
                />
                <button
                  onClick={() => {
                    const newColors = gradientColors.filter(
                      (_, i) => i !== index
                    );
                    setGradientColors(newColors);
                  }}
                  className="p-1.5 rounded-md hover:bg-red-500/10 text-red-500 hover:text-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                {openColorPickerIndex === index && (
                  <div className="absolute md:top-12 left-0 z-10 bg-background p-4 rounded-lg shadow-lg border">
                    <HexColorPicker
                      color={color}
                      onChange={(newColor) => {
                        const newColors = [...gradientColors];
                        newColors[index] = newColor;
                        setGradientColors(newColors);
                      }}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full"
                    />
                    <button
                      onClick={() => setOpenColorPickerIndex(null)}
                      className="mt-2 w-full px-3 py-1.5 text-sm bg-background hover:bg-background/80 rounded-md border transition-colors"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          <button
            onClick={() => {
              const randomColor =
                "#" + Math.floor(Math.random() * 0xffffff).toString(16);
              setGradientColors([...gradientColors, randomColor]);
            }}
            className="w-full px-3 py-1.5 text-sm bg-background hover:bg-background/80 rounded-md border flex items-center justify-center gap-1 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Color
          </button>
        </div>
      </div>
    </div>
  );
};
