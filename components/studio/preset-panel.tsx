"use client";

import { useStudio } from "@/app/store/studio";
import { gradientToCss } from "@/lib/gradient";
import { getReadableTextColor } from "@/lib/match-palette";
import { PRESET_GROUPS } from "@/lib/studio-options";
import { ThemeSwitch } from "./theme-switch";

export function PresetPanel() {
  const design = useStudio((state) => state.design);
  const update = useStudio((state) => state.update);
  const current = gradientToCss(design);

  return (
    <aside
      aria-label="Presets"
      className="order-2 flex shrink-0 flex-col lg:order-none lg:min-h-0"
    >
      <div className="scrollbar-soft flex gap-4 overflow-x-auto px-4 py-3 lg:min-h-0 lg:flex-1 lg:flex-col lg:gap-6 lg:overflow-x-hidden lg:overflow-y-auto lg:pt-1">
        {PRESET_GROUPS.map((group) => (
          <section key={group.name}>
            <h2 className="mb-2 text-xs text-muted-foreground">{group.name}</h2>
            <div className="flex gap-3 lg:grid lg:grid-cols-2">
              {group.presets.map(({ name, ...gradient }) => {
                const css = gradientToCss(gradient);
                return (
                  <button
                    key={name}
                    aria-pressed={css === current}
                    onClick={() =>
                      update({
                        ...gradient,
                        textColor: getReadableTextColor(
                          design.textColor,
                          gradient.colors,
                        ),
                      })
                    }
                    className="group w-20 shrink-0 text-left outline-none lg:w-auto"
                  >
                    <span
                      style={{ background: css }}
                      className="block aspect-[8/5] rounded-lg shadow-[inset_0_0_0_1px_var(--hairline)] ring-offset-2 ring-offset-background transition-[box-shadow,filter] group-hover:brightness-110 group-focus-visible:ring-2 group-focus-visible:ring-ring group-aria-pressed:ring-2 group-aria-pressed:ring-foreground/80"
                    />
                    <span className="mt-1.5 block text-xs text-muted-foreground transition-colors group-hover:text-foreground group-aria-pressed:text-foreground">
                      {name}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <div className="hidden border-t p-4 lg:block">
        <ThemeSwitch />
      </div>
    </aside>
  );
}
