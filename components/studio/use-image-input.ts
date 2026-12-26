import { useEffect, useState } from "react";
import { addImageFile } from "./add-image";

export function useImageInput() {
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const hasFiles = (event: DragEvent) =>
      event.dataTransfer?.types.includes("Files") ?? false;

    const onDragOver = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setIsDragging(true);
    };
    const onDragLeave = (event: DragEvent) => {
      if (event.relatedTarget === null) setIsDragging(false);
    };
    const onDrop = (event: DragEvent) => {
      if (!hasFiles(event)) return;
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer?.files[0];
      if (file) void addImageFile(file);
    };
    const onPaste = (event: ClipboardEvent) => {
      const { clipboardData, target } = event;
      const file = Array.from(clipboardData?.files ?? []).find(({ type }) =>
        type.startsWith("image/"),
      );
      if (!file) return;
      const isTypingText =
        target instanceof Element &&
        target.matches("textarea, input") &&
        clipboardData?.types.includes("text/plain");
      if (isTypingText) return;
      event.preventDefault();
      void addImageFile(file);
    };

    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    window.addEventListener("paste", onPaste);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("paste", onPaste);
    };
  }, []);

  return isDragging;
}
