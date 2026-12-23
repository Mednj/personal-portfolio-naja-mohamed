import { useEffect, useRef, useState } from "react";
import portrait240 from "../../assets/portrait-240.webp";
import portrait480 from "../../assets/portrait-480.webp";
import sheetUrl from "../../assets/portrait-points.webp";
import { prefersReducedMotion } from "../../lib/motion";

/*
 * portrait-points.webp holds three squares side by side: the photo with its backdrop removed, its
 * depth map (brighter = closer to the viewer) and its cutout mask.
 */

const vertexShader = `
attribute vec2 aPlace;
attribute vec3 aColor;
attribute float aDepth;
attribute float aCover;
attribute vec3 aSeed;
uniform vec2 uTurn;
uniform vec2 uPointer;
uniform float uPush;
uniform float uSpread;
uniform float uSize;
uniform float uDark;
varying vec3 vColor;

void main() {
  vec3 p = vec3(aPlace, (aDepth - 0.6) * 0.6);
  // Cancels the perspective when the portrait faces forward, so at rest it matches the photo exactly.
  p.xy *= 1.0 - p.z * 0.2;

  float s = clamp(uSpread * 1.7 - aSeed.x * 0.7, 0.0, 1.0);
  float angle = aSeed.y * 6.2832;
  p += s * vec3(cos(angle), sin(angle), aSeed.z * 2.0 - 1.0) * (0.2 + aSeed.z * 0.8);

  float cy = cos(uTurn.x), sy = sin(uTurn.x), cx = cos(uTurn.y), sx = sin(uTurn.y);
  p = vec3(cy * p.x + sy * p.z, p.y, cy * p.z - sy * p.x);
  p = vec3(p.x, cx * p.y + sx * p.z, cx * p.z - sx * p.y);

  vec2 away = p.xy - uPointer;
  // Only the neck and shoulders ripple under the pointer; the face and hair stay intact.
  float push = uPush * exp(-dot(away, away) / 0.05) * smoothstep(0.02, -0.12, aPlace.y);
  p.xy += vec2(cos(angle), sin(angle)) * push * aSeed.z * 0.09;
  p.z += push * aSeed.z * 0.12;

  float w = 1.0 - p.z * 0.2;
  gl_Position = vec4(p.xy * 0.8, -p.z * 0.4 * w, w);

  float edge = smoothstep(-1.0, -0.62, aPlace.y) * smoothstep(1.0, 0.8, abs(aPlace.x));
  vec2 border = abs(gl_Position.xy / w);
  float inside = smoothstep(1.0, 0.7, max(border.x, border.y));
  // GL draws a size of 0 as one pixel, so faded points move out of view instead.
  if (aSeed.z * 0.92 > edge) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  float stretch = 1.0 + abs(uTurn.x) * 1.8;
  gl_PointSize = uSize * aCover * stretch * mix(1.0, inside, s) / w;

  vec3 onDark = pow(aColor, vec3(0.9));
  vec3 onLight = aColor * 0.97;
  vColor = mix(onLight, onDark, uDark);
}`;

const fragmentShader = `
precision mediump float;
varying vec3 vColor;
void main() {
  if (length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vec4(vColor, 1.0);
}`;

function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

/** Samples the sheet on a jittered grid: x, y, r, g, b, depth, cover, then three random seeds per point. */
function samplePoints(image: HTMLImageElement, grid: number) {
  const size = image.naturalHeight;
  const canvas = document.createElement("canvas");
  canvas.width = size * 3;
  canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("2D canvas unavailable");
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, size * 3, size);
  const points: number[] = [];
  for (let row = 0; row < grid; row++) {
    for (let column = 0; column < grid; column++) {
      const x = (column + 0.5 + (Math.random() - 0.5) * 0.15) / grid;
      const y = (row + 0.5 + (Math.random() - 0.5) * 0.15) / grid;
      const pixel = (Math.floor(y * size) * size * 3 + Math.floor(x * size)) * 4;
      const depth = data[pixel + size * 4];
      const cover = data[pixel + size * 8] / 255;
      if (cover < 0.15) continue;
      points.push(x * 2 - 1, 1 - y * 2, data[pixel] / 255, data[pixel + 1] / 255, data[pixel + 2] / 255);
      points.push(depth / 255, 0.45 + 0.55 * cover, Math.random(), Math.random(), Math.random());
    }
  }
  return new Float32Array(points);
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "WebGL link failed");
  return program;
}

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/** Starts the portrait on `canvas`. It only draws while something is moving. Returns a cleanup function. */
function startPortrait(canvas: HTMLCanvasElement, image: HTMLImageElement, onLost: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) throw new Error("WebGL unavailable");
  const grid = canvas.clientWidth < 520 ? 300 : 440;
  const points = samplePoints(image, grid);
  const count = points.length / 10;
  const program = createProgram(gl);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  let offset = 0;
  for (const [name, length] of [["aPlace", 2], ["aColor", 3], ["aDepth", 1], ["aCover", 1], ["aSeed", 3]] as const) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, length, gl.FLOAT, false, 40, offset * 4);
    offset += length;
  }
  gl.enable(gl.DEPTH_TEST);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uTurn = uniform("uTurn");
  const uPointer = uniform("uPointer");
  const uPush = uniform("uPush");
  const uSpread = uniform("uSpread");
  const uSize = uniform("uSize");
  const uDark = uniform("uDark");

  const pointer = { x: 0, y: 0 };
  const target = { turnX: 0, turnY: 0, x: 0, y: 0, push: 0 };
  const now = { turnX: -0.3, turnY: 0, x: 0, y: 0, push: 0, intro: 1 };
  let swayFrom = 0;
  let scrolled = 0;
  let frame = 0;
  let last = 0;
  let visible = false;

  const draw = (time: number) => {
    frame = 0;
    const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
    last = time;
    if (!swayFrom) swayFrom = time;
    const ease = (rate: number) => 1 - Math.exp(-dt * rate);
    now.turnX += (target.turnX - now.turnX) * ease(5);
    now.turnY += (target.turnY - now.turnY) * ease(5);
    now.x += (target.x - now.x) * ease(14);
    now.y += (target.y - now.y) * ease(14);
    now.push += (target.push - now.push) * ease(6);
    now.intro = Math.max(0, now.intro - dt / 1.7);

    // A slow turn that fades out, so the depth shows even before anyone touches it.
    const age = (time - swayFrom) / 1000;
    const swaying = age < 9 ? Math.sin(age * 1.5) * 0.2 * Math.exp(-age / 3.2) : 0;
    const spread = Math.max(now.intro ** 3, scrolled * 0.75);

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(uTurn, now.turnX + swaying + scrolled * 0.4, now.turnY);
    gl.uniform2f(uPointer, now.x, now.y);
    gl.uniform1f(uPush, now.push);
    gl.uniform1f(uSpread, spread);
    gl.uniform1f(uSize, (canvas.width * 0.8 * 1.6) / grid);
    gl.uniform1f(uDark, document.documentElement.classList.contains("dark") ? 1 : 0);
    gl.drawArrays(gl.POINTS, 0, count);

    const settled =
      now.intro === 0 &&
      age >= 9 &&
      Math.abs(target.turnX - now.turnX) + Math.abs(target.turnY - now.turnY) + Math.abs(target.push - now.push) < 0.002 &&
      Math.abs(target.x - now.x) + Math.abs(target.y - now.y) < 0.002;
    if (settled) last = 0;
    else wake();
  };
  const wake = () => {
    if (!frame && visible) frame = window.requestAnimationFrame(draw);
  };

  const onMove = (e: PointerEvent) => {
    if (!visible || (e.pointerType !== "mouse" && e.target !== canvas)) return;
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = 1 - ((e.clientY - r.top) / r.height) * 2;
    const inside = Math.abs(pointer.x) < 1 && Math.abs(pointer.y) < 1;
    target.turnX = clamp(pointer.x * 0.15, -0.2, 0.2);
    target.turnY = clamp(-pointer.y * 0.07, -0.09, 0.09);
    target.x = pointer.x / 0.8;
    target.y = pointer.y / 0.8;
    if (now.push < 0.02) Object.assign(now, { x: target.x, y: target.y });
    target.push = inside ? 1 : 0;
    wake();
  };
  const onRelease = (e: PointerEvent) => {
    if (e.type !== "pointerleave" && e.pointerType === "mouse") return;
    target.turnX = 0;
    target.turnY = 0;
    target.push = 0;
    wake();
  };
  const onScroll = () => {
    const r = canvas.getBoundingClientRect();
    const next = clamp((-r.top / r.height - 0.12) / 0.75);
    if (next === scrolled) return;
    scrolled = next;
    wake();
  };

  const page = document.documentElement;
  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    wake();
  });
  resize.observe(canvas);
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    wake();
  });
  view.observe(canvas);
  const theme = new MutationObserver(wake);
  theme.observe(page, { attributes: true, attributeFilter: ["class"] });
  const lost = (e: Event) => {
    e.preventDefault();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);
  window.addEventListener("pointerdown", onMove, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onRelease);
  window.addEventListener("pointercancel", onRelease);
  page.addEventListener("pointerleave", onRelease);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  return () => {
    window.cancelAnimationFrame(frame);
    frame = -1;
    resize.disconnect();
    view.disconnect();
    theme.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    window.removeEventListener("pointerdown", onMove);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onRelease);
    window.removeEventListener("pointercancel", onRelease);
    page.removeEventListener("pointerleave", onRelease);
    window.removeEventListener("scroll", onScroll);
  };
}

/**
 * Particle portrait: the photo as thousands of points with real depth. It turns towards the
 * pointer, parts around it, and scatters as the page scrolls on. Falls back to the photo when
 * WebGL is missing or the visitor prefers reduced motion.
 */
export function ParticlePortrait({ alt }: { alt: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [photo, setPhoto] = useState(prefersReducedMotion);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let cancelled = false;
    let stop = () => {};
    loadImage(sheetUrl)
      .then((image) => {
        if (!cancelled) stop = startPortrait(canvas, image, () => setPhoto(true));
      })
      .catch(() => {
        if (!cancelled) setPhoto(true);
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, [photo]);

  return (
    <div className="particle-portrait">
      {photo ? (
        <img
          src={portrait480}
          srcSet={`${portrait240} 240w, ${portrait480} 480w`}
          sizes="(min-width: 1024px) 40vw, 80vw"
          alt={alt}
          width={480}
          height={480}
        />
      ) : (
        <canvas ref={ref} role="img" aria-label={alt} />
      )}
    </div>
  );
}
