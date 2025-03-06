"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Moon, PaintBucket, Plus, Share, Sun, Text, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { useTheme } from "next-themes";

interface ContentTypes {
  type: "Gradient" | "Text" | "Export";
}

export const Gradient = () => {
  const [isTextColorPickerOpen, setIsTextColorPickerOpen] =
    useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(40);
  const [fontWeight, setFontWeight] = useState<number>(400);
  const [text, setText] = useState<string>("Player");
  const [textOpacity, setTextOpacity] = useState<string>("90%");
  const [textColor, setTextColor] = useState<string>("#ffffff");
  const [selectType, setSelectType] = useState<ContentTypes>({ type: "Text" });
  const pickupRef = useRef<HTMLDivElement>(null);
  const textColorPickupRef = useRef<HTMLDivElement>(null);
  const { setTheme, theme } = useTheme();
  const [gradientColors, setGradientColors] = useState<string[]>([
    "#ff0000",
    "#0000ff",
  ]);
  const [gradientDirection, setGradientDirection] = useState<number>(90);
  const [openColorPickerIndex, setOpenColorPickerIndex] = useState<
    number | null
  >(null);

  const generateGradientCSS = () => {
    return `linear-gradient(${gradientDirection}deg, ${gradientColors.join(
      ", "
    )})`;
  };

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
    <div className="grid grid-cols-12 h-screen">
      <div className="md:col-span-4 lg:col-span-2 flex flex-col gap-4 my-2 mx-3">
        <div className="flex justify-center items-center gap-4 border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-xl p-4">
          <Button
            onClick={() => setSelectType({ type: "Text" })}
            className="bg-background hover:bg-secondary cursor-pointer transition-colors hover:duration-200"
          >
            <Text className="dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Gradient" })}
            className="bg-background hover:bg-secondary cursor-pointer transition-colors hover:duration-200"
          >
            <PaintBucket className="dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Export" })}
            className="bg-background hover:bg-secondary cursor-pointer transition-colors hover:duration-200"
          >
            <Share className="dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="bg-background hover:bg-secondary cursor-pointer transition-colors hover:duration-200"
          >
            {theme === "light" ? (
              <Moon className="text-black" />
            ) : (
              <Sun className="text-white" />
            )}
          </Button>
        </div>
        <div className="flex flex-col justify-center items-center gap-4 border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-xl p-4">
          {selectType?.type === "Text" && (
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
                  className="bg-background/50 p-4 rounded-lg border border-border"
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
                        className="absolute top-20 left-4 z-10 shadow-xl rounded-lg overflow-hidden"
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
                        setTextOpacity(
                          `${Math.round(Number(e.target.value) * 100)}%`
                        )
                      }
                      className="w-full bg-background rounded-full appearance-none cursor-pointer"
                    />
                    <p className="text-sm text-foreground/80">{`${textOpacity}`}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {selectType?.type === "Gradient" && (
            <div className="space-y-6">
              <div className="bg-background/50 p-4 rounded-lg border border-border">
                <label className="text-sm font-medium text-foreground/80 mb-2 block">
                  Gradient Direction
                </label>
                <div className="flex items-center gap-4">
                  <Input
                    type="range"
                    min="0"
                    max="360"
                    value={gradientDirection}
                    onChange={(e) =>
                      setGradientDirection(Number(e.target.value))
                    }
                    className="w-full bg-background rounded-full appearance-none cursor-pointer"
                  />
                  <div className="w-16 px-3 py-1.5 bg-background rounded-md text-sm text-foreground/80 border border-border">
                    {gradientDirection}°
                  </div>
                </div>
              </div>

              <div className="bg-background/50 p-4 rounded-lg border border-border">
                <label className="text-sm font-medium text-foreground/80 mb-2 block">
                  Gradient Colors
                </label>
                <div className="space-y-3">
                  {gradientColors.map((color, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 relative"
                    >
                      <Button
                        onClick={() => setOpenColorPickerIndex(index)}
                        style={{ backgroundColor: color }}
                        className="w-9 h-9 rounded-full cursor-pointer border-2 border-background shadow-sm hover:scale-105 transition-transform"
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
                        <div className="absolute top-12 left-0 z-10 bg-background p-4 rounded-lg shadow-lg border">
                          <HexColorPicker
                            color={color}
                            onChange={(newColor) => {
                              const newColors = [...gradientColors];
                              newColors[index] = newColor;
                              setGradientColors(newColors);
                            }}
                            className="w-full"
                          />
                          <button
                            onClick={() => setOpenColorPickerIndex(null)}
                            className="mt-2 w-full px-3 py-1.5 text-sm bg-background hover:bg-background/80 rounded-md border border-border transition-colors"
                          >
                            Close
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setGradientColors([...gradientColors, "#000000"])
                    }
                    className="w-full px-3 py-1.5 text-sm bg-background hover:bg-background/80 rounded-md border flex items-center justify-center gap-1 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Add Color
                  </button>
                </div>
              </div>
            </div>
          )}
          {selectType?.type === "Export" && <div>hello there</div>}
        </div>
      </div>
      <div className="md:col-span-8 lg:col-span-10 my-2 mr-3 rounded-xl border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900">
        <div className="flex justify-center items-center h-full">
          <div
            className="w-2/4 h-2/4 rounded-lg shadow-lg"
            style={{
              background: generateGradientCSS(),
            }}
          >
            <div
              className="flex justify-center items-center h-full"
              style={{
                fontSize: `${fontSize}px`,
                fontWeight: fontWeight,
                opacity: textOpacity,
                color: textColor,
              }}
            >
              {text}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
