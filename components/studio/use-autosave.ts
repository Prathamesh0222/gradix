import { useEffect } from "react";
import { useStudio } from "@/app/store/studio";
import { loadDesign, saveDesign } from "@/lib/saved-design";

const SAVE_DELAY_MS = 400;

export function useAutosave() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let saving = Promise.resolve();
    let isActive = true;
    let hasChanges = false;
    let hasWarned = false;

    const save = () => {
      clearTimeout(timer);
      if (!hasChanges) return;
      hasChanges = false;
      const { design, setNotice } = useStudio.getState();
      saving = saving
        .then(() => saveDesign(design))
        .catch(() => {
          if (hasWarned) return;
          hasWarned = true;
          setNotice("Your changes can't be saved in this browser.");
        });
    };

    const saveSoon = () => {
      hasChanges = true;
      clearTimeout(timer);
      timer = setTimeout(save, SAVE_DELAY_MS);
    };

    const saveWhenHidden = () => {
      if (document.visibilityState === "hidden") save();
    };

    const start = async () => {
      const { isReady, restore, setNotice } = useStudio.getState();
      if (!isReady) {
        const saved = await loadDesign().catch(() => {
          setNotice("Your last design couldn't be opened.");
          return null;
        });
        if (!isActive) return;
        restore(saved);
        if (useStudio.getState().past.length > 0) saveSoon();
      }
    };

    const unsubscribe = useStudio.subscribe((state, previous) => {
      if (previous.isReady && state.design !== previous.design) saveSoon();
    });
    document.addEventListener("visibilitychange", saveWhenHidden);
    start();

    return () => {
      isActive = false;
      save();
      unsubscribe();
      document.removeEventListener("visibilitychange", saveWhenHidden);
    };
  }, []);
}
