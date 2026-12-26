import {
  BAR_COLORS,
  getBarDots,
  shadowColor,
  type Frame,
  type FrameSettings,
} from "./frame";

export function drawFrame(
  ctx: OffscreenCanvasRenderingContext2D,
  image: HTMLImageElement,
  frame: Frame,
  { frameBar, tiltX, tiltY }: FrameSettings,
) {
  const { width, height } = ctx.canvas;

  if (tiltX === 0 && tiltY === 0) {
    const { canvas, padding } = drawFlatFrame(image, frame, frameBar);
    ctx.drawImage(canvas, frame.x - padding, frame.y - padding);
    return;
  }

  const gl = getTiltContext();
  gl.canvas.width = width;
  gl.canvas.height = height;

  const maxSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const flat = drawFlatFrame(image, frame, frameBar, maxSize);
  try {
    drawTilted(gl, flat, frame, tiltX, tiltY, width, height);
    ctx.drawImage(gl.canvas, 0, 0, width, height);
  } finally {
    gl.canvas.width = 1;
    gl.canvas.height = 1;
  }
}

let tiltContext: WebGL2RenderingContext | null = null;

function getTiltContext() {
  if (!tiltContext || tiltContext.isContextLost())
    tiltContext = new OffscreenCanvas(1, 1).getContext("webgl2");
  if (!tiltContext) throw new Error("WebGL is not available");
  return tiltContext;
}

interface FlatFrame {
  canvas: HTMLCanvasElement;
  padding: number;
}

function drawFlatFrame(
  image: HTMLImageElement,
  frame: Frame,
  bar: FrameSettings["frameBar"],
  maxSize = Infinity,
): FlatFrame {
  const padding = Math.ceil(
    Math.max(...frame.shadows.map(({ y, blur }) => y + blur * 1.5)),
  );
  const fullWidth = frame.width + padding * 2;
  const fullHeight = frame.height + padding * 2;
  const scale = Math.min(1, maxSize / Math.max(fullWidth, fullHeight));

  const canvas = document.createElement("canvas");
  canvas.width = Math.floor(fullWidth * scale);
  canvas.height = Math.floor(fullHeight * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");

  const left = padding * scale;
  const top = padding * scale;
  const width = frame.width * scale;
  const height = frame.height * scale;
  const barHeight = frame.barHeight * scale;
  const outline = new Path2D();
  outline.roundRect(left, top, width, height, frame.radius * scale);

  const offscreen = canvas.width + width;
  for (const { y, blur, opacity } of frame.shadows.toReversed()) {
    ctx.save();
    ctx.shadowColor = shadowColor(opacity);
    ctx.shadowBlur = blur * scale;
    ctx.shadowOffsetX = offscreen;
    ctx.shadowOffsetY = y * scale;
    ctx.translate(-offscreen, 0);
    ctx.fill(outline);
    ctx.restore();
  }

  ctx.globalCompositeOperation = "destination-out";
  ctx.fill(outline);
  ctx.globalCompositeOperation = "source-over";

  ctx.save();
  ctx.clip(outline);
  if (bar !== "none") {
    ctx.fillStyle = BAR_COLORS[bar];
    ctx.fillRect(left, top, width, barHeight);
    for (const dot of getBarDots(barHeight)) {
      ctx.fillStyle = dot.color;
      ctx.beginPath();
      ctx.arc(left + dot.x, top + dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, left, top + barHeight, width, height - barHeight);
  ctx.restore();

  return { canvas, padding };
}

const VERTEX_SHADER = `#version 300 es
in vec4 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = position;
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D frame;
in vec2 vUv;
out vec4 color;
void main() {
  color = texture(frame, vUv);
}`;

function drawTilted(
  gl: WebGL2RenderingContext,
  { canvas, padding }: FlatFrame,
  frame: Frame,
  tiltX: number,
  tiltY: number,
  width: number,
  height: number,
) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("WebGL shader could not be created");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw new Error("WebGL program could not be linked");
  gl.useProgram(program);

  const project = createProjection(frame, tiltX, tiltY, width, height);
  const halfWidth = frame.width / 2 + padding;
  const halfHeight = frame.height / 2 + padding;
  const vertices = [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].flatMap(([sideX, sideY]) => [
    ...project(sideX * halfWidth, sideY * halfHeight),
    (sideX + 1) / 2,
    (sideY + 1) / 2,
  ]);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  const uv = gl.getAttribLocation(program, "uv");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 4, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(uv);
  gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 24, 16);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    gl.LINEAR_MIPMAP_LINEAR,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");
  if (anisotropy)
    gl.texParameterf(
      gl.TEXTURE_2D,
      anisotropy.TEXTURE_MAX_ANISOTROPY_EXT,
      gl.getParameter(anisotropy.MAX_TEXTURE_MAX_ANISOTROPY_EXT),
    );

  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  const error = gl.getError();
  gl.deleteTexture(texture);
  gl.deleteBuffer(buffer);
  gl.deleteProgram(program);
  if (error !== gl.NO_ERROR) throw new Error("WebGL drawing failed");
}

function createProjection(
  frame: Frame,
  tiltX: number,
  tiltY: number,
  width: number,
  height: number,
) {
  const a = (tiltX * Math.PI) / 180;
  const b = (tiltY * Math.PI) / 180;
  const centerX = ((frame.x + frame.width / 2) / width) * 2 - 1;
  const centerY = ((frame.y + frame.height / 2) / height) * 2 - 1;

  return (x: number, y: number) => {
    const turnedX = x * Math.cos(b);
    const depth = -x * Math.sin(b);
    const turnedY = y * Math.cos(a) - depth * Math.sin(a);
    const z = y * Math.sin(a) + depth * Math.cos(a);
    const w = 1 - z / frame.perspective;
    return [
      centerX * w + (turnedX * 2) / width,
      -(centerY * w + (turnedY * 2) / height),
      0,
      w,
    ];
  };
}
