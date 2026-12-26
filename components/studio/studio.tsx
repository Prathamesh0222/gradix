"use client";

import { useEffect, useRef } from "react";
import { useStudio } from "@/app/store/studio";
import { Inspector } from "./inspector";
import { PresetPanel } from "./preset-panel";
import { Stage } from "./stage";
import { TopBar } from "./top-bar";
import { useAutosave } from "./use-autosave";
import { useImageInput } from "./use-image-input";

export function Studio() {
  const artworkRef = useRef<HTMLDivElement>(null);
  const isDragging = useImageInput();
  useAutosave();
  useUndoShortcuts();
  useUndoGestures();

  return (
    <div className="flex h-dvh flex-col overflow-hidden lg:grid lg:grid-cols-[232px_minmax(0,1fr)_288px] lg:grid-rows-[56px_minmax(0,1fr)]">
      <TopBar artworkRef={artworkRef} />
      <PresetPanel />
      <Stage artworkRef={artworkRef} isDragging={isDragging} />
      <Inspector />
    </div>
  );
}

function useUndoGestures() {
  useEffect(() => {
    const { beginGesture, endGesture } = useStudio.getState();
    const listeners = new AbortController();
    const options = { capture: true, signal: listeners.signal };
    window.addEventListener("pointerdown", beginGesture, options);
    window.addEventListener("pointerup", endGesture, options);
    window.addEventListener("pointercancel", endGesture, options);
    window.addEventListener("blur", endGesture, { signal: listeners.signal });
    return () => listeners.abort();
  }, []);
}

function useUndoShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const { target } = event;
      if (
        target instanceof Element &&
        target.matches("textarea, input:not([type=range]):not([type=radio])")
      )
        return;

      const key = event.key.toLowerCase();
      const { undo, redo } = useStudio.getState();
      if (key === "y" || (key === "z" && event.shiftKey)) redo();
      else if (key === "z") undo();
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
}
