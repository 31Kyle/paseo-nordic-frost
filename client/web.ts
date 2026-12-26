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
  clip(): void;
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

// Delicate fern-like frost etching tucked inside upper composer corners
function drawCornerFernFrost(ctx: DomCtx2D, x: number, y: number, flipX: number, scale: number, alpha: number): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX * scale, scale);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "rgba(210, 236, 252, 0.58)";
  ctx.lineCap = "round";

  const fronds: readonly { ang: number; len: number; sub: number }[] = [
    { ang: 0.32, len: 34, sub: 4 },
    { ang: 0.72, len: 42, sub: 5 },
    { ang: 1.12, len: 30, sub: 4 },
    { ang: 1.48, len: 22, sub: 3 },
  ];

  for (const fr of fronds) {
    ctx.save();
    ctx.rotate(fr.ang);
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(fr.len, 0);
    ctx.stroke();

    ctx.lineWidth = 0.72;
    for (let i = 1; i <= fr.sub; i++) {
      const px = (fr.len * i) / (fr.sub + 0.8);
      const sl = (1 - i / (fr.sub + 2.4)) * 10.5;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px + sl * 0.65, -sl * 0.72);
      ctx.moveTo(px, 0);
      ctx.lineTo(px + sl * 0.65, sl * 0.72);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// Sculpted undulating snowcap mound drawn along the composer's top edge
function drawSnowcapMound(
  ctx: DomCtx2D,
  x: number,
  y: number,
  w: number,
  peak: number,
  alignRight: boolean,
): void {
  const grad = ctx.createLinearGradient(0, y - peak, 0, y + 6);
  grad.addColorStop(0, "rgba(246, 252, 255, 0.98)");
  grad.addColorStop(0.55, "rgba(216, 236, 249, 0.95)");
  grad.addColorStop(1, "rgba(155, 198, 224, 0.88)");

  ctx.save();
  ctx.beginPath();
  if (!alignRight) {
    // Left sculpted mound: thick on the outer-left corner, tapering gently toward center
    ctx.moveTo(x - 2, y + 10);
    ctx.quadraticCurveTo(x - 5, y - 2, x + 12, y - peak * 0.78);
    ctx.bezierCurveTo(x + w * 0.24, y - peak * 1.12, x + w * 0.44, y - peak * 0.48, x + w * 0.62, y - peak * 0.62);
    ctx.bezierCurveTo(x + w * 0.78, y - peak * 0.72, x + w * 0.90, y - peak * 0.16, x + w, y + 1);
    ctx.quadraticCurveTo(x + w * 0.78, y + 4.5, x + w * 0.56, y + 3.2);
    ctx.bezierCurveTo(x + w * 0.32, y + 5.2, x + w * 0.12, y + 3.6, x + 4, y + 7.5);
    ctx.quadraticCurveTo(x - 1, y + 12, x - 2, y + 10);
  } else {
    // Right sculpted mound: gentle drift rising cleanly over the top-right corner
    ctx.moveTo(x + w + 2, y + 10);
    ctx.quadraticCurveTo(x + w + 5, y - 2, x + w - 12, y - peak * 0.78);
    ctx.bezierCurveTo(
      x + w - w * 0.26,
      y - peak * 1.12,
      x + w - w * 0.46,
      y - peak * 0.42,
      x + w - w * 0.66,
      y - peak * 0.58,
    );
    ctx.bezierCurveTo(x + w - w * 0.82, y - peak * 0.68, x + w - w * 0.92, y - peak * 0.14, x, y + 1);
    ctx.quadraticCurveTo(x + w * 0.22, y + 4.5, x + w * 0.44, y + 3.2);
    ctx.bezierCurveTo(x + w * 0.68, y + 5.0, x + w * 0.88, y + 3.5, x + w - 4, y + 7.5);
    ctx.quadraticCurveTo(x + w + 1, y + 12, x + w + 2, y + 10);
  }
  ctx.closePath();

  // Soft underside shadow so the snowcap rests naturally on the icy rim
  ctx.fillStyle = grad;
  ctx.fill();

  // Crisp top highlight sheen
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 0.85;
  ctx.stroke();
  ctx.restore();
}

// Delicate frost crystal star rising gently off the left upper corner of the composer
function drawTinyEdgeCrystal(ctx: DomCtx2D, x: number, y: number, r: number, alpha: number): void {
  drawCrystal(ctx, x, y, r, -0.35, alpha);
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
  private composers: ComposerSnapshot[] = [];

  private readonly onResize = () => this.resize();
  private readonly onScroll = () => this.scanDom();
  private readonly onMediaChange = () => {
    this.systemReducedMotion = this.mediaQuery?.matches === true;
  };
  private readonly onKeyDown = (ev: never) => {
    if (!this.settings.enabled || !this.settings.sendFlurryEnabled) return;
    if (this.shouldReduceMotion()) return;
    const e = ev as unknown as DomKeyEvent;
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    const root = e.target?.closest('[data-testid="message-input-root"]');
    if (root) {
      this.triggerFlurryForElement(root);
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
    win.addEventListener("scroll", this.onScroll, { passive: true });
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
      win.removeEventListener("scroll", this.onScroll);
    }
    if (doc) {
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
    this.codeRects = [];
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

  private findComposerCard(root: DomElement, win: DomWindow): DomElement | null {
    const inspect = (el: DomElement): { el: DomElement; area: number; radius: number } | null => {
      const st = win.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || Number(st.opacity) < 0.1) return null;
      const rect = el.getBoundingClientRect();
      if (rect.width < 180 || rect.height < 42 || rect.bottom < 0 || rect.top > this.height) return null;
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

    // Code block rects for gentle readability dimming
    const codeRects: DomRect[] = [];
    if (this.settings.protectCodeArea) {
      const nodes = doc.querySelectorAll('pre, [data-testid="assistant-message"] pre');
      const count = Math.min(nodes.length, 40);
      for (let i = 0; i < count; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width > 40 && r.height > 20 && r.bottom > 0 && r.top < this.height) {
          codeRects.push(r);
        }
      }
    }
    this.codeRects = codeRects;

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
      found.push({
        rect,
        radius: clamp(parseFloat(st.borderTopLeftRadius) || 14, 8, 24),
        sendCenter,
        isTextComposer: hasEditor,
      });
    }
    this.composers = found;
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
    if (!reduced) this.time += dt;

    back.clearRect(0, 0, this.width, this.height);
    front.clearRect(0, 0, this.width, this.height);

    if (!this.shouldDisplay()) return;

    // Update live composer rects quickly every frame? Scan timer refreshes every 380ms,
    // which is gentle and fast; when user types/resizes, scroll/mutation listener refreshes immediately.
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

  private drawComposerDecorations(back: DomCtx2D, front: DomCtx2D, dt: number, reduced: boolean): void {
    const wind = this.getWindMultiplier();

    for (const c of this.composers) {
      if (!c.isTextComposer) continue;
      const { left, top, right, width, height } = c.rect;
      const r = c.radius;

      // Subtle icy halo behind the composer card
      back.save();
      roundedRectPath(back, left - 2, top - 2, width + 4, height + 4, r + 2);
      back.strokeStyle = "rgba(185, 224, 248, 0.24)";
      back.lineWidth = 4;
      back.stroke();
      back.restore();

      // Etched crystalline border rim on top edge
      front.save();
      roundedRectPath(front, left, top, width, height, r);
      const rimGrad = front.createLinearGradient(0, top, 0, top + height);
      rimGrad.addColorStop(0, "rgba(222, 244, 255, 0.72)");
      rimGrad.addColorStop(0.28, "rgba(162, 206, 232, 0.36)");
      rimGrad.addColorStop(0.85, "rgba(148, 198, 228, 0.26)");
      rimGrad.addColorStop(1, "rgba(195, 230, 248, 0.44)");
      front.strokeStyle = rimGrad;
      front.lineWidth = 1.4;
      front.stroke();

      // Clip interior frost corners neatly inside rounded rect
      front.clip();
      const fernScale = clamp(height / 115, 0.65, 1.08);
      drawCornerFernFrost(front, left - 2, top + 6, 1, fernScale, 0.75);
      drawCornerFernFrost(front, right + 2, top + 6, -1, fernScale, 0.72);
      // Very faint frosted glass vignette in upper corners
      const leftFrost = front.createRadialGradient(left + 12, top + 12, 4, left + 12, top + 12, 74);
      leftFrost.addColorStop(0, "rgba(205, 235, 252, 0.16)");
      leftFrost.addColorStop(1, "rgba(205, 235, 252, 0)");
      front.fillStyle = leftFrost;
      front.beginPath();
      front.arc(left + 12, top + 12, 74, 0, Math.PI * 2);
      front.fill();

      const rightFrost = front.createRadialGradient(right - 12, top + 12, 4, right - 12, top + 12, 74);
      rightFrost.addColorStop(0, "rgba(205, 235, 252, 0.16)");
      rightFrost.addColorStop(1, "rgba(205, 235, 252, 0)");
      front.fillStyle = rightFrost;
      front.beginPath();
      front.arc(right - 12, top + 12, 74, 0, Math.PI * 2);
      front.fill();
      front.restore();

      // Sculpted top snowcap mounds (proportionally scaled to composer width)
      const leftMoundW = clamp(width * 0.36, 90, 260);
      const rightMoundW = clamp(width * 0.30, 80, 220);
      const peak = clamp(height * 0.13, 9, 14);
      drawSnowcapMound(front, left, top, leftMoundW, peak, false);
      drawSnowcapMound(front, right - rightMoundW, top, rightMoundW, peak * 0.94, true);

      // Tiny decorative crystal rising beside left snowcap if headroom exists
      if (top > 72) {
        drawTinyEdgeCrystal(front, left + Math.min(48, width * 0.08), top - peak - 6, 9.5, 0.68);
        drawTinyEdgeCrystal(front, left + Math.min(72, width * 0.12), top - peak * 0.85 - 2, 5.2, 0.45);
      }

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

      // Shimmering snowcap sparkles
      for (const gl of this.glints) {
        const v = reduced ? 0.5 : Math.sin(this.time * gl.speed + gl.phase);
        if (v > 0.36) {
          const k = (v - 0.36) / 0.64;
          drawSparkle(front, left + gl.u * width, top + gl.yOff, gl.r, k * k * 0.65);
        }
      }

      // Animated breeze swirl & landing flakes above the composer (only when not in reduced motion)
      if (!reduced && top > 90) {
        // Right-side swirling frost gust
        const swirlOriginX = right - Math.min(285, width * 0.44);
        const swirlSpanX = Math.min(235, width * 0.36);
        for (const s of this.swirl) {
          s.u = (s.u + s.speed * (0.45 + 0.55 * wind) * dt) % 1;
          const env = s.u < 0.16 ? s.u / 0.16 : s.u > 0.8 ? (1 - s.u) / 0.2 : 1;
          let sx: number;
          let sy: number;
          if (s.u < 0.66) {
            const k = s.u / 0.66;
            sx = swirlOriginX + k * swirlSpanX;
            sy = top - 16 - Math.sin(k * Math.PI * 0.88) * 34 + Math.cos(k * Math.PI * 2) * 6 + s.spread * 0.7;
          } else {
            const k = (s.u - 0.66) / 0.34;
            const ang = -Math.PI * 0.6 + k * Math.PI * 2.1;
            const rad = (20 + s.spread * 0.3) * (1 - k * 0.6);
            sx = swirlOriginX + swirlSpanX - 8 + Math.cos(ang) * rad * 1.3;
            sy = top - 44 + Math.sin(ang) * rad * 0.82;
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
            const landY = top + (lf.u < 0.34 || lf.u > 0.68 ? -peak * 0.42 : 0);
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
      }
    }
  }

  private drawSnowfall(ctx: DomCtx2D, dt: number): void {
    const ratio = this.getDensityRatio();
    const wind = this.getWindMultiplier();

    for (let i = 0; i < this.flakes.length; i++) {
      const f = this.flakes[i];
      f.y += f.vy * dt;
      f.x += (f.vx * wind + Math.cos(this.time * f.swayFreq + f.phase) * f.swayAmp) * dt;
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

    // Sockets, glass bulbs, and twinkling additive halos
    for (const b of this.bulbs) {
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
      ctx.restore();

      const wave = reduced ? 0.68 : 0.5 + 0.5 * Math.sin(this.time * b.speed + b.phase);
      const glowAlpha = 0.14 + 0.46 * wave * wave;
      const coreAlpha = 0.55 + 0.45 * wave;

      let haloOuter: string;
      let haloInner: string;
      let coreColor: string;
      if (b.kind === "warm") {
        haloOuter = "255,196,108";
        haloInner = "255,228,172";
        coreColor = `rgba(255, 236, 194, ${coreAlpha})`;
      } else if (b.kind === "ice") {
        haloOuter = "138,214,252";
        haloInner = "220,246,255";
        coreColor = `rgba(228, 248, 255, ${coreAlpha})`;
      } else if (b.kind === "ruby") {
        haloOuter = "228,76,82";
        haloInner = "255,158,162";
        coreColor = `rgba(255, 196, 198, ${coreAlpha})`;
      } else {
        haloOuter = "94,210,148";
        haloInner = "190,252,216";
        coreColor = `rgba(206, 255, 226, ${coreAlpha})`;
      }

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
