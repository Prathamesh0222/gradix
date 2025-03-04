"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";

export const Gradient = () => {
  const [color, setColor] = useState<string>("red");
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(16);
  const pickupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickupRef.current &&
        !pickupRef.current.contains(event.target as Node)
      ) {
        setIsPickerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="col-span-2 flex flex-col justify-center items-center gap-4 border border-gray-100/20 bg-neutral-900 my-2 mx-3 rounded-xl">
        <div className="flex relative items-center gap-3" ref={pickupRef}>
          <Button
            onClick={() => setIsPickerOpen((prev) => !prev)}
            style={{ backgroundColor: color }}
            className="w-8 h-8 rounded-full cursor-pointer"
          >
            {isPickerOpen && (
              <div
                className="absolute top-12 left-1/2 transform -translate-x-1/2 z-10"
                onMouseDown={(e) => e.preventDefault()}
              >
                <HexColorPicker
                  color={color}
                  onChange={setColor}
                  onMouseDown={(e) => {
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                />
              </div>
            )}
          </Button>
          <Input className="border rounded-xl p-2" />
        </div>
        <div>
          <label>Font Size {fontSize}px</label>
          <Input
            type="range"
            min="8"
            max="72"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
      <div className="col-span-10 my-2 mr-3 rounded-xl border border-gray-100/20 bg-neutral-900">
        <div className="flex justify-center items-center h-full">
          <div
            className="w-2/4 h-2/4 rounded-lg shadow-lg"
            style={{ backgroundColor: color }}
          >
            <div
              className="flex justify-center "
              style={{
                fontSize: `${fontSize}px`,
              }}
            >
              Sample Text
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
