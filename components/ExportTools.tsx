import { useState } from "react";
import { Button } from "./ui/button";
import DomToImage from "dom-to-image";
import { Upload, Download } from "lucide-react";

export const ExportTools = () => {
  const [resolution, setResolution] = useState<
    | "480p"
    | "720p"
    | "1080p"
    | "2k"
    | "4k"
    | "8k"
    | "iphone12"
    | "iphone14"
    | "iphone15"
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
      iphone12: { width: 1170, height: 2532 },
      iphone14: { width: 1179, height: 2556 },
      iphone15: { width: 1179, height: 2556 },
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
      <div className="bg-background/60 backdrop-blur-lg p-4 rounded-2xl border border-white/10 shadow-xl transition-all hover:shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Upload size={15} className="text-primary" />
            <h2 className="text-sm text-foreground/90">Export Options</h2>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-medium text-foreground/90 mb-4">
              Desktop Resolutions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { id: "480p", name: "SD", res: "480p" },
                { id: "720p", name: "HD", res: "720p" },
                { id: "1080p", name: "Full HD", res: "1080p" },
                { id: "2k", name: "Quad HD", res: "2K" },
                { id: "4k", name: "UHD", res: "4K" },
                { id: "8k", name: "8K UHD", res: "8K" },
              ].map((item) => (
                <Button
                  key={item.id}
                  onClick={() => setResolution(item.id as any)}
                  className={`p-4 h-auto transition-all ${
                    resolution === item.id
                      ? "bg-primary dark:text-black shadow-lg shadow-primary/25"
                      : "bg-white/5 hover:bg-white/10 dark:text-white text-black border"
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs opacity-70">{item.res}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-foreground/90 mb-4">
              iPhone Resolutions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { id: "iphone12", name: "iPhone 12", res: "1170×2532" },
                { id: "iphone14", name: "iPhone 14", res: "1179×2556" },
                { id: "iphone15", name: "iPhone 15", res: "1179×2556" },
              ].map((item) => (
                <Button
                  key={item.id}
                  onClick={() => setResolution(item.id as any)}
                  className={`p-4 h-auto transition-all ${
                    resolution === item.id
                      ? "bg-primary text-white dark:text-black shadow-lg shadow-primary/25"
                      : "bg-white/5 hover:bg-white/10 dark:text-white text-black border"
                  }`}
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs opacity-70">{item.res}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleExport}
            className="w-full py-6 mt-6 bg-primary dark:text-black text-white hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
          >
            <Download size={18} />
            <span>Download {resolution.toUpperCase()}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
