import { useStudio } from "@/app/store/studio";
import { loadImage } from "@/lib/load-image";

const TEXT_TOP = 11;

export async function addImageFile(file: File) {
  const { setNotice, setTab, update } = useStudio.getState();
  if (!file.type.startsWith("image/")) {
    setNotice("That file isn't an image. Try a PNG, JPG or WebP.");
    return;
  }

  const src = URL.createObjectURL(file);
  try {
    const { naturalWidth: width, naturalHeight: height } = await loadImage(src);
    if (!width || !height) throw new Error("The image has no size");

    const { design } = useStudio.getState();
    const makeRoomForText =
      !design.image && design.text.trim() !== "" && design.textY === 50;
    update({
      image: { src, name: file.name || "Pasted image", width, height },
      ...(makeRoomForText && { textY: TEXT_TOP, frameY: 59, frameSize: 70 }),
    });
    setNotice("");
    setTab("frame");
  } catch {
    URL.revokeObjectURL(src);
    setNotice("That image couldn't be opened. Try a PNG, JPG or WebP.");
  }
}

export function removeImage() {
  const { design, update } = useStudio.getState();
  update({
    image: null,
    ...(design.textY === TEXT_TOP && { textY: 50 }),
  });
}
