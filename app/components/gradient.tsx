"use client";
import { useState } from "react";

export const Gradient = () => {
  const [color, setColor] = useState<string>("white");

  const colors = [
    { name: "Red", value: "red" },
    { name: "Green", value: "green" },
    { name: "Blue", value: "blue" },
    { name: "Yellow", value: "yellow" },
  ];

  const handleColor = (color: string) => {
    setColor(color);
  };

  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="col-span-2 flex justify-center items-center gap-4">
        {colors.map((color) => (
          <button
            onClick={() => handleColor(color.value)}
            style={{ backgroundColor: color.value }}
            className={`p-3 border rounded-xl`}
          ></button>
        ))}
      </div>
      <div
        className="col-span-10 m-10 rounded-xl"
        style={{ backgroundColor: color }}
      ></div>
    </div>
  );
};
