"use client";
import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";

export const Gradient = () => {
  const [color, setColor] = useState<string>("white");
  const [isPickerOpen, setIsPickerOpen] = useState<boolean>(false);
  const pickupRef = useRef<HTMLDivElement>(null);

  const handleColor = (color: string) => {
    setColor(color);
  };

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
          <button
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
          </button>
          <input className="border rounded-xl p-2" />
        </div>
      </div>
      <div className="col-span-10 my-2 mr-3 rounded-xl border border-gray-100/20 bg-neutral-900">
        <div className="flex justify-center items-center h-full">
          <div
            className="w-3/4 h-3/4 rounded-lg shadow-lg"
            style={{ backgroundColor: color }}
          ></div>
        </div>
      </div>
    </div>
  );
};
