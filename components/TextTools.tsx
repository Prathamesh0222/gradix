import { HexColorPicker } from "react-colorful";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useEffect, useRef, useState, useMemo } from "react";
import { useTextStore } from "@/app/store/textState";
import {
  Edit,
  Droplets,
  Type,
  Weight,
  Palette,
  CaseSensitive,
} from "lucide-react";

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
    fontFamily,
    setFontFamily,
  } = useTextStore();

  const textColorPickupRef = useRef<HTMLDivElement>(null);
  const [isTextColorPickerOpen, setIsTextColorPickerOpen] =
    useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const colorPresets = useMemo(
    () => [
      { name: "Pearl White", value: "#FFFFFF" },
      { name: "Midnight Black", value: "#000000" },
      { name: "Ocean Blue", value: "#0077CC" },
      { name: "Sunset Orange", value: "#FF5733" },
      { name: "Emerald Green", value: "#2ECC71" },
      { name: "Royal Purple", value: "#9B59B6" },
    ],
    []
  );

  const fontPresets = [
    { name: "Verdana", value: "Verdana, sans-serif" },
    { name: "Roboto", value: "var(--font-roboto)" },
    { name: "Onest", value: "var(--font-onest)" },
    { name: "Poppins", value: "var(--font-poppins)" },
    { name: "Inter", value: "var(--font-inter)" },
  ];

  const fontWeightPresets = [
    { name: "Light", value: 300 },
    { name: "Regular", value: 400 },
    { name: "Medium", value: 500 },
    { name: "Bold", value: 700 },
    { name: "Black", value: 900 },
  ];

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

  useEffect(() => {
    const preset = colorPresets.find(
      (p) => p.value.toLowerCase() === textColor.toLowerCase()
    );
    setActivePreset(preset?.name || null);
  }, [textColor, colorPresets]);

  return (
    <div className="w-full">
      <div className="md:mt-0 space-y-5">
        <div className="bg-background/60 p-4 rounded-xl border shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center mb-3">
            <Edit className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Text Content
            </label>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-24 p-3 bg-background/80 rounded-lg border focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none transition-all text-sm"
            placeholder="Enter your text here..."
          />
          <div className="mt-2 text-xs text-right text-foreground/60">
            {text.length} characters
          </div>
        </div>

        <div className="bg-background/60 p-4 rounded-xl border shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center mb-3">
            <CaseSensitive className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Font
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {fontPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setFontFamily(preset.value)}
                className={`py-2 px-1 text-center rounded-lg transition-all ${
                  preset.value
                } ${
                  fontFamily === preset.value
                    ? "bg-primary text-white dark:text-black font-semibold"
                    : "bg-background hover:bg-secondary/80"
                }`}
              >
                <span className="text-xs mt-1 block opacity-70">
                  {preset.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div
          className="bg-background/60 p-4 rounded-xl border shadow-sm hover:shadow-md transition-all relative"
          ref={textColorPickupRef}
        >
          <div className="flex items-center mb-3">
            <Palette className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Text Color
            </label>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Button
              onClick={() => setIsTextColorPickerOpen((prev) => !prev)}
              style={{ backgroundColor: textColor }}
              className="w-10 h-10 rounded-full cursor-pointer border border-background shadow-sm hover:scale-105 transition-transform p-0 relative overflow-hidden"
            >
              {textColor.toLowerCase() === "#ffffff" && (
                <div className="absolute inset-0 border border-gray-300 rounded-full"></div>
              )}
            </Button>
            <Input
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="bg-background/80 rounded-lg border focus:ring-2 focus:ring-primary/50 focus:border-primary h-10"
            />
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {colorPresets.map((preset) => (
              <button
                key={preset.name}
                onClick={() => setTextColor(preset.value)}
                style={{ backgroundColor: preset.value }}
                className={`w-8 h-8 rounded-full cursor-pointer transition-all ${
                  activePreset === preset.name
                    ? "ring-2 ring-primary ring-offset-2"
                    : "hover:scale-110"
                } ${
                  preset.value.toLowerCase() === "#ffffff"
                    ? "border border-gray-300"
                    : ""
                }`}
              />
            ))}
          </div>

          {isTextColorPickerOpen && (
            <div
              className="absolute top-32 left-4 z-10 bg-background p-4 rounded-xl shadow-xl"
              onMouseDown={(e) => e.preventDefault()}
            >
              <HexColorPicker
                color={textColor}
                onChange={setTextColor}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className="mb-3"
              />
              <div className="text-xs text-center text-foreground/70 mt-2">
                Click outside to close
              </div>
            </div>
          )}
        </div>

        <div className="bg-background/60 p-4 rounded-xl border shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center mb-3">
            <Type className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Font Size
            </label>
          </div>
          <div className="space-y-3">
            <div className="relative">
              <Input
                type="range"
                min="8"
                max="72"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full bg-background rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60 mt-1">
                <span>8px</span>
                <span>40px</span>
                <span>72px</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-xs">{fontSize}</span>
                </div>
                <p className="text-sm text-foreground/80">pixels</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-background/60 p-4 rounded-xl border shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center mb-3">
            <Weight className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Font Weight
            </label>
          </div>
          <div className="space-y-4 ">
            <div className="grid grid-cols-5 gap-2">
              {fontWeightPresets.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setFontWeight(preset.value)}
                  className={`py-2 px-1 text-center rounded-lg transition-all ${
                    fontWeight === preset.value
                      ? "bg-primary text-white dark:text-black font-semibold "
                      : "bg-background hover:bg-secondary/80"
                  }`}
                >
                  <span className="text-xs mt-1 block opacity-70">
                    {preset.value}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative">
              <Input
                type="range"
                min="100"
                max="900"
                step="100"
                value={fontWeight}
                onChange={(e) => setFontWeight(Number(e.target.value))}
                className="w-full bg-background rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60 mt-1">
                <span>Light</span>
                <span>Normal</span>
                <span>Bold</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-background/60 p-4 rounded-xl border shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center mb-3">
            <Droplets className="w-4 h-4 mr-2 text-primary" />
            <label className="text-sm font-medium text-foreground/90">
              Text Opacity
            </label>
          </div>
          <div className="space-y-3">
            <div className="relative">
              <Input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={parseFloat(textOpacity) / 100}
                onChange={(e) =>
                  setTextOpacity(`${Math.round(Number(e.target.value) * 100)}%`)
                }
                className="w-full bg-background rounded-full appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-foreground/60 mt-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {textOpacity}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
