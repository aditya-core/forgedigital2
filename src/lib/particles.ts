/* ==========================================================================
   CANVAS ENGINES (vanilla)
   - Starfield: distant twinkling stars, with a denser diagonal star cloud.
   - ParticleWaves: perspective grid of particles rolling as organic waves.
   Both pause automatically when off-screen and when the tab is hidden, and
   render a single still frame when the visitor prefers reduced motion.
   ========================================================================== */
import { prefersReducedMotion } from "./motion";
import { subscribeFrame } from "./ticker";

type RGB = [number, number, number];

const TAU = Math.PI * 2;
const PALETTE: RGB[] = [
  [59, 130, 246],
  [99, 102, 241],
  [139, 92, 246],
  [168, 85, 247],
];
const LAVENDER: RGB = [216, 204, 255];

const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a.toFixed(3)})`;
const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
function paletteAt(palette: RGB[], t: number): RGB {
  const n = palette.length - 1;
  const x = Math.min(n - 0.001, Math.max(0, t * n));
  const i = Math.floor(x);
  return mix(palette[i], palette[i + 1], x - i);
}

/* Shared lifecycle: context, DPR-aware sizing, visibility gating. */
abstract class CanvasEngine {
  protected ctx: CanvasRenderingContext2D | null = null;
  protected w = 0;
  protected h = 0;
  protected dpr = 1;
  protected reduced = false;
  private inView = false;
  private unsub: (() => void) | null = null;
  private ro: ResizeObserver | null = null;
  private io: IntersectionObserver | null = null;
  private destroyed = false;

  protected constructor(protected readonly canvas: HTMLCanvasElement) {}

  start(): void {
    if (this.destroyed) return;
    this.ctx = this.canvas.getContext("2d");
    if (!this.ctx) return;
    this.reduced = prefersReducedMotion();
    if ("ResizeObserver" in window) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(this.canvas);
    }
    this.resize();
    window.addEventListener("resize", this.resize);
    if (this.reduced) {
      this.render(0);
      return;
    }
    if ("IntersectionObserver" in window) {
      this.io = new IntersectionObserver(
        (entries) => {
          this.inView = entries.some((entry) => entry.isIntersecting);
          this.sync();
        },
        { rootMargin: "20% 0px" },
      );
      this.io.observe(this.canvas);
    } else {
      this.inView = true;
    }
    document.addEventListener("visibilitychange", this.sync);
    this.sync();
  }

  destroy(): void {
    this.destroyed = true;
    this.unsub?.();
    this.unsub = null;
    this.ro?.disconnect();
    this.io?.disconnect();
    window.removeEventListener("resize", this.resize);
    document.removeEventListener("visibilitychange", this.sync);
  }

  protected abstract layout(): void;
  protected abstract render(time: number): void;

  private sync = (): void => {
    const shouldRun = !this.reduced && this.inView && !document.hidden && !this.destroyed;
    if (shouldRun && !this.unsub) {
      this.unsub = subscribeFrame(this.frame);
    } else if (!shouldRun && this.unsub) {
      this.unsub();
      this.unsub = null;
    }
  };

  private frame = (time: number): void => this.render(time);

  private resize = (): void => {
    const rect = this.canvas.getBoundingClientRect();
    this.w = rect.width;
    this.h = rect.height;
    if (!this.w || !this.h) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, this.w < 640 ? 1.5 : 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.layout();
    if (this.reduced) this.render(0);
  };
}

/* ---------------------------------------------------------------- Starfield */
interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  bright: boolean;
  soft: boolean;
}

export class Starfield extends CanvasEngine {
  private stars: Star[] = [];
  private sprite: HTMLCanvasElement | null = null;

  constructor(canvas: HTMLCanvasElement) {
    super(canvas);
  }

  protected layout(): void {
    const count = Math.round((this.w * this.h) / 11000);
    const n = Math.min(210, Math.max(50, count));
    /* 45% of the stars gather along a soft diagonal band — a distant star cloud */
    this.stars = Array.from({ length: n }, (_, index) => {
      const inBand = index < n * 0.45;
      const t = Math.random();
      const jitter = (Math.random() + Math.random() - 1) * 0.085;
      return {
        x: inBand ? 0.06 + t * 0.9 + jitter * 0.5 : Math.random(),
        y: inBand ? 0.62 - t * 0.6 + jitter : Math.random() * 0.78,
        r: inBand ? 1 : Math.random() < 0.82 ? 1 : 1.6,
        phase: Math.random() * TAU,
        speed: 0.4 + Math.random() * 1.2,
        bright: !inBand && Math.random() < 0.06,
        soft: inBand,
      };
    });
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext("2d");
    if (sctx) {
      const g = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "rgba(233,227,255,1)");
      g.addColorStop(0.25, "rgba(216,204,255,0.5)");
      g.addColorStop(1, "rgba(216,204,255,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 32, 32);
    }
    this.sprite = sprite;
  }

  protected render(time: number): void {
    const { ctx, w, h, dpr } = this;
    if (!ctx || !w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#E9E3FF";
    for (const s of this.stars) {
      const twinkle = 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
      const x = s.x * w;
      const y = s.y * h;
      if (s.bright && this.sprite) {
        ctx.globalAlpha = 0.5 + twinkle * 0.5;
        ctx.drawImage(this.sprite, x - 8, y - 8, 16, 16);
      }
      ctx.globalAlpha = s.soft ? 0.12 + twinkle * 0.3 : 0.24 + twinkle * 0.56;
      ctx.fillRect(x, y, s.r, s.r);
    }
    ctx.globalAlpha = 1;
  }
}

/* ------------------------------------------------------------ ParticleWaves */
export interface WavesOptions {
  palette?: RGB[];
  highlight?: RGB;
  speed?: number;
  /** Multiplier on the wave height — use below 1 for a calmer field. */
  amplitude?: number;
  maxCols?: number;
  maxRows?: number;
}

interface RequiredWavesOptions {
  palette: RGB[];
  highlight: RGB;
  speed: number;
  amplitude: number;
  maxCols: number;
  maxRows: number;
}

export class ParticleWaves extends CanvasEngine {
  private readonly opts: RequiredWavesOptions;
  private cols = 0;
  private rows = 0;
  private xs = new Float32Array(0);
  private ys = new Float32Array(0);
  private hs = new Float32Array(0);
  private rowFill: string[] = [];
  private rowLine: string[] = [];
  private rowHi: string[] = [];

  constructor(canvas: HTMLCanvasElement, options: WavesOptions = {}) {
    super(canvas);
    this.opts = { palette: PALETTE, highlight: LAVENDER, speed: 1, amplitude: 1, maxCols: 128, maxRows: 14, ...options };
  }

  protected layout(): void {
    const compact = this.w < 640;
    this.cols = Math.min(this.opts.maxCols, Math.max(36, Math.round(this.w / (compact ? 9 : 10.5))));
    this.rows = compact ? 9 : this.w < 1024 ? 12 : this.opts.maxRows;
    this.xs = new Float32Array(this.cols);
    this.ys = new Float32Array(this.cols);
    this.hs = new Float32Array(this.cols);
    this.rowFill = [];
    this.rowLine = [];
    this.rowHi = [];
    for (let j = 0; j < this.rows; j++) {
      const z = this.rows > 1 ? j / (this.rows - 1) : 1;
      const c = paletteAt(this.opts.palette, z);
      this.rowFill[j] = rgba(c, 0.42 + z * 0.55);
      this.rowLine[j] = rgba(LAVENDER, 0.05 + z * 0.11);
      this.rowHi[j] = rgba(this.opts.highlight, 0.4 + z * 0.55);
    }
  }

  protected render(time: number): void {
    const { ctx, w, h, dpr, cols, rows, xs, ys, hs } = this;
    if (!ctx || !w || !h || !cols) return;
    const t = time * this.opts.speed;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const top = h * 0.04;
    const floor = h * 0.74;
    const scale = Math.min(1.15, h / 400);

    for (let j = 0; j < rows; j++) {
      const z = rows > 1 ? j / (rows - 1) : 1;
      const depth = Math.pow(z, 1.35);
      const baseY = top + depth * (floor - top);
      const spread = 0.56 + z * 0.72;
      const amp = (26 + z * 118) * scale * this.opts.amplitude;
      const r = 0.9 + z * 1.7;

      for (let i = 0; i < cols; i++) {
        const x = (i / (cols - 1)) * 2 - 1;
        const wave =
          Math.sin(x * 1.9 + t * 0.7 + z * 2.6) * 0.6 +
          Math.sin(x * 3.7 - t * 0.45 + z * 4.1 + 1.3) * 0.28 +
          Math.sin(x * 7.3 + t * 1.1 + z) * 0.12;
        const envelope = 0.7 + 0.3 * Math.cos(x * 1.2);
        xs[i] = cx + x * w * 0.58 * spread;
        hs[i] = wave;
        ys[i] = baseY - wave * amp * envelope;
      }

      ctx.fillStyle = this.rowFill[j];
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        ctx.moveTo(xs[i] + r, ys[i]);
        ctx.arc(xs[i], ys[i], r, 0, TAU);
      }
      ctx.fill();

      ctx.strokeStyle = this.rowLine[j];
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        if (i === 0) ctx.moveTo(xs[i], ys[i]);
        else ctx.lineTo(xs[i], ys[i]);
      }
      ctx.stroke();

      ctx.fillStyle = this.rowHi[j];
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        if (hs[i] > 0.38) {
          const rr = r * 1.4;
          ctx.moveTo(xs[i] + rr, ys[i]);
          ctx.arc(xs[i], ys[i], rr, 0, TAU);
        }
      }
      ctx.fill();
    }
  }
}
