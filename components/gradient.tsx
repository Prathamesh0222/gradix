"use client";
import { Button } from "@/components/ui/button";
import {
  Command,
  Monitor,
  Moon,
  PaintBucket,
  Share,
  Smartphone,
  Sun,
  Text,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";
import { TextTools } from "./TextTools";
import { useTextStore } from "@/app/store/textState";
import { GradientTools } from "./GradientTools";
import { useGradientState } from "@/app/store/gradientState";
import { ExportTools } from "./ExportTools";

interface ContentTypes {
  type: "Gradient" | "Text" | "Export";
}

export const Gradient = () => {
  const [isPhonePreview, setIsPhonePreview] = useState<boolean>(false);
  const { fontSize, fontWeight, text, textOpacity, textColor } = useTextStore();
  const [selectType, setSelectType] = useState<ContentTypes>({ type: "Text" });
  const { setTheme, theme } = useTheme();
  const { gradientDirection, gradientColors } = useGradientState();

  const generateGradientCSS = () => {
    return `linear-gradient(${gradientDirection}deg, ${gradientColors.join(
      ", "
    )})`;
  };

  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="col-span-12 md:hidden flex justify-center items-center border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-2xl p-3 shadow-sm hover:shadow-md transition-all mx-3 mt-2">
        <div className="flex gap-2">
          <div className="bg-blue-700 p-1.5 rounded-full">
            <Command className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-semibold tracking-tighter">Gradix</h1>
        </div>
      </div>
      <div className="col-span-12 md:col-span-4 lg:col-span-3 xl:col-span-2 flex flex-col gap-4 my-2 mx-3 order-2 md:order-1">
        <div className="hidden md:flex items-center border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex gap-2">
            <div className="bg-blue-700 p-1.5 rounded-full">
              <Command className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tighter">Gradix</h1>
          </div>
        </div>
        <div className="flex justify-center items-center gap-2 border dark:border-gray-100/20 bg-[#f4f5f4] dark:bg-neutral-900 border-gray-300 rounded-2xl py-4 px-5 shadow-sm hover:shadow-md transition-shadow">
          <Button
            onClick={() => setSelectType({ type: "Text" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 ${
              selectType.type === "Text" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <Text className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Gradient" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 ${
              selectType.type === "Gradient" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <PaintBucket className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Export" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 ${
              selectType.type === "Export" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <Share className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4"
          >
            {theme === "light" ? (
              <Moon className="w-5 h-5 text-black" />
            ) : (
              <Sun className="w-5 h-5 text-white" />
            )}
          </Button>
        </div>
        <div className="flex flex-col justify-center items-center gap-4 border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-xl p-4">
          {selectType?.type === "Text" && <TextTools />}
          {selectType?.type === "Gradient" && <GradientTools />}
          {selectType?.type === "Export" && <ExportTools />}
        </div>
      </div>

      {/* Right Panel - Preview */}
      <div className="col-span-12 md:col-span-8 lg:col-span-9 xl:col-span-10 my-2 mx-3 md:mx-0 md:mr-3 rounded-xl border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 relative order-1 md:order-2">
        <div className="absolute top-4 right-4 z-10">
          <button
            onClick={() => setIsPhonePreview(!isPhonePreview)}
            className="p-2 rounded-lg bg-background hover:bg-secondary/80 transition-all duration-200 border shadow-sm"
          >
            {isPhonePreview ? (
              <Monitor className="w-5 h-5" />
            ) : (
              <Smartphone className="w-5 h-5" />
            )}
          </button>
        </div>
        <div className="flex justify-center items-center h-[550px] md:h-full p-8">
          <div
            className={`${
              isPhonePreview ? "w-[300px] h-[600px]" : "w-4xl md:w-3/4 h-3/4"
            } flex justify-center text-center items-center rounded-2xl shadow-2xl transform transition-all duration-300 ease-in-out overflow-hidden relative gradient-preview `}
            style={{
              background: generateGradientCSS(),
            }}
          >
            <div
              className="flex justify-center items-center h-full p-8"
              style={{
                fontSize: `${fontSize}px`,
                fontWeight: fontWeight,
                opacity: textOpacity,
                color: textColor,
                textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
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
