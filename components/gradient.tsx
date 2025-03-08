"use client";
import { Button } from "@/components/ui/button";
import {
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
import domToImage from "dom-to-image";

interface ContentTypes {
  type: "Gradient" | "Text" | "Export";
}

export const Gradient = () => {
  const [isPhonePreview, setIsPhonePreview] = useState<boolean>(false);
  const { fontSize, fontWeight, text, textOpacity, textColor } = useTextStore();
  const [selectType, setSelectType] = useState<ContentTypes>({ type: "Text" });
  const { setTheme, theme } = useTheme();
  const { gradientDirection, gradientColors } = useGradientState();
  const [resolution, setResolution] = useState<"720p" | "1080p" | "4k">(
    "1080p"
  );

  const handleExport = async () => {
    const element = document.querySelector(".gradient-preview") as HTMLElement;
    if (!element) {
      console.error("Element not found!");
      return;
    }

    const resolutions = {
      "720p": { width: 1280, height: 720 },
      "1080p": { width: 1920, height: 1080 },
      "4k": { width: 3840, height: 2160 },
    };

    const { width, height } = resolutions[resolution];

    try {
      const image = await domToImage.toPng(element, {
        quality: 1,
        bgcolor: "#ffffff",
        width,
        height,
      });

      const link = document.createElement("a");
      link.href = image;
      link.download = `gradient_${resolution}.png`;
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
    }
  };

  const generateGradientCSS = () => {
    return `linear-gradient(${gradientDirection}deg, ${gradientColors.join(
      ", "
    )})`;
  };

  return (
    <div className="grid grid-cols-12 h-screen">
      <div className="md:col-span-4 lg:col-span-2 flex flex-col gap-4 my-2 mx-3">
        <div className="flex justify-center items-center gap-3 border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow">
          <Button
            onClick={() => setSelectType({ type: "Text" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 ${
              selectType.type === "Text" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <Text className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Gradient" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 ${
              selectType.type === "Gradient" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <PaintBucket className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setSelectType({ type: "Export" })}
            className={`p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 ${
              selectType.type === "Export" ? "ring-2 ring-primary/50" : ""
            }`}
          >
            <Share className="w-5 h-5 dark:text-white text-black" />
          </Button>
          <Button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2.5 rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200"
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
          {selectType?.type === "Export" && (
            <div className="w-full space-y-4">
              <div className="flex gap-2">
                <Button
                  onClick={() => setResolution("720p")}
                  className={`flex-1 ${
                    resolution === "720p" ? "bg-primary text-white" : ""
                  }`}
                >
                  720p
                </Button>
                <Button
                  onClick={() => setResolution("1080p")}
                  className={`flex-1 ${
                    resolution === "1080p"
                      ? "bg-primary text-white dark:text-black"
                      : ""
                  }`}
                >
                  1080p
                </Button>
                <Button
                  onClick={() => setResolution("4k")}
                  className={`flex-1 ${
                    resolution === "4k" ? "bg-primary text-white" : ""
                  }`}
                >
                  4K
                </Button>
              </div>
              <Button onClick={handleExport} className="w-full">
                Download Gradient ({resolution})
              </Button>
            </div>
          )}
        </div>
      </div>
      <div className="md:col-span-8 lg:col-span-10 my-2 mr-3 rounded-xl border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 relative">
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
        <div className="flex justify-center items-center h-full p-8">
          <div
            className={`${
              isPhonePreview ? "w-[300px] h-[600px]" : "w-3/4 h-3/4"
            } flex justify-center text-center items-center rounded-2xl shadow-2xl transform transition-all duration-300 ease-in-out overflow-hidden relative gradient-preview`}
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
