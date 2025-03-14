import { Command } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="bg-blue-700 p-2 rounded-full">
          <Command className="text-white w-8 h-8 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
