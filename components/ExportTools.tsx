import { useState } from "react";
import { Button } from "./ui/button";
import DomToImage from "dom-to-image";

export const ExportTools = () => {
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
      const image = await DomToImage.toPng(element, {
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

  return (
    <div className="w-full space-y-4">
      <div className="flex gap-2">
        <Button
          onClick={() => setResolution("720p")}
          className={`flex-1 ${
            resolution === "720p"
              ? "bg-primary text-white dark:text-black"
              : "bg-secondary text-black dark:text-white dark:hover:text-black hover:text-white"
          }`}
        >
          720p
        </Button>
        <Button
          onClick={() => setResolution("1080p")}
          className={`flex-1 ${
            resolution === "1080p"
              ? "bg-primary text-white dark:text-black"
              : "bg-secondary text-black dark:text-white dark:hover:text-black hover:text-white"
          }`}
        >
          1080p
        </Button>
        <Button
          onClick={() => setResolution("4k")}
          className={`flex-1 ${
            resolution === "4k"
              ? "bg-primary text-white dark:text-black"
              : "bg-secondary text-black dark:text-white dark:hover:text-black hover:text-white"
          }`}
        >
          4K
        </Button>
      </div>
      <Button onClick={handleExport} className="w-full">
        Download Gradient ({resolution})
      </Button>
    </div>
  );
};
