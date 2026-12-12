import { Fragment, useEffect, useRef } from "react";
import { ParticleWaves } from "../lib/particles";
import { useScrollProgress } from "../hooks/useMotion";
import { cssVars } from "./ui";

const SEGMENTS: ReadonlyArray<{ text: string; em?: boolean }> = [
  { text: "Great ideas mean little until you find the " },
  { text: "courage", em: true },
  { text: " and " },
  { text: "clarity", em: true },
  { text: " to express them." },
];

const WORDS = SEGMENTS.flatMap((segment) =>
  segment.text
    .split(/\s+/)
    .filter(Boolean)
    .map((text) => ({ text, em: !!segment.em })),
);

export default function Quote(): React.JSX.Element {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useScrollProgress(ref, WORDS.length);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const waves = new ParticleWaves(canvas, { maxCols: 90, maxRows: 9, speed: 0.7, amplitude: 0.6 });
    waves.start();
    return () => waves.destroy();
  }, []);

  return (
    <section id="philosophy" ref={ref} className="quote" aria-labelledby="philosophy-title" style={cssVars({ "--q": 0 })}>
      <canvas ref={canvasRef} className="quote-canvas" aria-hidden="true" />
      <div className="container">
        <p id="philosophy-title" className="eyebrow is-center" data-reveal="fade">
          The Forge philosophy
        </p>
        <blockquote className="quote-text">
          <span aria-hidden="true">&ldquo;</span>
          {WORDS.map((word, index) => (
            <Fragment key={index}>
              <span className="w" style={cssVars({ "--i": index })}>
                {word.em ? <em>{word.text}</em> : word.text}
              </span>{" "}
            </Fragment>
          ))}
          <span aria-hidden="true">&rdquo;</span>
        </blockquote>
        <p className="quote-attr" data-reveal="fade">
          Forge Digital · Ideas, people and possibilities
        </p>
      </div>
    </section>
  );
}
