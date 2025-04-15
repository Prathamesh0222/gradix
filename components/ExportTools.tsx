import { useState } from "react";
import { Button } from "./ui/button";
import DomToImage from "dom-to-image";

export const ExportTools = () => {
  const [resolution, setResolution] = useState<
    "480p" | "720p" | "1080p" | "2k" | "4k" | "8k"
  >("1080p");

  const handleExport = async () => {
    const element = document.querySelector(".gradient-preview") as HTMLElement;
    if (!element) {
      console.error("Element not found!");
      return;
    }

    const resolutions = {
      "480p": { width: 854, height: 480 },
      "720p": { width: 1280, height: 720 },
      "1080p": { width: 1920, height: 1080 },
      "2k": { width: 2560, height: 1440 },
      "4k": { width: 3840, height: 2160 },
      "8k": { width: 7680, height: 4320 },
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
    <div className="w-full">
      <div className="bg-background/60 p-4 rounded-xl border shadow-sm transition-all hover:shadow-md">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          <Button
            onClick={() => setResolution("480p")}
            className={`p-8 ${
              resolution === "480p"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>SD</h1>
              <p className="text-xs text-muted-foreground">480p</p>
            </span>
          </Button>
          <Button
            onClick={() => setResolution("720p")}
            className={`p-8 ${
              resolution === "720p"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>HD</h1>
              <p className="text-xs text-muted-foreground">720p</p>
            </span>
          </Button>
          <Button
            onClick={() => setResolution("1080p")}
            className={`p-8 ${
              resolution === "1080p"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>Full HD</h1>
              <p className="text-xs text-muted-foreground">1080p</p>
            </span>
          </Button>
          <Button
            onClick={() => setResolution("2k")}
            className={`p-8 ${
              resolution === "2k"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>Quad HD</h1>
              <p className="text-xs text-muted-foreground">2K</p>
            </span>
          </Button>
          <Button
            onClick={() => setResolution("4k")}
            className={`p-8 ${
              resolution === "4k"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>UHD</h1>
              <p className="text-xs text-muted-foreground">4K</p>
            </span>
          </Button>
          <Button
            onClick={() => setResolution("8k")}
            className={`p-8 ${
              resolution === "8k"
                ? "bg-primary text-white dark:text-black"
                : "bg-background hover:bg-secondary/80 dark:text-white text-black"
            }`}
          >
            <span>
              <h1>8K UHD</h1>
              <p className="text-xs text-muted-foreground">8K</p>
            </span>
          </Button>
        </div>
        <Button
          onClick={handleExport}
          className="w-full mt-4 bg-primary text-white dark:text-black hover:bg-primary/90"
        >
          Download Gradient ({resolution})
        </Button>
      </div>
    </div>
  );
};
