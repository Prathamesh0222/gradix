"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Cross, Moon, PaintBucket, Share, Sun, Text, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { useTheme } from "next-themes";

interface ContentTypes {
  type: "Gradient" | "Text" | "Export";
}

export const Gradient = () => {
  const [color, setColor] = useState<string>("red");
  const [isColorPickerOpen, setIsColorPickerOpen] = useState<boolean>(false);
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
        pickupRef.current &&
        !pickupRef.current.contains(event.target as Node)
      ) {
        setIsColorPickerOpen(false);
      }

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
              <div className="relative" ref={pickupRef}>
                <label className="text-sm text-muted-foreground">
                  Background Color
                </label>
                <div className="flex items-center gap-3 mt-1">
                  <Button
                    onClick={() => setIsColorPickerOpen((prev) => !prev)}
                    style={{ backgroundColor: color }}
                    className="w-8 h-8 rounded-full cursor-pointer"
                  ></Button>
                  {isColorPickerOpen && (
                    <div
                      className="absolute top-12 left-1/2 transform -translate-x-1/2 z-10"
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <HexColorPicker
                        color={color}
                        onChange={setColor}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  )}
                  <Input
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="bg-background rounded-xl"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label className="text-muted-foreground text-sm mb-2 block">
                  Text
                </label>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full h-24 p-2 bg-background rounded-md resize-none overflow-hidden"
                  placeholder="Enter your text..."
                />
                <div className="my-4" ref={textColorPickupRef}>
                  <label className="text-sm text-muted-foreground">
                    Text Color
                  </label>
                  <div className="flex gap-3 relative mt-1">
                    <Button
                      onClick={() => setIsTextColorPickerOpen((prev) => !prev)}
                      style={{ backgroundColor: textColor }}
                      className="w-8 h-8 rounded-full cursor-pointer"
                    ></Button>
                    {isTextColorPickerOpen && (
                      <div
                        className="absolute top-12 left-0 z-10"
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
                      className="bg-background rounded-xl"
                    />
                  </div>
                </div>
                <label className="text-muted-foreground text-sm">
                  Font Size
                </label>
                <Input
                  type="range"
                  min="8"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full h-8 bg-background appearance-none cursor-pointer rounded-xl"
                />
                <p className="text-muted-foreground text-sm">{`${fontSize}px`}</p>
                <div className="mt-4">
                  <label className="text-muted-foreground text-sm">
                    Font Weight
                  </label>
                  <Input
                    type="range"
                    min="100"
                    max="900"
                    step={"100"}
                    value={fontWeight}
                    onChange={(e) => setFontWeight(Number(e.target.value))}
                    className="w-full h-8 bg-background appearance-none cursor-pointer rounded-xl"
                  />
                  <p className="text-muted-foreground text-sm">{`${fontWeight}`}</p>
                </div>
                <div className="mt-4">
                  <label className="text-muted-foreground text-sm">
                    Text Opacity
                  </label>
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
                    className="w-full h-8 bg-background appearance-none cursor-pointer rounded-xl"
                  />
                  <p className="text-muted-foreground text-sm">{`${textOpacity}`}</p>
                </div>
              </div>
            </div>
          )}
          {selectType?.type === "Gradient" && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">
                  Gradient Direction
                </label>
                <Input
                  type="range"
                  min={"0"}
                  max={"360"}
                  value={gradientDirection}
                  onChange={(e) => setGradientDirection(Number(e.target.value))}
                  className="w-full h-8 bg-background appearance-none cursor-pointer"
                />
                <p className="text-muted-foreground text-sm">{`${gradientDirection}°`}</p>
              </div>
              <div>
                {gradientColors.map((color, index) => (
                  <div key={index} className="flex items-center gap-2 relative">
                    <Button
                      onClick={() => setOpenColorPickerIndex(index)}
                      style={{ backgroundColor: color }}
                      className="w-8 h-8 rounded-full cursor-pointer"
                    />
                    <button
                      onClick={() => {
                        const newColors = gradientColors.filter(
                          (_, i) => i !== index
                        );
                        setGradientColors(newColors);
                      }}
                      className="text-red-500 hover:text-red-600"
                    >
                      <X />
                    </button>
                    {openColorPickerIndex === index && (
                      <div className="absolute top-10 left-0 z-10">
                        <HexColorPicker
                          color={color}
                          onChange={(newColor) => {
                            const newColors = [...gradientColors];
                            newColors[index] = newColor;
                            setGradientColors(newColors);
                          }}
                        />
                        <button
                          onClick={() => setOpenColorPickerIndex(null)}
                          className="mt-2 px-2 py-1 bg-neutral-800 rounded"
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
                  className="px-2 py-1 bg-neutral-800 rounded mt-2"
                >
                  Add Color
                </button>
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
              background:
                selectType?.type === "Gradient" ? generateGradientCSS() : color,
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
