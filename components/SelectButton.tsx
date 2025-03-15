import { Moon, PaintBucket, Share, Sun, Text } from "lucide-react";
import { Button } from "./ui/button";
import { useTheme } from "next-themes";
import { useSelectState } from "@/app/store/selectState";

export const SelectButton = () => {
  const { setTheme, theme } = useTheme();
  const { setSelectType, type } = useSelectState();

  return (
    <div className="flex justify-center items-center gap-2 border dark:border-gray-100/20 bg-[#f4f5f4] dark:bg-neutral-900 border-gray-300 rounded-xl sm:rounded-2xl py-3 sm:py-4 px-3 sm:px-5 shadow-sm hover:shadow-md transition-shadow">
      <Button
        onClick={() => setSelectType("Text")}
        className={`rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 h-12 ${
          type === "Text" ? "ring-2 ring-primary/50" : ""
        }`}
      >
        <Text className="w-5 h-5 dark:text-white text-black" />
      </Button>
      <Button
        onClick={() => setSelectType("Gradient")}
        className={`md:p-2 p-2.5 md:rounded-lg rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 h-12 ${
          type === "Gradient" ? "ring-2 ring-primary/50" : ""
        }`}
      >
        <PaintBucket className="w-5 h-5 dark:text-white text-black" />
      </Button>
      <Button
        onClick={() => setSelectType("Export")}
        className={`md:p-2 p-2.5 md:rounded-lg rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 h-12 ${
          type === "Export" ? "ring-2 ring-primary/50" : ""
        }`}
      >
        <Share className="w-5 h-5 dark:text-white text-black" />
      </Button>
      <Button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="md:p-2 p-2.5 md:rounded-lg rounded-xl bg-background hover:bg-secondary/80 transition-all duration-200 w-1/4 h-12"
      >
        {theme === "light" ? (
          <Moon className="w-5 h-5 text-black" />
        ) : (
          <Sun className="w-5 h-5 text-white" />
        )}
      </Button>
    </div>
  );
};
