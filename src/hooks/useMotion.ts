import { useEffect, useState, type RefObject } from "react";
import { hasFinePointer, prefersReducedMotion, scrollToElement } from "../lib/motion";

/* ----------------------------------------------------------- Scroll reveals */
export function useReveal(): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ----------------------------------------------------------------- Parallax */
export function useParallax(): void {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    if (!elements.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of elements) {
        const host = el.parentElement;
        if (!host) continue;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -300 || rect.top > vh + 300) continue;
        const speed = parseFloat(el.dataset.parallax || "0.1");
        const offset = (rect.top + rect.height / 2 - vh / 2) * -speed;
        el.style.setProperty("--py", `${offset.toFixed(1)}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
}

/* ------------------------------------------- Tilt + magnetic micro-interactions */
export function useInteractions(): void {
  useEffect(() => {
    if (prefersReducedMotion() || !hasFinePointer()) return;
    let raf = 0;
    let lastEvent: PointerEvent | null = null;

    const apply = () => {
      raf = 0;
      const e = lastEvent;
      if (!e) return;
      const target = e.target as Element | null;
      const tilt = target?.closest?.<HTMLElement>("[data-tilt]");
      const magnet = target?.closest?.<HTMLElement>("[data-magnetic]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const max = parseFloat(tilt.dataset.tilt || "5");
        tilt.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const strength = parseFloat(magnet.dataset.magnetic || "0.22");
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        magnet.style.setProperty("--tx", `${(dx * strength).toFixed(1)}px`);
        magnet.style.setProperty("--ty", `${(dy * strength).toFixed(1)}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest?.("[data-tilt], [data-magnetic]")) return;
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt], [data-magnetic]");
      const related = e.relatedTarget as Node | null;
      if (!el || (related && el.contains(related))) return;
      ["--rx", "--ry", "--tx", "--ty"].forEach((p) => el.style.removeProperty(p));
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);
}

/* ----------------------------------------------------- In-page anchor scroll */
export function useSmoothAnchors(): void {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (!href.startsWith("#") || href.length < 2) return;
      const id = decodeURIComponent(href.slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      scrollToElement(target);
      history.replaceState(null, "", href);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

/* ----------------------------------------------------------- Header helpers */
export function useScrolled(threshold = 20): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > threshold);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
    };
  }, [threshold]);
  return scrolled;
}

export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!elements.length || !("IntersectionObserver" in window)) return;
    let raf = 0;
    /* The observer only signals "something moved"; the active section is always
       recomputed from live geometry, so the state can never go stale. */
    const compute = () => {
      raf = 0;
      const vh = window.innerHeight;
      const bandTop = vh * 0.42;
      const bandBottom = vh * 0.5;
      let current: string | null = null;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= bandBottom && rect.bottom >= bandTop) current = el.id;
      }
      setActive((previous) => (previous === current ? previous : current));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    const io = new IntersectionObserver(schedule, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });
    elements.forEach((el) => io.observe(el));
    window.addEventListener("resize", schedule);
    compute();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);
  return active;
}

/* ---------------------------------------------- Scroll-scrubbed quote reveal */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, words: number): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty("--q", "999");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.92 - rect.top) / (vh * 0.7)));
      el.style.setProperty("--q", (p * (words + 1)).toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, words]);
}

/* ----------------------------------------------------- Animated number count */
export function useCounter(target: number | null, duration = 1600): string {
  const [value, setValue] = useState(target === null ? "" : "0");
  useEffect(() => {
    if (target === null || prefersReducedMotion()) {
      setValue(target === null ? "" : String(target));
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased).toLocaleString("en-US"));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}
