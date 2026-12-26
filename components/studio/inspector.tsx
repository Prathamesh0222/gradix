"use client";

import { useStudio } from "@/app/store/studio";
import { Segmented } from "@/components/ui/segmented";
import { FramePanel } from "./frame-panel";
import { FramePosition } from "./frame-position";
import { GradientPanel } from "./gradient-panel";
import { TextPanel } from "./text-panel";

export function Inspector() {
  const tab = useStudio((state) => state.tab);
  const setTab = useStudio((state) => state.setTab);

  return (
    <aside
      aria-label="Design controls"
      className="order-3 flex min-h-0 flex-1 flex-col lg:order-none"
    >
      <div className="px-4 pb-1">
        <Segmented
          label="Panel"
          value={tab}
          onChange={setTab}
          options={[
            { value: "gradient", label: "Gradient" },
            { value: "frame", label: "Frame" },
            { value: "text", label: "Text" },
          ]}
        />
      </div>
      <div className="scrollbar-soft relative min-h-0 flex-1 overflow-y-auto">
        {tab === "gradient" && <GradientPanel />}
        {tab === "frame" && (
          <>
            <FramePanel />
            <FramePosition className="border-t lg:hidden" />
          </>
        )}
        {tab === "text" && <TextPanel />}
      </div>
      <FramePosition className="hidden shrink-0 border-t lg:block" />
    </aside>
  );
}
