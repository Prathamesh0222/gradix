"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/segmented";
import { GradientPanel } from "./gradient-panel";
import { TextPanel } from "./text-panel";

export function Inspector() {
  const [tab, setTab] = useState<"gradient" | "text">("gradient");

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
            { value: "text", label: "Text" },
          ]}
        />
      </div>
      <div className="scrollbar-soft min-h-0 flex-1 overflow-y-auto">
        {tab === "gradient" ? <GradientPanel /> : <TextPanel />}
      </div>
    </aside>
  );
}
