export interface FrameImage {
  src: string;
  name: string;
  width: number;
  height: number;
}

export type FrameBar = "none" | "light" | "dark";

export interface FrameSettings {
  image: FrameImage | null;
  frameSize: number;
  frameX: number;
  frameY: number;
  frameRadius: number;
  frameShadow: number;
  frameBar: FrameBar;
  tiltX: number;
  tiltY: number;
}

export const DEFAULT_FRAME: FrameSettings = {
  image: null,
  frameSize: 76,
  frameX: 50,
  frameY: 50,
  frameRadius: 2,
  frameShadow: 60,
  frameBar: "none",
  tiltX: 0,
  tiltY: 0,
};

export const BAR_COLORS = { light: "#eceef1", dark: "#26282d" };
export const BAR_DOTS = ["#ff5f57", "#febc2e", "#28c840"];

const BAR_RATIO = 0.034;

export function getFrame(
  settings: FrameSettings,
  image: FrameImage,
  artworkWidth: number,
  artworkHeight: number,
) {
  const { frameSize, frameX, frameY, frameRadius, frameShadow, frameBar } = settings;
  const unit = Math.min(artworkWidth, artworkHeight) / 100;
  const barRatio = frameBar === "none" ? 0 : BAR_RATIO;
  const heightRatio = image.height / image.width + barRatio;

  const width = Math.max(
    1,
    Math.round(
      (frameSize / 100) * Math.min(artworkWidth, artworkHeight / heightRatio),
    ),
  );
  const height = Math.max(1, Math.round(width * heightRatio));
  const strength = frameShadow / 100;

  return {
    x: Math.round((frameX / 100) * artworkWidth - width / 2),
    y: Math.round((frameY / 100) * artworkHeight - height / 2),
    width,
    height,
    barHeight: Math.round(width * barRatio),
    radius: Math.min(frameRadius * unit, width / 2, height / 2),
    perspective: Math.max(artworkWidth, artworkHeight) * 1.4,
    shadows: [
      { y: 0.3 * unit, blur: 1.2 * unit, opacity: 0.3 * strength },
      {
        y: 5 * unit * strength,
        blur: 12 * unit * strength,
        opacity: 0.55 * strength,
      },
    ],
  };
}

export type Frame = ReturnType<typeof getFrame>;

export function getBarDots(barHeight: number) {
  const radius = barHeight * 0.16;
  return BAR_DOTS.map((color, i) => ({
    color,
    radius,
    x: barHeight * (0.55 + i * 0.52),
    y: barHeight / 2,
  }));
}

export const shadowColor = (opacity: number) =>
  `rgb(0 0 0 / ${opacity.toFixed(3)})`;
