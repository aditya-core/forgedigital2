import { useEffect, useRef } from "react";
import { ParticleWaves, Starfield } from "../lib/particles";
import { hasFinePointer, prefersReducedMotion } from "../lib/motion";
import { subscribeFrame } from "../lib/ticker";
import { Arrow, cssVars } from "./ui";

export default function Hero(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const starsCanvas = el.querySelector<HTMLCanvasElement>(".stars-canvas");
    const wavesCanvas = el.querySelector<HTMLCanvasElement>(".waves-canvas");
    const stars = starsCanvas ? new Starfield(starsCanvas) : null;
    const waves = wavesCanvas ? new ParticleWaves(wavesCanvas, { maxCols: 100, maxRows: 12 }) : null;
    stars?.start();
    waves?.start();

    /* Two frames so the initial (hidden) styles are committed before the entrance transitions run */
    let ready = requestAnimationFrame(() => {
      ready = requestAnimationFrame(() => el.classList.add("is-ready"));
    });

    /* Subtle pointer parallax on the planet (desktop only) */
    let unsubscribe = () => {};
    let removePointerListeners = () => {};
    if (!prefersReducedMotion() && hasFinePointer()) {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let running = false;
      const tick = () => {
        currentX += (targetX - currentX) * 0.06;
        currentY += (targetY - currentY) * 0.06;
        el.style.setProperty("--mx", currentX.toFixed(4));
        el.style.setProperty("--my", currentY.toFixed(4));
        if (Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001) {
          running = false;
          unsubscribe();
        }
      };
      const wake = () => {
        if (running) return;
        running = true;
        unsubscribe = subscribeFrame(tick);
      };
      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        targetX = (event.clientX - rect.left) / rect.width - 0.5;
        targetY = (event.clientY - rect.top) / rect.height - 0.5;
        wake();
      };
      const onLeave = () => {
        targetX = 0;
        targetY = 0;
        wake();
      };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
      removePointerListeners = () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    }

    return () => {
      cancelAnimationFrame(ready);
      stars?.destroy();
      waves?.destroy();
      unsubscribe();
      removePointerListeners();
    };
  }, []);

  return (
    <section ref={ref} id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="nebula nebula-a" />
        <div className="nebula nebula-b" />
        <canvas className="stars-canvas" />
        <div className="planet-wrap" data-parallax="0.1">
          <div className="planet-glow" />
          <div className="planet" />
        </div>
        <svg className="mountains-far" viewBox="0 0 1440 320" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="mfar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b1e44" />
              <stop offset="1" stopColor="#090b1a" />
            </linearGradient>
          </defs>
          <path
            d="M0 320V210l70-22 60 26 80-48 70 40 90-52 80 38 100-56 90 44 80-30 110 52 80-36 110 48 90-28 110 40 90-22 130 34v92z"
            fill="url(#mfar)"
            opacity="0.55"
          />
        </svg>
        <div className="hero-fog" />
        {/* Near ridge: faceted faces lit from the upper right, with a figure on the peak */}
        <svg className="mountains-near" viewBox="0 0 600 600" preserveAspectRatio="xMaxYMax meet" focusable="false">
          <defs>
            <linearGradient id="mnear" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1d1c48" />
              <stop offset="0.3" stopColor="#11122a" />
              <stop offset="0.72" stopColor="#08091a" />
              <stop offset="1" stopColor="#060713" />
            </linearGradient>
            <linearGradient id="mshadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#05060b" stopOpacity="0.62" />
              <stop offset="1" stopColor="#05060b" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="mlit" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e9d5ff" stopOpacity="0.17" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
            </linearGradient>
            {/* Lit only near the peak, so the ridge melts into the dark instead of drawing a line across the waves */}
            <linearGradient id="mrim" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#f0e7ff" stopOpacity="1" />
              <stop offset="0.2" stopColor="#c084fc" stopOpacity="0.6" />
              <stop offset="0.45" stopColor="#7c3aed" stopOpacity="0.1" />
              <stop offset="0.6" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="mpeak">
              <stop offset="0" stopColor="#c084fc" stopOpacity="0.5" />
              <stop offset="1" stopColor="#a855f7" stopOpacity="0" />
            </radialGradient>
            <filter id="mblur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>
          <ellipse cx="586" cy="112" rx="70" ry="52" fill="url(#mpeak)" />
          {/* silhouette */}
          <path
            d="M600 600V108L574 118 548 136 522 132 488 164 466 222 432 254 402 326 362 380 330 400 280 442 220 474 160 504 100 524 0 566V600Z"
            fill="url(#mnear)"
          />
          {/* lit faces */}
          <path d="M600 108L574 118 548 136 500 600H600Z" fill="url(#mlit)" />
          <path d="M466 222L432 254 402 326 362 380 300 600 392 600Z" fill="url(#mlit)" opacity="0.3" />
          {/* shadow faces */}
          <path d="M548 136L522 132 488 164 466 222 392 600 500 600Z" fill="url(#mshadow)" />
          <path d="M362 380L330 400 280 442 220 474 196 600 300 600Z" fill="url(#mshadow)" />
          {/* rim light along the ridge */}
          <path
            d="M600 108L574 118 548 136 522 132 488 164 466 222 432 254 402 326 362 380 330 400 280 442 220 474 160 504 100 524 0 566"
            fill="none"
            stroke="url(#mrim)"
            strokeWidth="3"
            filter="url(#mblur)"
          />
          <path
            d="M600 108L574 118 548 136 522 132 488 164 466 222 432 254 402 326 362 380 330 400 280 442 220 474 160 504 100 524 0 566"
            fill="none"
            stroke="url(#mrim)"
            strokeWidth="1.1"
          />
          {/* figure on the peak */}
          <g transform="translate(586 113)">
            <path
              d="M-3.8-24.2 4-24.4 3.6-12.2 2.6 0H0.9L0.3-10.6H-1.2L-1.9 0H-3.7L-3.4-12.2Z"
              fill="#07081a"
            />
            <path d="M4-24.4 7-22.2 6.8-14.6 3.7-14Z" fill="#07081a" />
            <circle cx="0.8" cy="-28.4" r="3.4" fill="#07081a" />
            <path
              d="M2.6-31.5Q4.3-30 4.1-27.4M6.9-22 6.7-14.8M3.7-13.6 2.6 0"
              fill="none"
              stroke="#e9d5ff"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.95"
            />
          </g>
        </svg>
        <canvas className="waves-canvas" />
        <div className="hero-vignette" />
        <div className="shooting-star" />
      </div>

      <div className="hero-content">
        <p className="eyebrow is-center seq" style={cssVars({ "--seq": 1 })}>
          A digital studio for ideas, people and possibilities
        </p>
        <h1 id="hero-title" className="hero-title">
          <span className="word">
            <span>Where Ideas</span>
          </span>{" "}
          <span className="word accent">
            <span>Take Form.</span>
          </span>
        </h1>
        <p className="hero-lede seq" style={cssVars({ "--seq": 2 })}>
          Forge Digital builds digital products and communities that help people think, communicate and grow.
        </p>
        <div className="hero-actions seq" style={cssVars({ "--seq": 3 })}>
          <a className="btn btn-primary" href="#pricing" data-magnetic="">
            Get Started <Arrow />
          </a>
        </div>
      </div>

      <a className="scroll-indicator" href="#about" aria-label="Scroll to explore">
        <span className="mouse" />
        <span className="chevron" />
      </a>
    </section>
  );
}
