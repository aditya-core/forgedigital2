/* A single shared requestAnimationFrame loop for every continuous animation.
   Subscribing starts the loop; the loop stops by itself when nothing is subscribed,
   so no frame is ever rendered without a reason. */

export type Frame = (timeInSeconds: number, deltaInSeconds: number) => void;

const frames = new Set<Frame>();
let rafId = 0;
let last = 0;

function loop(now: number): void {
  const delta = Math.min(64, now - last);
  last = now;
  frames.forEach((frame) => frame(now / 1000, delta / 1000));
  rafId = frames.size > 0 ? requestAnimationFrame(loop) : 0;
}

export function subscribeFrame(frame: Frame): () => void {
  frames.add(frame);
  if (!rafId) {
    last = performance.now();
    rafId = requestAnimationFrame(loop);
  }
  return () => {
    frames.delete(frame);
    if (frames.size === 0 && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
}
