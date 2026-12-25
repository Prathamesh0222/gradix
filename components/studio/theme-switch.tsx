"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Segmented } from "@/components/ui/segmented";

const subscribe = () => () => {};

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <Segmented
      label="Theme"
      className="w-28"
      value={mounted ? theme : undefined}
      onChange={setTheme}
      options={[
        {
          value: "system",
          label: "Match system",
          icon: <Monitor className="size-3.5" />,
        },
        { value: "light", label: "Light", icon: <Sun className="size-3.5" /> },
        { value: "dark", label: "Dark", icon: <Moon className="size-3.5" /> },
      ]}
    />
  );
}
