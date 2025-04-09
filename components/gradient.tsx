"use client";
import { Command, Monitor, Smartphone } from "lucide-react";
import { useState } from "react";
import { TextTools } from "./TextTools";
import { useTextStore } from "@/app/store/textState";
import { GradientTools } from "./GradientTools";
import { useGradientState } from "@/app/store/gradientState";
import { ExportTools } from "./ExportTools";
import { SelectButton } from "./SelectButton";
import { useSelectState } from "@/app/store/selectState";

export const Gradient = () => {
  const [isPhonePreview, setIsPhonePreview] = useState<boolean>(false);
  const { fontSize, fontWeight, text, textOpacity, textColor, fontFamily } =
    useTextStore();
  const { type } = useSelectState();
  const { gradientDirection, gradientColors, gradientType } =
    useGradientState();

  const generateGradientCSS = () => {
    if (gradientType === "radial") {
      return `radial-gradient(circle, ${gradientColors.join(", ")})`;
    }

    return `linear-gradient(${gradientDirection}deg, ${gradientColors.join(
      ", "
    )})`;
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="col-span-12 md:hidden flex justify-center items-center p-4 shadow-sm hover:shadow-md transition-all mx-2 mt-2">
        <div className="flex gap-2">
          <div className="bg-blue-700 md:p-1 p-1.5 rounded-full">
            <Command className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-semibold">Gradix</h1>
        </div>
      </div>

      <div className="md:w-full mx-3 md:mx-0 md:mr-2 rounded-xl md:border my-2 md:dark:border-gray-100/20 md:border-gray-300 md:bg-[#f4f5f4] md:dark:bg-neutral-900 relative h-[calc(100vh-330px)] md:h-[calc(100vh-18px)] order-1 md:order-2">
        <div className="absolute md:top-2 top-4 md:right-2 right-4 z-10">
          <button
            onClick={() => setIsPhonePreview(!isPhonePreview)}
            className="hidden md:block md:p-3 p-2 rounded-lg bg-background hover:bg-secondary/80 transition-all duration-200 border shadow-sm"
          >
            {isPhonePreview ? (
              <Monitor className="w-5 h-5" />
            ) : (
              <Smartphone className="w-5 h-5" />
            )}
          </button>
        </div>
        <div className="flex justify-center items-center h-full p-3 md:p-8">
          <div
            className={`gradient-preview ${
              isPhonePreview
                ? "w-[180px] lg:w-[300px] md:w-[300px] h-[360px] lg:h-[480px] md:h-[600px]"
                : "w-full lg:w-1/2 md:w-5/4 h-[300px] lg:h-1/2 md:h-3/4"
            } flex justify-center text-center items-center rounded-xl lg:rounded-2xl shadow-xl lg:shadow-2xl transform transition-all duration-300 ease-in-out overflow-hidden relative`}
            style={{
              background: generateGradientCSS(),
            }}
          >
            <div
              className="flex justify-center items-center h-full p-4 md:p-8 text-center"
              style={{
                fontSize: `${fontSize}px`,
                fontWeight: fontWeight,
                opacity: textOpacity,
                color: textColor,
                fontFamily: fontFamily,
              }}
            >
              {text}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:max-w-[300px] md:min-w-[280px] gap-4 md:mx-2 my-2 mx-6 h-[calc(100vh-400px)] md:h-[calc(100vh-18px)] order-2 md:order-1">
        <div className="hidden md:flex items-center border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2">
            <div className="bg-blue-700 p-2  rounded-full">
              <Command className="text-white w-5 h-5" />
            </div>
            <h1 className="md:text-lg text-xl font-semibold">Gradix</h1>
          </div>
        </div>

        <div>
          <SelectButton />
        </div>

        <div className="flex-1 flex flex-col items-center md:gap-2 gap-4 border dark:border-gray-100/20 border-gray-300 bg-[#f4f5f4] dark:bg-neutral-900 rounded-xl md:p-2 p-4 overflow-y-auto scrollbar-hide">
          {type === "Text" && <TextTools />}
          {type === "Gradient" && <GradientTools />}
          {type === "Export" && <ExportTools />}
        </div>
      </div>
    </div>
  );
};
