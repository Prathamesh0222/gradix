import { Command } from "lucide-react";
import { ExportMenu } from "./export-menu";
import { ThemeSwitch } from "./theme-switch";

export function TopBar({
  artworkRef,
}: {
  artworkRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between px-4 lg:col-span-3">
      <div className="flex items-center gap-2.5">
        <div className="grid size-7 place-items-center rounded-lg bg-blue-700 text-white shadow-raised">
          <Command className="size-4" aria-hidden />
        </div>
        <h1 className="text-[15px] font-semibold tracking-tight">Gradix</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="lg:hidden">
          <ThemeSwitch />
        </div>
        <ExportMenu artworkRef={artworkRef} />
      </div>
    </header>
  );
}
