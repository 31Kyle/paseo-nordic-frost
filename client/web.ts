import { Platform } from "react-native";
import type { EffectsSettings } from "../shared/settings";

// This plugin typechecks without the DOM library. Declare only what this module uses.
interface DomRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

interface DomStyle {
  position: string;
  inset: string;
  top: string;
  left: string;
  width: string;
  height: string;
  pointerEvents: string;
  zIndex: string;
  display: string;
  backgroundColor: string;
  borderTopLeftRadius: string;
  borderRadius: string;
}

interface DomElement {
  id: string;
  tagName: string;
  style: DomStyle;
  textContent: string | null;
  clientWidth: number;
  clientHeight: number;
  scrollHeight: number;
  children: ArrayLike<DomElement>;
  parentElement: DomElement | null;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  removeAttribute(name: string): void;
  getBoundingClientRect(): DomRect;
  querySelector(selector: string): DomElement | null;
  querySelectorAll(selector: string): ArrayLike<DomElement>;
  closest(selector: string): DomElement | null;
  appendChild(child: DomElement): DomElement;
  remove(): void;
}

interface DomGradient {
  addColorStop(offset: number, color: string): void;
}

interface DomCtx2D {
  save(): void;
  restore(): void;
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clearRect(x: number, y: number, w: number, h: number): void;
  translate(x: number, y: number): void;
  rotate(angle: number): void;
  scale(x: number, y: number): void;
  beginPath(): void;
  closePath(): void;
  moveTo(x: number, y: number): void;
  lineTo(x: number, y: number): void;
  quadraticCurveTo(cpx: number, cpy: number, x: number, y: number): void;
  bezierCurveTo(cp1x: number, cp1y: number, cp2x: number, cp2y: number, x: number, y: number): void;
  arc(x: number, y: number, r: number, start: number, end: number): void;
  ellipse(x: number, y: number, rx: number, ry: number, rot: number, start: number, end: number): void;
  stroke(): void;
  fill(): void;
  clip(fillRule?: "nonzero" | "evenodd"): void;
  rect(x: number, y: number, w: number, h: number): void;
  createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number): DomGradient;
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): DomGradient;
  fillStyle: string | DomGradient;
  strokeStyle: string | DomGradient;
  lineWidth: number;
  lineCap: string;
  lineJoin: string;
  globalAlpha: number;
  globalCompositeOperation: string;
}

interface DomCanvas extends DomElement {
  width: number;
  height: number;
  getContext(type: "2d"): DomCtx2D | null;
}

interface DomMediaQueryList {
  matches: boolean;
  addEventListener(type: string, cb: () => void): void;
  removeEventListener(type: string, cb: () => void): void;
}

interface DomKeyEvent {
  key: string;
  shiftKey: boolean;
  isComposing?: boolean;
  target: DomElement | null;
}

interface DomMouseEvent {
  target: DomElement | null;
}

interface DomPointerEvent {
  clientX: number;
  clientY: number;
}

interface DomDocument {
  hidden: boolean;
  documentElement: DomElement;
  body: DomElement | null;
  head: DomElement | null;
  createElement(tag: "canvas"): DomCanvas;
  createElement(tag: "style"): DomElement;
  getElementById(id: string): DomElement | null;
  querySelectorAll(selector: string): ArrayLike<DomElement>;
  addEventListener(type: string, cb: (ev: never) => void, options?: { capture?: boolean; passive?: boolean }): void;
  removeEventListener(type: string, cb: (ev: never) => void, options?: { capture?: boolean; passive?: boolean }): void;
}

interface DomWindow {
  innerWidth: number;
  innerHeight: number;
  devicePixelRatio: number;
  document: DomDocument;
  requestAnimationFrame(cb: (now: number) => void): number;
  cancelAnimationFrame(id: number): void;
  getComputedStyle(el: DomElement): {
    backgroundColor: string;
    borderTopLeftRadius: string;
    display: string;
    visibility: string;
    opacity: string;
    overflowY: string;
  };
  matchMedia?(query: string): DomMediaQueryList;
  addEventListener(type: string, cb: () => void, options?: { passive?: boolean }): void;
  removeEventListener(type: string, cb: () => void, options?: { passive?: boolean }): void;
  setInterval(cb: () => void, ms: number): ReturnType<typeof setInterval>;
  clearInterval(id: ReturnType<typeof setInterval>): void;
}

const g = globalThis as unknown as {
  window?: DomWindow;
  document?: DomDocument;
  MutationObserver?: new (cb: () => void) => {
    observe(target: DomElement, opts: { childList: boolean; subtree: boolean }): void;
    disconnect(): void;
  };
};

interface Flake {
  layer: 0 | 1 | 2;
  idx: number;
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  angle: number;
  vAngle: number;
  alpha: number;
  cool: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  crystal: boolean;
  angle: number;
}

interface SwirlParticle {
  u: number;
  speed: number;
  spread: number;
  r: number;
  alpha: number;
}

interface Bulb {
  x: number;
  y: number;
  hang: number;
  kind: "warm" | "ice" | "ruby" | "pine";
  phase: number;
  speed: number;
}

interface SnowGlint {
  u: number; // relative x in [0, 1] along composer top edge
  yOff: number;
  phase: number;
  speed: number;
  r: number;
}

interface LandingFlake {
  u: number; // normalized x along composer width
  progress: number;
  speed: number;
  startY: number;
  swayAmp: number;
  phase: number;
  r: number;
}

interface ComposerSnapshot {
  rect: DomRect;
  radius: number;
  sendCenter: { x: number; y: number } | null;
  isTextComposer: boolean;
  pillRects: DomRect[];
}

interface UserBubbleSnapshot {
  rect: DomRect;
  radius: number;
  clipTop: number;
  clipBottom: number;
  seed: number;
}

interface CodeBlockSnapshot {
  rect: DomRect;
  radius: number;
  clipTop: number;
  clipBottom: number;
}

interface SidebarCrystal {
  x: number;
  y: number;
  r: number;
  vy: number;
  swayAmp: number;
  phase: number;
  angle: number;
  vAngle: number;
  alpha: number;
}

const BACK_CANVAS_ID = "nfc-frost-composer-canvas";
const FRONT_CANVAS_ID = "nfc-frost-snow-canvas";
const STYLE_ID = "nfc-frost-style";

// Nordic Frost Christmas main background (#0f1722)
const THEME_BG_RGB: readonly [number, number, number] = [15, 23, 34];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function parseRgb(color: string): readonly [number, number, number, number] | null {
  const m = color.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
}

function isNearNordicBg(color: string): boolean {
  const rgb = parseRgb(color);
  if (!rgb || rgb[3] < 0.5) return false;
  return (
    Math.abs(rgb[0] - THEME_BG_RGB[0]) <= 14 &&
    Math.abs(rgb[1] - THEME_BG_RGB[1]) <= 14 &&
    Math.abs(rgb[2] - THEME_BG_RGB[2]) <= 14
  );
}

function roundedRectPath(ctx: DomCtx2D, x: number, y: number, w: number, h: number, r: number): void {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function drawCrystal(ctx: DomCtx2D, x: number, y: number, r: number, angle: number, alpha: number): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.45);
  halo.addColorStop(0, "rgba(215, 240, 255, 0.42)");
  halo.addColorStop(1, "rgba(175, 222, 248, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(236, 248, 255, 0.94)";
  ctx.lineWidth = Math.max(0.7, r * 0.092);
  ctx.lineCap = "round";
  for (let k = 0; k < 6; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r, 0);
    ctx.moveTo(r * 0.56, 0);
    ctx.lineTo(r * 0.56 + r * 0.15, r * 0.26);
    ctx.moveTo(r * 0.56, 0);
    ctx.lineTo(r * 0.56 + r * 0.15, -r * 0.26);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawSparkle(ctx: DomCtx2D, x: number, y: number, r: number, alpha: number): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 0.85);
  glow.addColorStop(0, "rgba(235, 249, 255, 0.96)");
  glow.addColorStop(1, "rgba(180, 224, 248, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(235, 249, 255, 0.9)";
  ctx.lineWidth = 0.95;
  ctx.beginPath();
  ctx.moveTo(-r, 0);
  ctx.lineTo(r, 0);
  ctx.moveTo(0, -r);
  ctx.lineTo(0, r);
  ctx.stroke();
  ctx.restore();
}

// Feathered crystalline fern-snowflake peeking out from behind the top-left snowcap corner
function drawFeatheredSnowflake(ctx: DomCtx2D, x: number, y: number, r: number, alpha: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.18);
  ctx.globalAlpha = alpha;

  const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 1.15);
  halo.addColorStop(0, "rgba(210, 238, 255, 0.34)");
  halo.addColorStop(1, "rgba(170, 214, 245, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(224, 244, 255, 0.90)";
  ctx.lineCap = "round";
  for (let k = 0; k < 6; k++) {
    ctx.save();
    ctx.rotate((k * Math.PI) / 3);
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r, 0);
    ctx.stroke();

    const branches: readonly [number, number][] = [
      [0.34, 0.24],
      [0.54, 0.34],
      [0.72, 0.26],
      [0.86, 0.14],
    ];
    ctx.lineWidth = 0.85;
    for (const [pos, len] of branches) {
      const bx = r * pos;
      const bl = r * len;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + bl * 0.56, -bl * 0.72);
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + bl * 0.56, bl * 0.72);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// Delicate fern-like frost etching tucked inside composer corners
function drawCornerFernFrost(
  ctx: DomCtx2D,
  x: number,
  y: number,
  flipX: number,
  flipY: number,
  scale: number,
  alpha: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX * scale, flipY * scale);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(210, 236, 252, 0.62)";
  ctx.lineCap = "round";

  const fronds: readonly { ang: number; len: number; sub: number }[] = [
    { ang: 0.28, len: 38, sub: 5 },
    { ang: 0.66, len: 46, sub: 5 },
    { ang: 1.06, len: 34, sub: 4 },
    { ang: 1.44, len: 24, sub: 3 },
  ];

  for (const fr of fronds) {
    ctx.save();
    ctx.rotate(fr.ang);
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(fr.len, 0);
    ctx.stroke();

    ctx.lineWidth = 0.72;
    for (let i = 1; i <= fr.sub; i++) {
      const px = (fr.len * i) / (fr.sub + 0.7);
      const sl = (1 - i / (fr.sub + 2.3)) * 11;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px + sl * 0.64, -sl * 0.72);
      ctx.moveTo(px, 0);
      ctx.lineTo(px + sl * 0.64, sl * 0.72);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// 3D-shaded billowy snowcap mound with plump rounded outer-corner overhang
function drawSnowcapMound(
  ctx: DomCtx2D,
  x: number,
  y: number,
  w: number,
  peak: number,
  drip: number,
  alignRight: boolean,
): void {
  const buildPath = (offsetY: number) => {
    ctx.beginPath();
    if (!alignRight) {
      // Plump rounded teardrop drip hugging the left outer wall
      ctx.moveTo(x - 1.5, y + drip + offsetY);
      ctx.bezierCurveTo(
        x - 6.2,
        y + drip * 0.92 + offsetY,
        x - 7.8,
        y + drip * 0.32 + offsetY,
        x - 6.2,
        y + 1 + offsetY,
      );
      // Billowy double-hill snow crest staying strictly <= peak * 1.0 so pills never slice it flat
      ctx.bezierCurveTo(
        x - 4.5,
        y - peak * 0.88 + offsetY,
        x + w * 0.08,
        y - peak * 1.04 + offsetY,
        x + w * 0.22,
        y - peak * 0.84 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w * 0.32,
        y - peak * 0.62 + offsetY,
        x + w * 0.38,
        y - peak * 0.32 + offsetY,
        x + w * 0.48,
        y - peak * 0.44 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w * 0.58,
        y - peak * 0.62 + offsetY,
        x + w * 0.68,
        y - peak * 0.96 + offsetY,
        x + w * 0.80,
        y - peak * 0.72 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w * 0.89,
        y - peak * 0.48 + offsetY,
        x + w * 0.96,
        y - peak * 0.26 + offsetY,
        x + w,
        y - 0.5 + offsetY,
      );
      ctx.quadraticCurveTo(x + w + 3, y + 2.2 + offsetY, x + w - 2, y + 3.0 + offsetY);
      // Gently wavy underside hugging the rim without dropping over placeholder text
      ctx.bezierCurveTo(
        x + w * 0.78,
        y + 4.4 + offsetY,
        x + w * 0.60,
        y + 2.4 + offsetY,
        x + w * 0.44,
        y + 4.0 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w * 0.28,
        y + 5.6 + offsetY,
        x + 12,
        y + 2.8 + offsetY,
        x + 4.5,
        y + 9 + offsetY,
      );
      ctx.bezierCurveTo(
        x + 1.5,
        y + 13 + offsetY,
        x + 3.2,
        y + drip * 0.88 + offsetY,
        x - 1.5,
        y + drip + offsetY,
      );
    } else {
      // Plump rounded teardrop drip hugging the right outer wall
      ctx.moveTo(x + w + 1.5, y + drip + offsetY);
      ctx.bezierCurveTo(
        x + w + 6.2,
        y + drip * 0.92 + offsetY,
        x + w + 7.8,
        y + drip * 0.32 + offsetY,
        x + w + 6.2,
        y + 1 + offsetY,
      );
      // Billowy double-hill snow crest mirrored on the right
      ctx.bezierCurveTo(
        x + w + 4.5,
        y - peak * 0.88 + offsetY,
        x + w - w * 0.08,
        y - peak * 1.04 + offsetY,
        x + w - w * 0.22,
        y - peak * 0.82 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w - w * 0.32,
        y - peak * 0.56 + offsetY,
        x + w - w * 0.40,
        y - peak * 0.28 + offsetY,
        x + w - w * 0.50,
        y - peak * 0.46 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w - w * 0.60,
        y - peak * 0.66 + offsetY,
        x + w - w * 0.70,
        y - peak * 0.96 + offsetY,
        x + w - w * 0.82,
        y - peak * 0.68 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w - w * 0.90,
        y - peak * 0.44 + offsetY,
        x + w - w * 0.96,
        y - peak * 0.22 + offsetY,
        x,
        y - 0.5 + offsetY,
      );
      ctx.quadraticCurveTo(x - 3, y + 2.2 + offsetY, x + 2, y + 3.0 + offsetY);
      ctx.bezierCurveTo(
        x + w * 0.22,
        y + 4.4 + offsetY,
        x + w * 0.40,
        y + 2.4 + offsetY,
        x + w * 0.56,
        y + 4.0 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w * 0.72,
        y + 5.6 + offsetY,
        x + w - 12,
        y + 2.8 + offsetY,
        x + w - 4.5,
        y + 9 + offsetY,
      );
      ctx.bezierCurveTo(
        x + w - 1.5,
        y + 13 + offsetY,
        x + w - 3.2,
        y + drip * 0.88 + offsetY,
        x + w + 1.5,
        y + drip + offsetY,
      );
    }
    ctx.closePath();
  };

  // Soft contact shadow directly underneath the snow overhang
  ctx.save();
  buildPath(2.4);
  ctx.fillStyle = "rgba(4, 10, 18, 0.52)";
  ctx.fill();
  ctx.restore();

  // Main 3D shaded snow volume
  const grad = ctx.createLinearGradient(0, y - peak * 1.05, 0, y + 10);
  grad.addColorStop(0.0, "rgba(252, 254, 255, 1.0)");
  grad.addColorStop(0.40, "rgba(232, 245, 252, 0.98)");
  grad.addColorStop(0.76, "rgba(178, 210, 232, 0.95)");
  grad.addColorStop(1.0, "rgba(122, 162, 194, 0.92)");

  ctx.save();
  buildPath(0);
  ctx.fillStyle = grad;
  ctx.fill();

  // Crisp bright icy highlight clipped softly inside the snow silhouette
  ctx.clip();
  buildPath(1.1);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.94)";
  ctx.lineWidth = 2.0;
  ctx.stroke();

  // Cool blue ambient shading band along the underside overhang
  const underGrad = ctx.createLinearGradient(0, y - 1, 0, y + drip);
  underGrad.addColorStop(0, "rgba(115, 156, 192, 0)");
  underGrad.addColorStop(0.30, "rgba(102, 146, 184, 0.36)");
  underGrad.addColorStop(1, "rgba(88, 132, 172, 0.48)");
  ctx.fillStyle = underGrad;
  ctx.rect(x - 10, y - 1, w + 20, drip + 8);
  ctx.fill();
  ctx.restore();
}

// Graceful gossamer wind-mist ribbon curling above the right side of the composer
function drawWindRibbon(
  ctx: DomCtx2D,
  originX: number,
  originY: number,
  spanX: number,
  phase: number,
): void {
  const pulse = 0.72 + 0.28 * Math.sin(phase * 0.9);
  const drawStrand = (yOff: number, width: number, alpha: number) => {
    const grad = ctx.createLinearGradient(originX, originY, originX + spanX, originY - 38);
    grad.addColorStop(0.0, "rgba(170, 216, 245, 0)");
    grad.addColorStop(0.28, `rgba(195, 230, 252, ${alpha * pulse})`);
    grad.addColorStop(0.72, `rgba(218, 242, 255, ${alpha * 1.15 * pulse})`);
    grad.addColorStop(1.0, "rgba(180, 224, 248, 0)");
    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(originX, originY + yOff);
    ctx.bezierCurveTo(
      originX + spanX * 0.34,
      originY - 26 + yOff,
      originX + spanX * 0.66,
      originY + 8 + yOff,
      originX + spanX * 0.88,
      originY - 26 + yOff * 0.4,
    );
    ctx.bezierCurveTo(
      originX + spanX * 1.02,
      originY - 46 + yOff * 0.2,
      originX + spanX * 0.74,
      originY - 62,
      originX + spanX * 0.71,
      originY - 40,
    );
    ctx.stroke();
    ctx.restore();
  };
  drawStrand(0, 5.5, 0.08);
  drawStrand(-1, 2.1, 0.20);
  drawStrand(3.5, 1.3, 0.14);
}

function bulbPaletteRgb(kind: Bulb["kind"]): { outer: string; inner: string; core: string } {
  if (kind === "warm") {
    return { outer: "255,196,108", inner: "255,228,172", core: "255,236,194" };
  }
  if (kind === "ice") {
    return { outer: "138,214,252", inner: "220,246,255", core: "228,248,255" };
  }
  if (kind === "ruby") {
    return { outer: "228,76,82", inner: "255,158,162", core: "255,196,198" };
  }
  return { outer: "94,210,148", inner: "190,252,216", core: "206,255,226" };
}

// Delicate thin 3D snowcap resting along the top of a user message bubble
function drawThinBubbleSnow(
  ctx: DomCtx2D,
  rect: DomRect,
  radius: number,
  seed: number,
  time: number,
  reduced: boolean,
): void {
  const { left, top, right, width } = rect;
  const r = clamp(radius, 8, 18);
  const w = Math.min(width - 10, clamp(width * 0.54, 46, 150));
  const peak = clamp(3.6 + (seed % 3) * 0.85, 3.6, 5.6);
  const drip = 8.5 + (seed % 2) * 2.5;
  const startX = right - w;

  // Soft frosted highlight wrapping the upper edge of the bubble
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(left + r * 0.6, top + 0.6);
  ctx.lineTo(right - r, top + 0.6);
  ctx.quadraticCurveTo(right, top + 0.6, right, top + r);
  const rimGrad = ctx.createLinearGradient(left, top, right, top);
  rimGrad.addColorStop(0.0, "rgba(190, 226, 248, 0.16)");
  rimGrad.addColorStop(0.45, "rgba(210, 238, 255, 0.48)");
  rimGrad.addColorStop(1.0, "rgba(232, 248, 255, 0.68)");
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();

  // Right-shoulder delicate snow mound
  const buildPath = (offsetY: number) => {
    ctx.beginPath();
    ctx.moveTo(right + 0.8, top + drip + offsetY);
    ctx.bezierCurveTo(
      right + 3.4,
      top + drip * 0.82 + offsetY,
      right + 3.8,
      top + 2 + offsetY,
      right + 2.2,
      top - peak * 0.45 + offsetY,
    );
    ctx.bezierCurveTo(
      right + 0.6,
      top - peak * 0.96 + offsetY,
      right - w * 0.18,
      top - peak * 1.05 + offsetY,
      right - w * 0.36,
      top - peak * 0.62 + offsetY,
    );
    ctx.bezierCurveTo(
      right - w * 0.56,
      top - peak * 0.25 + offsetY,
      right - w * 0.72,
      top - peak * 0.68 + offsetY,
      startX,
      top + 0.2 + offsetY,
    );
    ctx.quadraticCurveTo(startX - 1.5, top + 1.8 + offsetY, startX + 3, top + 2.2 + offsetY);
    ctx.bezierCurveTo(
      startX + w * 0.28,
      top + 3.2 + offsetY,
      right - w * 0.32,
      top + 1.8 + offsetY,
      right - 5,
      top + 4.4 + offsetY,
    );
    ctx.quadraticCurveTo(right - 1, top + drip * 0.62 + offsetY, right + 0.8, top + drip + offsetY);
    ctx.closePath();
  };

  ctx.save();
  buildPath(1.5);
  ctx.fillStyle = "rgba(4, 10, 18, 0.38)";
  ctx.fill();
  ctx.restore();

  const grad = ctx.createLinearGradient(0, top - peak, 0, top + 6);
  grad.addColorStop(0.0, "rgba(250, 253, 255, 0.96)");
  grad.addColorStop(0.48, "rgba(224, 240, 250, 0.94)");
  grad.addColorStop(1.0, "rgba(150, 190, 218, 0.88)");
  ctx.save();
  buildPath(0);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Gentle single sparkle glint on the bubble crest
  const glintVal = reduced ? 0.45 : Math.sin(time * 1.15 + seed * 1.7);
  if (glintVal > 0.62) {
    const k = (glintVal - 0.62) / 0.38;
    drawSparkle(ctx, right - w * 0.24, top - peak * 0.52, 3.4, k * k * 0.58);
  }
}

class NordicFrostController {
  private settings: EffectsSettings;
  private running = false;
  private rafId: number | null = null;
  private scanTimer: ReturnType<typeof setInterval> | null = null;
  private backCanvas: DomCanvas | null = null;
  private backCtx: DomCtx2D | null = null;
  private frontCanvas: DomCanvas | null = null;
  private frontCtx: DomCtx2D | null = null;
  private styleEl: DomElement | null = null;
  private observer: { disconnect(): void } | null = null;
  private mediaQuery: DomMediaQueryList | null = null;
  private systemReducedMotion = false;
  private width = 1280;
  private height = 720;
  private lastTs = 0;
  private time = 0;
  private themeActive = true;

  private flakes: Flake[] = [];
  private burst: BurstParticle[] = [];
  private swirl: SwirlParticle[] = [];
  private glints: SnowGlint[] = [];
  private landing: LandingFlake[] = [];
  private bulbs: Bulb[] = [];
  private lastBulbLayoutKey = "";
  private codeRects: DomRect[] = [];
  private codeBlocks: CodeBlockSnapshot[] = [];
  private composers: ComposerSnapshot[] = [];
  private userBubbles: UserBubbleSnapshot[] = [];
  private activeSidebarRect: DomRect | null = null;
  private sidebarCrystals: SidebarCrystal[] = [];
  private scrollPending = false;
  private pointerX = -9999;
  private pointerY = -9999;
  private pointerVx = 0;
  private pointerVy = 0;
  private lastPointerTs = 0;
  private lastBrushPuffTs = 0;
  private lastTypeShakeTs = 0;
  private lastScrollShakeTs = 0;
  private idleStartTs = Date.now();

  private readonly onResize = () => this.resize();
  private readonly onScroll = () => {
    const win = g.window;
    if (!win || this.scrollPending) return;
    this.scrollPending = true;
    win.requestAnimationFrame(() => {
      this.scrollPending = false;
      this.scanDom();
      const now = Date.now();
      if (this.settings.userBubbleSnowEnabled && !this.shouldReduceMotion() && now - this.lastScrollShakeTs > 180) {
        this.lastScrollShakeTs = now;
        this.idleStartTs = now;
        for (let i = 0; i < Math.min(2, this.userBubbles.length); i++) {
          const b = this.userBubbles[i];
          if (b.rect.top > b.clipTop + 12 && b.rect.top < b.clipBottom - 12) {
            this.spawnPowder(b.rect.right - rand(10, Math.min(60, b.rect.width * 0.5)), b.rect.top, 2);
          }
        }
      }
    });
  };
  private readonly onPointerMove = (ev: never) => {
    if (!this.settings.enabled || !this.settings.pointerWindEnabled || this.shouldReduceMotion()) return;
    const e = ev as unknown as DomPointerEvent;
    const now = Date.now();
    if (this.lastPointerTs > 0) {
      const dtMs = Math.max(8, now - this.lastPointerTs);
      const dx = e.clientX - this.pointerX;
      const dy = e.clientY - this.pointerY;
      this.pointerVx = clamp((dx / dtMs) * 16, -28, 28);
      this.pointerVy = clamp((dy / dtMs) * 16, -22, 22);
      const speed = Math.hypot(dx, dy);
      if (speed > 4 && now - this.lastBrushPuffTs > 72) {
        this.checkBrushSnow(e.clientX, e.clientY, this.pointerVx, this.pointerVy, now);
      }
    }
    this.pointerX = e.clientX;
    this.pointerY = e.clientY;
    this.lastPointerTs = now;
  };
  private readonly onMediaChange = () => {
    this.systemReducedMotion = this.mediaQuery?.matches === true;
  };
  private readonly onKeyDown = (ev: never) => {
    if (!this.settings.enabled || this.shouldReduceMotion()) return;
    const e = ev as unknown as DomKeyEvent;
    const root = e.target?.closest('[data-testid="message-input-root"]');
    if (!root) return;
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      this.idleStartTs = Date.now();
      if (this.settings.sendFlurryEnabled) {
        this.triggerFlurryForElement(root);
      }
      return;
    }
    // Gentle powdery snow shake while typing
    const now = Date.now();
    if (this.settings.composerFrostEnabled && (e.key.length === 1 || e.key === "Backspace") && now - this.lastTypeShakeTs > 130) {
      this.lastTypeShakeTs = now;
      const win = g.window;
      if (!win) return;
      const card = this.findComposerCard(root, win) ?? root;
      const rect = card.getBoundingClientRect();
      if (rect.width > 120) {
        const dropX = Math.random() > 0.35
          ? rand(rect.left + 8, rect.left + Math.min(180, rect.width * 0.35))
          : rand(rect.right - Math.min(140, rect.width * 0.28), rect.right - 8);
        this.spawnPowder(dropX, rect.top + 1, 1 + (Math.random() > 0.6 ? 1 : 0));
      }
    }
  };
  private readonly onClick = (ev: never) => {
    if (!this.settings.enabled || !this.settings.sendFlurryEnabled) return;
    if (this.shouldReduceMotion()) return;
    const e = ev as unknown as DomMouseEvent;
    const target = e.target;
    if (!target) return;
    const root = target.closest('[data-testid="message-input-root"]');
    if (!root) return;
    const btn = target.closest('button, [role="button"]');
    if (!btn) return;
    const label = `${btn.getAttribute("aria-label") ?? ""} ${btn.getAttribute("data-testid") ?? ""} ${btn.textContent ?? ""}`;
    if (/send|submit|发送/i.test(label)) {
      this.triggerFlurryForElement(root);
    }
  };

  constructor(initial: EffectsSettings) {
    this.settings = { ...initial };
    this.initParticles();
  }

  private initParticles(): void {
    this.flakes = Array.from({ length: 210 }, (_, i) => {
      const layer: 0 | 1 | 2 = i < 105 ? 0 : i < 185 ? 1 : 2;
      return {
        layer,
        idx: i,
        x: rand(0, this.width),
        y: rand(0, this.height),
        r: layer === 0 ? rand(0.9, 1.75) : layer === 1 ? rand(1.85, 3.2) : rand(5.2, 8.6),
        vy: layer === 0 ? rand(18, 34) : layer === 1 ? rand(30, 56) : rand(36, 62),
        vx: layer === 0 ? rand(3, 8) : rand(7, 17),
        swayAmp: layer === 0 ? rand(7, 14) : rand(13, 24),
        swayFreq: rand(0.35, 0.85),
        phase: rand(0, Math.PI * 2),
        angle: rand(0, Math.PI * 2),
        vAngle: (Math.random() > 0.5 ? 1 : -1) * rand(0.16, 0.44),
        alpha: layer === 0 ? rand(0.24, 0.46) : layer === 1 ? rand(0.46, 0.78) : rand(0.44, 0.74),
        cool: Math.random() > 0.56,
      };
    });

    this.swirl = Array.from({ length: 28 }, () => ({
      u: Math.random(),
      speed: rand(0.11, 0.19),
      spread: rand(-12, 12),
      r: rand(0.95, 2.1),
      alpha: rand(0.36, 0.82),
    }));

    this.glints = Array.from({ length: 16 }, (_, i) => ({
      u: i < 8 ? rand(0.02, 0.34) : rand(0.68, 0.98),
      yOff: rand(-2, 4),
      phase: rand(0, Math.PI * 2),
      speed: rand(0.9, 1.8),
      r: rand(3.2, 6.2),
    }));

    this.landing = Array.from({ length: 16 }, () => ({
      u: rand(0.03, 0.97),
      progress: Math.random(),
      speed: rand(0.16, 0.28),
      startY: rand(75, 165),
      swayAmp: rand(7, 15),
      phase: rand(0, Math.PI * 2),
      r: rand(1.4, 2.6),
    }));

    this.sidebarCrystals = Array.from({ length: 2 }, (_, idx) => ({
      x: idx === 0 ? 78 : 212,
      y: idx === 0 ? 580 : 760,
      r: idx === 0 ? 15.5 : 12.5,
      vy: idx === 0 ? 11 : 8.5,
      swayAmp: idx === 0 ? 14 : 11,
      phase: idx * 2.4,
      angle: rand(0, Math.PI * 2),
      vAngle: idx === 0 ? 0.14 : -0.11,
      alpha: idx === 0 ? 0.34 : 0.26,
    }));
  }

  private spawnPowder(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.burst.push({
        x: x + rand(-6, 6),
        y: y + rand(-2, 2),
        vx: rand(-14, 18),
        vy: rand(10, 34),
        life: 0,
        maxLife: rand(0.7, 1.25),
        r: rand(1.1, 2.0),
        crystal: false,
        angle: 0,
      });
    }
    if (this.burst.length > 220) {
      this.burst.splice(0, this.burst.length - 220);
    }
  }

  private rebuildBulbs(): void {
    const key = `${this.width}:${this.settings.fairyLightsPlacement}:${this.settings.fairyLightsPalette}`;
    if (key === this.lastBulbLayoutKey) return;
    this.lastBulbLayoutKey = key;

    const w = this.width;
    const placement = this.settings.fairyLightsPlacement;
    const classic = this.settings.fairyLightsPalette === "classic-xmas";
    const startX = placement === "top-right" ? Math.round(w * 0.40) : 14;
    // Leave clean room for Windows min/max/close controls on top-right placement
    const endX = placement === "top-right" ? Math.max(startX + 200, w - 144) : w - 14;
    const span = Math.max(180, endX - startX);
    const arcs = placement === "top-right" ? (span > 480 ? 2 : 1) : span > 960 ? 4 : 2;
    const spacing = 30;
    const bulbs: Bulb[] = [];
    const classicKinds: readonly Bulb["kind"][] = ["warm", "ruby", "pine", "warm", "ice"];

    let idx = 0;
    for (let x = startX + 12; x <= endX - 10; x += spacing) {
      const u = (x - startX) / span;
      const arcU = (u * arcs) % 1;
      const droop = Math.sin(arcU * Math.PI);
      const wireY = 4 + droop * (placement === "top-right" ? 26 : 22);
      const hang = 5 + (idx % 2) * 3;
      const kind: Bulb["kind"] = classic
        ? classicKinds[idx % classicKinds.length]
        : idx % 4 === 1 || idx % 4 === 2
          ? "ice"
          : "warm";
      bulbs.push({
        x,
        y: wireY,
        hang,
        kind,
        phase: idx * 0.77,
        speed: 1.0 + (idx % 3) * 0.48,
      });
      idx++;
    }
    this.bulbs = bulbs;
  }

  private getDensityRatio(): number {
    switch (this.settings.snowDensity) {
      case "light":
        return 0.45;
      case "heavy":
        return 1.0;
      case "medium":
      default:
        return 0.7;
    }
  }

  private getWindMultiplier(): number {
    switch (this.settings.windSpeed) {
      case "calm":
        return 0.3;
      case "breezy":
        return 1.7;
      case "gentle":
      default:
        return 1.0;
    }
  }

  private shouldReduceMotion(): boolean {
    return this.settings.respectReducedMotion && this.systemReducedMotion;
  }

  private shouldDisplay(): boolean {
    if (!this.settings.enabled) return false;
    if (this.settings.onlyWhenThemeActive && !this.themeActive) return false;
    return true;
  }

  start(): void {
    const win = g.window;
    const doc = g.document;
    if (!win || !doc || !doc.body) return;
    if (this.running) {
      this.resize();
      this.scanDom();
      return;
    }
    this.running = true;

    // Respect prefers-reduced-motion live
    if (win.matchMedia) {
      this.mediaQuery = win.matchMedia("(prefers-reduced-motion: reduce)");
      this.systemReducedMotion = this.mediaQuery.matches;
      this.mediaQuery.addEventListener("change", this.onMediaChange);
    }

    // Minimal style tag strictly for our own canvases
    const existingStyle = doc.getElementById(STYLE_ID);
    if (existingStyle) existingStyle.remove();
    const styleEl = doc.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = `
      #${BACK_CANVAS_ID}, #${FRONT_CANVAS_ID} {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        pointer-events: none !important;
        user-select: none !important;
      }
      #${BACK_CANVAS_ID} { z-index: 880 !important; }
      #${FRONT_CANVAS_ID} { z-index: 900 !important; }
    `;
    (doc.head ?? doc.documentElement).appendChild(styleEl);
    this.styleEl = styleEl;

    doc.getElementById(BACK_CANVAS_ID)?.remove();
    doc.getElementById(FRONT_CANVAS_ID)?.remove();

    const backCanvas = doc.createElement("canvas");
    backCanvas.id = BACK_CANVAS_ID;
    backCanvas.setAttribute("aria-hidden", "true");
    doc.body.appendChild(backCanvas);
    this.backCanvas = backCanvas;
    this.backCtx = backCanvas.getContext("2d");

    const frontCanvas = doc.createElement("canvas");
    frontCanvas.id = FRONT_CANVAS_ID;
    frontCanvas.setAttribute("aria-hidden", "true");
    doc.body.appendChild(frontCanvas);
    this.frontCanvas = frontCanvas;
    this.frontCtx = frontCanvas.getContext("2d");

    this.resize();
    this.scanDom();

    win.addEventListener("resize", this.onResize, { passive: true });
    doc.addEventListener("scroll", this.onScroll, { capture: true, passive: true });
    doc.addEventListener("pointermove", this.onPointerMove, { passive: true });
    doc.addEventListener("keydown", this.onKeyDown, { capture: true });
    doc.addEventListener("click", this.onClick, { capture: true });

    if (g.MutationObserver && doc.body) {
      let pending = false;
      const obs = new g.MutationObserver(() => {
        if (pending) return;
        pending = true;
        win.requestAnimationFrame(() => {
          pending = false;
          this.scanDom();
        });
      });
      obs.observe(doc.body, { childList: true, subtree: true });
      this.observer = obs;
    }

    this.scanTimer = win.setInterval(() => this.scanDom(), 380);
    this.lastTs = 0;
    const loop = (now: number) => {
      if (!this.running) return;
      this.tick(now);
      this.rafId = win.requestAnimationFrame(loop);
    };
    this.rafId = win.requestAnimationFrame(loop);
  }

  stop(): void {
    this.running = false;
    const win = g.window;
    const doc = g.document;
    if (this.rafId !== null && win) {
      win.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.scanTimer !== null && win) {
      win.clearInterval(this.scanTimer);
      this.scanTimer = null;
    }
    if (win) {
      win.removeEventListener("resize", this.onResize);
    }
    if (doc) {
      doc.removeEventListener("scroll", this.onScroll, { capture: true });
      doc.removeEventListener("pointermove", this.onPointerMove);
      doc.removeEventListener("keydown", this.onKeyDown, { capture: true });
      doc.removeEventListener("click", this.onClick, { capture: true });
    }
    if (this.mediaQuery) {
      this.mediaQuery.removeEventListener("change", this.onMediaChange);
      this.mediaQuery = null;
    }
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.backCanvas?.remove();
    this.frontCanvas?.remove();
    this.styleEl?.remove();
    this.backCanvas = null;
    this.backCtx = null;
    this.frontCanvas = null;
    this.frontCtx = null;
    this.styleEl = null;
    this.burst = [];
    this.composers = [];
    this.userBubbles = [];
    this.codeRects = [];
    this.codeBlocks = [];
    this.activeSidebarRect = null;
    this.pointerVx = 0;
    this.pointerVy = 0;
    this.lastBulbLayoutKey = "";
  }

  update(next: EffectsSettings): void {
    this.settings = { ...next };
    this.lastBulbLayoutKey = "";
    this.rebuildBulbs();
    this.scanDom();
  }

  triggerFlurry(): void {
    if (!this.running || !this.shouldDisplay() || this.shouldReduceMotion()) return;
    if (this.composers.length === 0) {
      this.spawnBurst(this.width * 0.35, this.width * 0.75, this.height * 0.80);
      return;
    }
    for (const c of this.composers) {
      this.spawnBurst(c.rect.left + 20, c.rect.right - 20, c.rect.top + 2);
    }
  }

  private triggerFlurryForElement(root: DomElement): void {
    const win = g.window;
    if (!win) return;
    const card = this.findComposerCard(root, win) ?? root;
    const rect = card.getBoundingClientRect();
    if (rect.width < 120 || rect.height < 36) return;
    this.spawnBurst(rect.left + 22, rect.right - 22, rect.top + 2);
  }

  private spawnBurst(xMin: number, xMax: number, yBase: number): void {
    const count = 42;
    for (let i = 0; i < count; i++) {
      this.burst.push({
        x: rand(xMin, Math.max(xMin + 20, xMax)),
        y: yBase + rand(-6, 10),
        vx: rand(-26, 62),
        vy: rand(-92, -24),
        life: 0,
        maxLife: rand(1.1, 2.3),
        r: rand(1.5, 3.6),
        crystal: i % 6 === 0,
        angle: rand(0, Math.PI * 2),
      });
    }
    if (this.burst.length > 180) {
      this.burst.splice(0, this.burst.length - 180);
    }
  }

  private resize(): void {
    const win = g.window;
    if (!win) return;
    this.width = Math.max(1, win.innerWidth);
    this.height = Math.max(1, win.innerHeight);
    const dpr = Math.min(2, Math.max(1, win.devicePixelRatio || 1));

    for (const [canvas, ctx] of [
      [this.backCanvas, this.backCtx],
      [this.frontCanvas, this.frontCtx],
    ] as const) {
      if (!canvas || !ctx) continue;
      canvas.width = Math.round(this.width * dpr);
      canvas.height = Math.round(this.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.rebuildBulbs();
  }

  private checkBrushSnow(x: number, y: number, vx: number, vy: number, now: number): void {
    const pushBurst = (count: number, bx: number, by: number) => {
      this.lastBrushPuffTs = now;
      for (let i = 0; i < count; i++) {
        this.burst.push({
          x: bx + rand(-10, 10),
          y: by + rand(-4, 4),
          vx: vx * rand(2.2, 4.4) + rand(-24, 24),
          vy: vy * rand(1.4, 2.8) + rand(-56, -18),
          life: 0,
          maxLife: rand(0.65, 1.35),
          r: rand(1.2, 2.5),
          crystal: i === 0 && Math.random() > 0.5,
          angle: rand(0, Math.PI * 2),
        });
      }
      if (this.burst.length > 220) {
        this.burst.splice(0, this.burst.length - 220);
      }
    };

    // Brush over composer snowcap
    if (this.settings.composerFrostEnabled) {
      for (const c of this.composers) {
        if (x >= c.rect.left - 16 && x <= c.rect.right + 16 && y >= c.rect.top - 22 && y <= c.rect.top + 16) {
          pushBurst(4, x, c.rect.top - 2);
          return;
        }
      }
    }

    // Brush over visible user message bubble snowcaps
    if (this.settings.userBubbleSnowEnabled) {
      for (const b of this.userBubbles) {
        if (y < b.clipTop || y > b.clipBottom) continue;
        if (x >= b.rect.left - 6 && x <= b.rect.right + 6 && y >= b.rect.top - 10 && y <= b.rect.top + 10) {
          pushBurst(3, x, b.rect.top);
          return;
        }
      }
    }

    // Brush over top fairy lights
    if (this.settings.fairyLightsEnabled && y <= 54) {
      for (const bulb of this.bulbs) {
        if (Math.hypot(x - bulb.x, y - (bulb.y + bulb.hang)) < 24) {
          pushBurst(3, bulb.x, bulb.y + 1);
          return;
        }
      }
    }
  }

  private findRoundedCard(
    root: DomElement,
    win: DomWindow,
    minW: number,
    minH: number,
  ): DomElement | null {
    const inspect = (el: DomElement): { el: DomElement; area: number; radius: number } | null => {
      const st = win.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || Number(st.opacity) < 0.1) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < minW || rect.height < minH || rect.bottom < 0 || rect.top > this.height) return null;
      const radius = parseFloat(st.borderTopLeftRadius) || 0;
      const bg = parseRgb(st.backgroundColor);
      if (radius >= 8 && bg && bg[3] > 0.2) {
        return { el, area: rect.width * rect.height, radius };
      }
      return null;
    };

    if (inspect(root)) return root;
    let best: { el: DomElement; area: number; radius: number } | null = null;
    const visit = (node: DomElement, depth: number) => {
      if (depth > 3) return;
      const len = node.children.length;
      for (let i = 0; i < len; i++) {
        const child = node.children[i];
        const hit = inspect(child);
        if (hit && (!best || hit.area > best.area)) best = hit;
        visit(child, depth + 1);
      }
    };
    visit(root, 1);
    return best ? (best as { el: DomElement }).el : root;
  }

  private findComposerCard(root: DomElement, win: DomWindow): DomElement | null {
    return this.findRoundedCard(root, win, 180, 42);
  }

  private findScrollClipBounds(el: DomElement, win: DomWindow): { top: number; bottom: number } {
    let cur = el.parentElement;
    while (cur && cur.tagName !== "BODY" && cur.tagName !== "HTML") {
      const st = win.getComputedStyle(cur);
      if ((st.overflowY === "auto" || st.overflowY === "scroll" || st.overflowY === "hidden") && cur.clientHeight > 120) {
        const r = cur.getBoundingClientRect();
        if (r.height > 120 && r.bottom > 80) {
          return { top: Math.max(66, r.top), bottom: Math.min(this.height - 16, r.bottom) };
        }
      }
      cur = cur.parentElement;
    }
    return { top: 68, bottom: this.height - 20 };
  }

  private detectThemeActive(doc: DomDocument, win: DomWindow): boolean {
    const candidates: (DomElement | null)[] = [doc.body, doc.documentElement];
    if (doc.body && doc.body.children.length > 0) {
      candidates.push(doc.body.children[0]);
      if (doc.body.children[0].children.length > 0) {
        candidates.push(doc.body.children[0].children[0]);
      }
    }
    for (const el of candidates) {
      if (!el) continue;
      if (isNearNordicBg(win.getComputedStyle(el).backgroundColor)) return true;
    }
    return false;
  }

  private scanDom(): void {
    const win = g.window;
    const doc = g.document;
    if (!win || !doc) return;

    this.themeActive = this.detectThemeActive(doc, win);

    // Code block rects for gentle readability dimming & top frost highlights
    const codeRects: DomRect[] = [];
    const codeBlocks: CodeBlockSnapshot[] = [];
    if (this.settings.protectCodeArea || this.settings.codeBlockFrostEnabled) {
      const nodes = doc.querySelectorAll('pre, [data-testid="assistant-message"] pre');
      const count = Math.min(nodes.length, 40);
      for (let i = 0; i < count; i++) {
        const el = nodes[i];
        const r = el.getBoundingClientRect();
        if (r.width > 40 && r.height > 20 && r.bottom > 0 && r.top < this.height) {
          if (this.settings.protectCodeArea) {
            codeRects.push(r);
          }
          if (this.settings.codeBlockFrostEnabled && r.width > 120 && r.height > 28) {
            const bounds = this.findScrollClipBounds(el, win);
            const st = win.getComputedStyle(el);
            codeBlocks.push({
              rect: r,
              radius: clamp(parseFloat(st.borderTopLeftRadius) || 8, 4, 14),
              clipTop: bounds.top,
              clipBottom: bounds.bottom,
            });
          }
        }
      }
    }
    this.codeRects = codeRects;
    this.codeBlocks = codeBlocks;

    // Visible message composers
    const found: ComposerSnapshot[] = [];
    const roots = doc.querySelectorAll('[data-testid="message-input-root"]');
    for (let i = 0; i < roots.length; i++) {
      const root = roots[i];
      const hasEditor = Boolean(root.querySelector('textarea, [contenteditable="true"], input[type="text"]'));
      const card = this.findComposerCard(root, win);
      if (!card) continue;
      const st = win.getComputedStyle(card);
      if (st.display === "none" || st.visibility === "hidden" || Number(st.opacity) < 0.1) continue;
      const rect = card.getBoundingClientRect();
      if (rect.width < 180 || rect.height < 40 || rect.bottom < 0 || rect.top > this.height) continue;

      let sendCenter: { x: number; y: number } | null = null;
      const btns = root.querySelectorAll('button, [role="button"]');
      for (let j = btns.length - 1; j >= 0; j--) {
        const b = btns[j];
        const info = `${b.getAttribute("aria-label") ?? ""} ${b.getAttribute("data-testid") ?? ""}`;
        if (/send|submit|发送/i.test(info)) {
          const br = b.getBoundingClientRect();
          if (br.width > 12 && br.height > 12) {
            sendCenter = { x: br.left + br.width * 0.5, y: br.top + br.height * 0.5 };
            break;
          }
        }
      }
      // Detect pill buttons sitting directly above the composer (e.g. "1/4 项任务", "3 个子智能体")
      const pillRects: DomRect[] = [];
      const allBtns = doc.querySelectorAll('button, [role="button"]');
      for (let j = 0; j < allBtns.length; j++) {
        const b = allBtns[j];
        const br = b.getBoundingClientRect();
        if (br.width < 22 || br.height < 14 || br.height > 44) continue;
        const overlapsX = br.right >= rect.left - 20 && br.left <= rect.right + 20;
        const justAbove = br.bottom >= rect.top - 52 && br.bottom <= rect.top + 3 && br.top >= rect.top - 64;
        if (overlapsX && justAbove) {
          pillRects.push(br);
        }
      }

      found.push({
        rect,
        radius: clamp(parseFloat(st.borderTopLeftRadius) || 14, 8, 24),
        sendCenter,
        isTextComposer: hasEditor,
        pillRects,
      });
    }
    this.composers = found;

    // Visible user message bubbles for delicate top snowcaps
    const bubbles: UserBubbleSnapshot[] = [];
    if (this.settings.userBubbleSnowEnabled) {
      const msgNodes = doc.querySelectorAll('[data-testid="user-message"]');
      const count = Math.min(msgNodes.length, 30);
      for (let i = 0; i < count; i++) {
        const node = msgNodes[i];
        const card = this.findRoundedCard(node, win, 56, 26);
        if (!card) continue;
        const st = win.getComputedStyle(card);
        if (st.display === "none" || st.visibility === "hidden" || Number(st.opacity) < 0.1) continue;
        const rect = card.getBoundingClientRect();
        if (rect.width < 56 || rect.height < 26 || rect.height > 420) continue;
        const bounds = this.findScrollClipBounds(card, win);
        let clipBottom = bounds.bottom;
        for (const c of found) {
          if (rect.right > c.rect.left - 10 && rect.left < c.rect.right + 10) {
            let safeBottom = c.rect.top - 4;
            for (const p of c.pillRects) {
              safeBottom = Math.min(safeBottom, p.top - 6);
            }
            clipBottom = Math.min(clipBottom, safeBottom);
          }
        }
        if (rect.top < bounds.top + 8 || rect.top > clipBottom - 6) continue;
        const seed = Math.abs(Math.round(rect.width * 7 + i * 13)) % 17;
        bubbles.push({
          rect,
          radius: clamp(parseFloat(st.borderTopLeftRadius) || 12, 8, 18),
          clipTop: bounds.top,
          clipBottom,
          seed,
        });
      }
    }
    this.userBubbles = bubbles;

    // Active sidebar row for subtle frosted rim sheen
    let activeSidebar: DomRect | null = null;
    if (this.settings.sidebarSnowEnabled) {
      const activeCandidates = doc.querySelectorAll('[aria-current="page"], [aria-selected="true"]');
      for (let i = 0; i < activeCandidates.length; i++) {
        const r = activeCandidates[i].getBoundingClientRect();
        if (r.left < 40 && r.width > 140 && r.width < 360 && r.height >= 24 && r.height <= 48 && r.top > 36 && r.bottom < this.height - 40) {
          activeSidebar = r;
          break;
        }
      }
      if (!activeSidebar) {
        const rowEls = doc.querySelectorAll('a, [role="button"], button');
        for (let i = 0; i < rowEls.length; i++) {
          const el = rowEls[i];
          const r = el.getBoundingClientRect();
          if (r.left > 32 || r.width < 180 || r.width > 340 || r.height < 26 || r.height > 46 || r.top < 50 || r.bottom > this.height - 60) {
            continue;
          }
          const rgb = parseRgb(win.getComputedStyle(el).backgroundColor);
          // Nordic Frost sidebarSelected (#1e2e42) or brighter highlight tint
          if (rgb && rgb[3] > 0.35 && rgb[0] >= 22 && rgb[2] >= 48 && rgb[2] > rgb[0] + 14) {
            activeSidebar = r;
            break;
          }
        }
      }
    }
    this.activeSidebarRect = activeSidebar;
  }

  private readabilityDim(x: number, y: number): number {
    if (!this.settings.protectCodeArea) return 1;
    let dim = 1;
    for (const r of this.codeRects) {
      if (x >= r.left - 14 && x <= r.right + 14 && y >= r.top - 14 && y <= r.bottom + 14) {
        const dx = Math.max(0, r.left - x, x - r.right);
        const dy = Math.max(0, r.top - y, y - r.bottom);
        const d = Math.hypot(dx, dy);
        const t = Math.min(1, d / 14);
        dim = Math.min(dim, 0.34 + 0.66 * (t * t * (3 - 2 * t)));
      }
    }
    for (const c of this.composers) {
      const r = c.rect;
      if (x >= r.left && x <= r.right && y >= r.top + 8 && y <= r.bottom - 4) {
        dim = Math.min(dim, 0.18);
      }
    }
    return dim;
  }

  private tick(now: number): void {
    const doc = g.document;
    const back = this.backCtx;
    const front = this.frontCtx;
    if (!doc || !back || !front) return;

    if (doc.hidden) {
      this.lastTs = now;
      return;
    }

    const dt = this.lastTs === 0 ? 0.016 : Math.min(0.05, (now - this.lastTs) / 1000);
    this.lastTs = now;
    const reduced = this.shouldReduceMotion();
    if (!reduced) {
      this.time += dt;
      // Gently decay cursor breeze velocity between pointer events
      const decay = Math.pow(0.08, dt);
      this.pointerVx *= decay;
      this.pointerVy *= decay;
    }

    back.clearRect(0, 0, this.width, this.height);
    front.clearRect(0, 0, this.width, this.height);

    if (!this.shouldDisplay()) return;

    if (this.settings.bottomDriftEnabled) {
      this.drawBottomEdgeDrift(front, reduced);
    }

    if (this.settings.sidebarSnowEnabled) {
      this.drawSidebarAtmosphere(front, dt, reduced);
    }

    if (this.settings.codeBlockFrostEnabled) {
      this.drawCodeBlockFrost(front);
    }

    if (this.settings.userBubbleSnowEnabled) {
      this.drawUserBubbleSnow(front, reduced);
    }

    if (this.settings.composerFrostEnabled) {
      this.drawComposerDecorations(back, front, dt, reduced);
    }

    if (this.settings.snowEnabled && !reduced) {
      this.drawSnowfall(front, dt);
    }

    if (this.settings.fairyLightsEnabled) {
      this.drawFairyLights(front, reduced);
    }

    if (this.burst.length > 0 && !reduced) {
      this.drawBurst(front, dt);
    }
  }

  private drawBottomEdgeDrift(ctx: DomCtx2D, reduced: boolean): void {
    const w = this.width;
    const h = this.height;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, h + 2);
    ctx.lineTo(0, h - 5);
    const segs = 12;
    for (let i = 1; i <= segs; i++) {
      const u = i / segs;
      const x = u * w;
      // Keep shallower beneath bottom-left sidebar icons (x < 320)
      const baseH = x < 320 ? 3.2 : 5.6;
      const wave = Math.sin(u * Math.PI * 5.2 + 0.6) * 2.2 + Math.cos(u * Math.PI * 9.0) * 1.1;
      const y = h - Math.max(2.0, baseH + wave);
      const prevX = ((i - 0.5) / segs) * w;
      const prevY = h - Math.max(2.0, baseH + Math.sin(((i - 0.5) / segs) * Math.PI * 5.2 + 0.6) * 2.2);
      ctx.quadraticCurveTo(prevX, prevY, x, y);
    }
    ctx.lineTo(w, h + 2);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, h - 10, 0, h);
    grad.addColorStop(0.0, "rgba(232, 245, 252, 0.42)");
    grad.addColorStop(0.55, "rgba(182, 214, 236, 0.28)");
    grad.addColorStop(1.0, "rgba(128, 168, 200, 0.16)");
    ctx.fillStyle = grad;
    ctx.fill();

    // Subtle crisp icy rim sheen along the drift crest
    ctx.strokeStyle = "rgba(238, 249, 255, 0.36)";
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();

    if (!reduced) {
      const gx = w * (0.58 + 0.18 * Math.sin(this.time * 0.4));
      const gv = Math.sin(this.time * 1.4);
      if (gv > 0.5) {
        drawSparkle(ctx, gx, h - 5, 3.2, ((gv - 0.5) / 0.5) * 0.42);
      }
    }
  }

  private drawSidebarAtmosphere(ctx: DomCtx2D, dt: number, reduced: boolean): void {
    // Faint frosted rim on the active sidebar workspace row
    if (this.activeSidebarRect) {
      const r = this.activeSidebarRect;
      ctx.save();
      roundedRectPath(ctx, r.left, r.top, r.width, r.height, 7);
      const rg = ctx.createLinearGradient(r.left, r.top, r.right, r.bottom);
      rg.addColorStop(0, "rgba(218, 242, 255, 0.48)");
      rg.addColorStop(0.4, "rgba(170, 214, 240, 0.18)");
      rg.addColorStop(1, "rgba(195, 230, 252, 0.28)");
      ctx.strokeStyle = rg;
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.restore();
    }

    // Gentle slow-drifting feathered crystals in the quiet empty lower half of the sidebar
    if (this.height < 640 || !this.settings.snowEnabled) return;
    const lowerTop = Math.round(this.height * 0.54);
    const lowerBot = this.height - 76;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, lowerTop, 312, Math.max(0, lowerBot - lowerTop));
    ctx.clip();
    for (const c of this.sidebarCrystals) {
      if (!reduced) {
        c.y += c.vy * dt;
        c.angle += c.vAngle * dt;
        if (c.y > lowerBot + c.r + 6) {
          c.y = lowerTop - c.r - 4;
          c.x = rand(46, 268);
        }
      }
      const x = c.x + Math.sin(this.time * 0.35 + c.phase) * c.swayAmp;
      drawFeatheredSnowflake(ctx, x, c.y, c.r, c.alpha);
    }
    ctx.restore();
  }

  private drawCodeBlockFrost(ctx: DomCtx2D): void {
    for (const cb of this.codeBlocks) {
      const { left, top, right, width } = cb.rect;
      if (top < cb.clipTop + 4 || top > cb.clipBottom - 8) continue;
      const rad = Math.min(cb.radius, width * 0.2);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, cb.clipTop, this.width, Math.max(0, cb.clipBottom - cb.clipTop));
      ctx.clip();

      // Delicate frosted highlight along top edge only (zero touch on code text)
      ctx.beginPath();
      ctx.moveTo(left + 2, top + rad);
      ctx.quadraticCurveTo(left + 2, top + 0.5, left + rad, top + 0.5);
      ctx.lineTo(right - rad, top + 0.5);
      ctx.quadraticCurveTo(right - 2, top + 0.5, right - 2, top + rad);
      const rg = ctx.createLinearGradient(left, top, right, top);
      rg.addColorStop(0.0, "rgba(222, 244, 255, 0.58)");
      rg.addColorStop(0.3, "rgba(186, 224, 248, 0.24)");
      rg.addColorStop(0.7, "rgba(186, 224, 248, 0.22)");
      rg.addColorStop(1.0, "rgba(222, 244, 255, 0.54)");
      ctx.strokeStyle = rg;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Tiny corner micro-snow caps perched on top-left and top-right corners
      const capW = clamp(width * 0.09, 22, 46);
      const drawCap = (cx: number, dir: 1 | -1) => {
        const g = ctx.createLinearGradient(0, top - 3.2, 0, top + 2.5);
        g.addColorStop(0, "rgba(248, 253, 255, 0.90)");
        g.addColorStop(1, "rgba(164, 204, 232, 0.72)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx, top + 2.8);
        ctx.quadraticCurveTo(cx - dir * 2.2, top - 1.2, cx + dir * 4, top - 2.6);
        ctx.quadraticCurveTo(cx + dir * capW * 0.52, top - 3.6, cx + dir * capW, top + 0.4);
        ctx.quadraticCurveTo(cx + dir * capW * 0.5, top + 1.8, cx, top + 2.8);
        ctx.closePath();
        ctx.fill();
      };
      drawCap(left + 1, 1);
      drawCap(right - 1, -1);

      ctx.restore();
    }
  }

  private drawUserBubbleSnow(ctx: DomCtx2D, reduced: boolean): void {
    for (const b of this.userBubbles) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, b.clipTop, this.width, Math.max(0, b.clipBottom - b.clipTop));
      ctx.clip();
      drawThinBubbleSnow(ctx, b.rect, b.radius, b.seed, this.time, reduced);
      ctx.restore();
    }
  }

  private drawComposerDecorations(back: DomCtx2D, front: DomCtx2D, dt: number, reduced: boolean): void {
    const wind = this.getWindMultiplier();

    for (const c of this.composers) {
      if (!c.isTextComposer) continue;
      const { left, top, right, width, height } = c.rect;
      const r = c.radius;

      // Subtle idle snow buildup multiplier (0.90 -> 1.06 over ~25s idle, strictly capped by pill gap)
      const idleSec = Math.min(25, Math.max(0, (Date.now() - this.idleStartTs) / 1000));
      const idleScale = reduced ? 1 : 0.90 + 0.16 * (idleSec / 25);

      // Compute safe upward snowcap rise independently for left/right mounds so pills above stay 100% clear
      const leftMoundW = clamp(width * 0.39, 100, 290);
      const rightMoundW = clamp(width * 0.30, 82, 235);
      const fullLeftPeak = clamp(height * 0.145 * idleScale, 11, 18);
      const fullRightPeak = clamp(height * 0.15 * idleScale, 12, 19);

      let leftMaxRise = fullLeftPeak;
      let rightMaxRise = fullRightPeak;
      for (const p of c.pillRects) {
        const gap = Math.max(0, top - p.bottom);
        // Leave crisp 3px breathing space below any pill button above the snowcap
        const allowed = Math.max(4, gap - 3.5);
        if (p.left < left + leftMoundW + 8 && p.right > left - 10) {
          leftMaxRise = Math.min(leftMaxRise, allowed);
        }
        if (p.right > right - rightMoundW - 8 && p.left < right + 10) {
          rightMaxRise = Math.min(rightMaxRise, allowed);
        }
      }
      const leftPeak = Math.min(fullLeftPeak, leftMaxRise);
      const rightPeak = Math.min(fullRightPeak, rightMaxRise);
      const drip = clamp(height * 0.28, 22, 34);

      // Subtle icy halo behind the composer card
      back.save();
      roundedRectPath(back, left - 2.5, top - 2.5, width + 5, height + 5, r + 2.5);
      back.strokeStyle = "rgba(185, 224, 248, 0.28)";
      back.lineWidth = 5;
      back.stroke();
      back.restore();

      // Etched frosted glass border rim wrapping all 4 sides
      front.save();
      roundedRectPath(front, left, top, width, height, r);
      const rimGrad = front.createLinearGradient(0, top, 0, top + height);
      rimGrad.addColorStop(0.0, "rgba(232, 247, 255, 0.86)");
      rimGrad.addColorStop(0.24, "rgba(176, 216, 240, 0.50)");
      rimGrad.addColorStop(0.76, "rgba(154, 200, 228, 0.44)");
      rimGrad.addColorStop(1.0, "rgba(214, 238, 252, 0.72)");
      front.strokeStyle = rimGrad;
      front.lineWidth = 1.65;
      front.stroke();

      // Clip interior frost mist & corner fern etchings neatly inside the rounded composer frame
      front.clip();
      const topMist = front.createLinearGradient(0, top, 0, top + 28);
      topMist.addColorStop(0, "rgba(210, 238, 255, 0.24)");
      topMist.addColorStop(1, "rgba(210, 238, 255, 0)");
      front.fillStyle = topMist;
      front.rect(left, top, width, 28);
      front.fill();

      const botMist = front.createLinearGradient(0, top + height - 20, 0, top + height);
      botMist.addColorStop(0, "rgba(195, 228, 248, 0)");
      botMist.addColorStop(1, "rgba(205, 234, 252, 0.22)");
      front.fillStyle = botMist;
      front.rect(left, top + height - 20, width, 20);
      front.fill();

      const leftMist = front.createLinearGradient(left, 0, left + 22, 0);
      leftMist.addColorStop(0, "rgba(205, 234, 252, 0.20)");
      leftMist.addColorStop(1, "rgba(205, 234, 252, 0)");
      front.fillStyle = leftMist;
      front.rect(left, top, 22, height);
      front.fill();

      const rightMist = front.createLinearGradient(right - 22, 0, right, 0);
      rightMist.addColorStop(0, "rgba(205, 234, 252, 0)");
      rightMist.addColorStop(1, "rgba(205, 234, 252, 0.20)");
      front.fillStyle = rightMist;
      front.rect(right - 22, top, 22, height);
      front.fill();

      const fernScale = clamp(height / 112, 0.68, 1.05);
      // Upper left & right feathery fern frost
      drawCornerFernFrost(front, left - 2, top + 8, 1, 1, fernScale, 0.78);
      drawCornerFernFrost(front, right + 2, top + 8, -1, 1, fernScale * 1.04, 0.80);
      // Subtle bottom left & right rime tufts matching reference glass corners
      drawCornerFernFrost(front, left - 2, top + height - 2, 1, -1, fernScale * 0.56, 0.42);
      drawCornerFernFrost(front, right + 2, top + height - 2, -1, -1, fernScale * 0.56, 0.42);
      front.restore();

      // Apply even-odd exclusion clip around any detected pill buttons so NO upward crystal/snow/ribbon overlaps them
      const applyPillExclusion = (targetCtx: DomCtx2D) => {
        if (c.pillRects.length === 0) return;
        targetCtx.beginPath();
        targetCtx.rect(0, 0, this.width, this.height);
        for (const p of c.pillRects) {
          targetCtx.rect(p.left - 3, p.top - 3, p.width + 6, p.height + 6);
        }
        targetCtx.clip("evenodd");
      };

      // Feathered snowflake peeking out cleanly on the outer top-left shoulder (clear of pill row!)
      if (top > 72) {
        front.save();
        applyPillExclusion(front);
        const hasLeftPills = c.pillRects.some((p) => p.left < left + leftMoundW + 8 && p.right > left - 10);
        const sfX = hasLeftPills ? left - 24 : left + 18;
        const sfY = hasLeftPills ? top - 10 : top - leftPeak - 6;
        drawFeatheredSnowflake(front, sfX, sfY, 22, 0.78);
        if (hasLeftPills) {
          drawCrystal(front, left - 12, top - 40, 5.2, 0.25, 0.46);
        } else {
          drawCrystal(front, left + Math.min(72, width * 0.11), top - leftPeak - 14, 5.2, 0.25, 0.48);
        }
        front.restore();
      }

      // 3D-shaded sculpted snowcap mounds (wrapping down both outer corners, clipped clean of pills)
      front.save();
      applyPillExclusion(front);
      drawSnowcapMound(front, left, top, leftMoundW, leftPeak, drip, false);
      drawSnowcapMound(front, right - rightMoundW, top, rightMoundW, rightPeak, drip * 0.94, true);
      front.restore();

      // Warm breathing hearth halo around detected Send button
      if (c.sendCenter) {
        const pulse = reduced ? 0.55 : 0.5 + 0.5 * Math.sin(this.time * 1.5);
        front.save();
        front.globalCompositeOperation = "lighter";
        const gSend = front.createRadialGradient(
          c.sendCenter.x,
          c.sendCenter.y,
          2,
          c.sendCenter.x,
          c.sendCenter.y,
          30,
        );
        gSend.addColorStop(0, `rgba(246, 168, 76, ${0.10 + pulse * 0.14})`);
        gSend.addColorStop(1, "rgba(246, 168, 76, 0)");
        front.fillStyle = gSend;
        front.beginPath();
        front.arc(c.sendCenter.x, c.sendCenter.y, 30, 0, Math.PI * 2);
        front.fill();
        front.restore();
      }

      // Shimmering snowcap sparkles along the crests
      front.save();
      applyPillExclusion(front);
      for (const gl of this.glints) {
        const v = reduced ? 0.5 : Math.sin(this.time * gl.speed + gl.phase);
        if (v > 0.34) {
          const k = (v - 0.34) / 0.66;
          const isLeft = gl.u < 0.5;
          const gy = top - (isLeft ? leftPeak : rightPeak) * 0.45 + gl.yOff;
          drawSparkle(front, left + gl.u * width, gy, gl.r, k * k * 0.72);
        }
      }
      front.restore();

      // Animated silky wind-mist ribbon & landing flakes above the composer (clipped clean of pills)
      if (!reduced && top > 90) {
        front.save();
        applyPillExclusion(front);
        const swirlOriginX = right - Math.min(305, width * 0.46);
        const swirlSpanX = Math.min(255, width * 0.38);
        drawWindRibbon(front, swirlOriginX, top - 16, swirlSpanX, this.time);

        for (const s of this.swirl) {
          s.u = (s.u + s.speed * (0.45 + 0.55 * wind) * dt) % 1;
          const env = s.u < 0.16 ? s.u / 0.16 : s.u > 0.8 ? (1 - s.u) / 0.2 : 1;
          let sx: number;
          let sy: number;
          if (s.u < 0.66) {
            const k = s.u / 0.66;
            sx = swirlOriginX + k * swirlSpanX;
            sy = top - 18 - Math.sin(k * Math.PI * 0.88) * 34 + Math.cos(k * Math.PI * 2) * 6 + s.spread * 0.65;
          } else {
            const k = (s.u - 0.66) / 0.34;
            const ang = -Math.PI * 0.6 + k * Math.PI * 2.1;
            const rad = (20 + s.spread * 0.3) * (1 - k * 0.6);
            sx = swirlOriginX + swirlSpanX - 18 + Math.cos(ang) * rad * 1.3;
            sy = top - 46 + Math.sin(ang) * rad * 0.82;
          }
          const a = s.alpha * env;
          const sg = front.createRadialGradient(sx, sy, 0, sx, sy, s.r * 1.9);
          sg.addColorStop(0, `rgba(235, 248, 255, ${a})`);
          sg.addColorStop(0.5, `rgba(175, 222, 248, ${a * 0.42})`);
          sg.addColorStop(1, "rgba(175, 222, 248, 0)");
          front.fillStyle = sg;
          front.beginPath();
          front.arc(sx, sy, s.r * 1.9, 0, Math.PI * 2);
          front.fill();
        }

        // Gentle flakes settling & sparkling on the snowcap rim
        if (this.settings.snowEnabled) {
          for (const lf of this.landing) {
            lf.progress = (lf.progress + lf.speed * dt) % 1;
            const landX = left + lf.u * width;
            const landY =
              top + (lf.u < 0.38 ? -leftPeak * 0.48 : lf.u > 0.7 ? -rightPeak * 0.48 : 0);
            let px: number;
            let py: number;
            let pa: number;
            if (lf.progress < 0.72) {
              const k = lf.progress / 0.72;
              px = landX - (1 - k) * 14 * wind + Math.sin(this.time + lf.phase) * lf.swayAmp * (1 - k * 0.65);
              py = landY - (1 - k) * lf.startY;
              pa = Math.min(1, k / 0.18) * 0.82;
            } else {
              const k = (lf.progress - 0.72) / 0.28;
              px = landX;
              py = landY;
              pa = (1 - k) * 0.82;
              if (k < 0.5) {
                drawSparkle(front, px, py, 4.2, Math.sin(k * Math.PI * 2) * 0.5);
              }
            }
            const lg = front.createRadialGradient(px, py, 0, px, py, lf.r * 1.7);
            lg.addColorStop(0, `rgba(244, 250, 255, ${pa})`);
            lg.addColorStop(1, "rgba(195, 230, 252, 0)");
            front.fillStyle = lg;
            front.beginPath();
            front.arc(px, py, lf.r * 1.7, 0, Math.PI * 2);
            front.fill();
          }
        }
        front.restore();
      }
    }
  }

  private drawSnowfall(ctx: DomCtx2D, dt: number): void {
    const ratio = this.getDensityRatio();
    const wind = this.getWindMultiplier();
    const usePointer = this.settings.pointerWindEnabled && Math.hypot(this.pointerVx, this.pointerVy) > 0.35;
    const useLit = this.settings.fairyLightsEnabled && this.settings.litSnowEnabled && this.bulbs.length > 0;

    for (let i = 0; i < this.flakes.length; i++) {
      const f = this.flakes[i];
      let pushX = 0;
      let pushY = 0;
      if (usePointer) {
        const dx = f.x - this.pointerX;
        const dy = f.y - this.pointerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 118 && dist > 1) {
          const influence = (1 - dist / 118) ** 2;
          pushX = this.pointerVx * 9.5 * influence + (dx / dist) * 28 * influence;
          pushY = this.pointerVy * 6.0 * influence + (dy / dist) * 16 * influence;
        }
      }
      f.y += (f.vy + pushY) * dt;
      f.x += (f.vx * wind + pushX + Math.cos(this.time * f.swayFreq + f.phase) * f.swayAmp) * dt;
      f.angle += f.vAngle * dt;
      if (f.y > this.height + 16) {
        f.y = -14;
        f.x = rand(-40, this.width + 40);
      }
      if (f.x > this.width + 26) f.x = -22;
      if (f.x < -26) f.x = this.width + 22;

      if (f.idx % 20 >= ratio * 20) continue;

      const a = f.alpha * this.readabilityDim(f.x, f.y);
      if (a <= 0.02) continue;

      // Colored backlight halo when snowflakes drift near glowing top fairy-light bulbs
      if (useLit && f.y < 120) {
        let bestDist = 72;
        let bestBulb: Bulb | null = null;
        for (const b of this.bulbs) {
          const d = Math.hypot(f.x - b.x, f.y - (b.y + b.hang));
          if (d < bestDist) {
            bestDist = d;
            bestBulb = b;
          }
        }
        if (bestBulb) {
          const proximity = (1 - bestDist / 72) ** 2;
          const wave = 0.5 + 0.5 * Math.sin(this.time * bestBulb.speed + bestBulb.phase);
          const litAlpha = proximity * (0.28 + 0.54 * wave) * Math.min(1, a + 0.25);
          if (litAlpha > 0.03) {
            const pal = bulbPaletteRgb(bestBulb.kind);
            const lr = Math.max(f.r * 2.8, 7.5);
            ctx.save();
            ctx.globalCompositeOperation = "lighter";
            const lg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, lr);
            lg.addColorStop(0, `rgba(${pal.inner}, ${litAlpha * 0.72})`);
            lg.addColorStop(0.5, `rgba(${pal.outer}, ${litAlpha * 0.34})`);
            lg.addColorStop(1, `rgba(${pal.outer}, 0)`);
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(f.x, f.y, lr, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      if (f.layer === 2) {
        drawCrystal(ctx, f.x, f.y, f.r, f.angle, a);
      } else {
        const col = f.cool ? "198,232,252" : "244,250,255";
        const gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.45);
        gr.addColorStop(0, `rgba(${col},${a})`);
        gr.addColorStop(0.55, `rgba(${col},${a * 0.5})`);
        gr.addColorStop(1, `rgba(${col},0)`);
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.45, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  private drawFairyLights(ctx: DomCtx2D, reduced: boolean): void {
    this.rebuildBulbs();
    if (this.bulbs.length === 0) return;

    const placement = this.settings.fairyLightsPlacement;
    const startX = placement === "top-right" ? Math.round(this.width * 0.40) : 14;
    const endX = placement === "top-right" ? Math.max(startX + 200, this.width - 144) : this.width - 14;
    const span = Math.max(180, endX - startX);
    const arcs = placement === "top-right" ? (span > 480 ? 2 : 1) : span > 960 ? 4 : 2;
    const amp = placement === "top-right" ? 26 : 22;

    // Delicate dark metallic wire
    ctx.save();
    ctx.strokeStyle = "rgba(92, 118, 144, 0.48)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    const steps = Math.max(24, Math.floor(span / 16));
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const x = startX + u * span;
      const y = 4 + Math.sin(((u * arcs) % 1) * Math.PI) * amp;
      if (s === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Delicate frosted dusting along the catenary wire
    if (this.settings.litSnowEnabled) {
      ctx.save();
      ctx.strokeStyle = "rgba(226, 244, 255, 0.34)";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = startX + u * span;
        const y = 3.2 + Math.sin(((u * arcs) % 1) * Math.PI) * amp;
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Sockets, tiny snow puffs, glass bulbs, and twinkling additive halos
    for (let idx = 0; idx < this.bulbs.length; idx++) {
      const b = this.bulbs[idx];
      const bx = b.x;
      const by = b.y + b.hang;

      // Tiny vertical cord + socket
      ctx.save();
      ctx.strokeStyle = "rgba(86, 110, 134, 0.6)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(bx, b.y);
      ctx.lineTo(bx, by - 3);
      ctx.stroke();

      ctx.fillStyle = "rgba(42, 54, 68, 0.92)";
      ctx.beginPath();
      ctx.ellipse(bx, by - 2.6, 2.2, 1.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tiny 3D snow dab perched on top of the bulb socket & wire knot
      if (this.settings.litSnowEnabled) {
        const sg = ctx.createLinearGradient(0, b.y - 3, 0, b.y + 2);
        sg.addColorStop(0, "rgba(250, 253, 255, 0.95)");
        sg.addColorStop(1, "rgba(176, 212, 236, 0.85)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(bx + (idx % 2 === 0 ? -0.4 : 0.4), b.y - 0.8, 3.6, 1.75, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(236, 248, 255, 0.90)";
        ctx.beginPath();
        ctx.ellipse(bx, by - 3.9, 2.6, 1.25, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const wave = reduced ? 0.68 : 0.5 + 0.5 * Math.sin(this.time * b.speed + b.phase);
      const glowAlpha = 0.14 + 0.46 * wave * wave;
      const coreAlpha = 0.55 + 0.45 * wave;

      const pal = bulbPaletteRgb(b.kind);
      const haloOuter = pal.outer;
      const haloInner = pal.inner;
      const coreColor = `rgba(${pal.core}, ${coreAlpha})`;

      // Soft additive radial halo
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const halo = ctx.createRadialGradient(bx, by, 0, bx, by, 18);
      halo.addColorStop(0, `rgba(${haloInner}, ${glowAlpha * 0.92})`);
      halo.addColorStop(0.38, `rgba(${haloOuter}, ${glowAlpha * 0.46})`);
      halo.addColorStop(1, `rgba(${haloOuter}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(bx, by, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Teardrop bulb body
      ctx.save();
      ctx.fillStyle = coreColor;
      ctx.beginPath();
      ctx.ellipse(bx, by + 0.6, 2.7, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  private drawBurst(ctx: DomCtx2D, dt: number): void {
    for (let i = this.burst.length - 1; i >= 0; i--) {
      const p = this.burst[i];
      p.life += dt;
      p.vy += 68 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += 1.8 * dt;
      const k = p.life / p.maxLife;
      if (k >= 1) {
        this.burst.splice(i, 1);
        continue;
      }
      const a = (1 - k) * (1 - k) * 0.95;
      if (p.crystal) {
        drawCrystal(ctx, p.x, p.y, p.r * 1.7, p.angle, a);
      } else {
        ctx.fillStyle = `rgba(235, 248, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
}

let controller: NordicFrostController | null = null;

export function startNordicFrost(settings: EffectsSettings): void {
  if (Platform.OS !== "web") return;
  if (!controller) {
    controller = new NordicFrostController(settings);
  } else {
    controller.update(settings);
  }
  controller.start();
}

export function updateNordicFrost(settings: EffectsSettings): void {
  if (Platform.OS !== "web") return;
  if (!controller) {
    controller = new NordicFrostController(settings);
    controller.start();
    return;
  }
  controller.update(settings);
}

export function triggerNordicFrostFlurry(): void {
  if (Platform.OS !== "web") return;
  controller?.triggerFlurry();
}

export function stopNordicFrost(): void {
  if (Platform.OS !== "web") return;
  controller?.stop();
  controller = null;
}
